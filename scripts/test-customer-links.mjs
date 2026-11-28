// Task 2.7: read-only internal customer path and fragment audit.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const origin = process.env.SITE_TEST_ORIGIN || "http://127.0.0.1:3000";
const pages = [
  "/", "/tree-inventories", "/real-estate", "/real-estate/checklist", "/plant",
  "/historic-trees", "/historic-trees/larbre-de-pau", "/knowledge-center",
  "/knowledge-center/laws-regulations/alabama-act-2015-116",
  "/knowledge-center/laws-regulations/mobile-chapter-65",
  "/knowledge-center/laws-regulations/mobile-property-maintenance-code",
  "/knowledge-center/laws-regulations/orange-beach-article-16",
  "/knowledge-center/laws-regulations/dauphin-island-ordinance-87c",
  "/resources/storm-tree-checklist", "/resources/tree-benefit-calculator",
  "/verify", "/confirmation", "/pay"
];
const localHosts = new Set([new URL(origin).hostname, "tree251.xyz", "www.tree251.xyz"]);
const jotform = "https://form.jotform.com/221198646412861";
const calendly = "https://calendly.com/petertoler/tree-care-phone-consultation";

function classify(href, from) {
  if (!href || href === "#" || /^(mailto:|tel:|sms:|javascript:)/i.test(href)) return null;
  let url;
  try { url = new URL(href, origin + from); } catch { return null; }
  if (!["http:", "https:"].includes(url.protocol) || !localHosts.has(url.hostname)) return null;
  return { pathname: url.pathname || "/", hash: decodeURIComponent(url.hash.slice(1)) };
}

const browser = await chromium.launch({ headless: true });
const links = new Map();
const cache = new Map();
const broken = [];
let total = 0;
try {
  const context = await browser.newContext({viewport:{width:390,height:844}});
  await context.route("**/*", route => {
    const u = new URL(route.request().url());
    if (u.origin !== origin) return route.abort();
    if (u.pathname.startsWith("/api/")) {
      return route.fulfill({status:200,contentType:"application/json",body:'{"count":0}'});
    }
    return route.continue();
  });
  const page = await context.newPage();
  for (const pathname of pages) {
    const response = await page.goto(origin + pathname,{waitUntil:"domcontentloaded",timeout:30000});
    assert.equal(response?.status(),200,"Public route failed: "+pathname);
    cache.set(pathname,{status:200,body:await response.text()});
    const as = await page.locator("a[href]").evaluateAll(elements =>
      elements.map(a=>({href:a.getAttribute("href"),label:(a.textContent||"").trim().slice(0,70)}))
    );
    total += as.length;
    for (const a of as) {
      const target = classify(a.href,pathname);
      if (!target) continue;
      const k = target.pathname + (target.hash ? "#" + target.hash : "");
      const sources=links.get(k)||[];
      sources.push({page:pathname,label:a.label});
      links.set(k,sources);
    }
    assert(await page.locator('a[href="'+jotform+'"]').count()>0,"Jotform CTA missing: "+pathname);
    assert(await page.locator('a[href="'+calendly+'"]').count()>0,"Calendly link missing: "+pathname);
    console.log("PASS public page and shared contact paths: "+pathname);
  }
  let checked=0;
  for (const [target,sources] of links) {
    const hashAt=target.indexOf("#");
    const pathname=hashAt<0?target:target.slice(0,hashAt);
    const hash=hashAt<0?"":target.slice(hashAt+1);
    if (pathname === "/schedule") {
      const response=await context.request.get(origin+pathname,{maxRedirects:0,timeout:20000});
      if(![301,302,303,307,308].includes(response.status()) || !(response.headers()["location"]||"").includes(calendly)) {
        broken.push({target,error:"scheduling redirect invalid",sources});
      }
      checked++;
      continue;
    }
    if (!cache.has(pathname)) {
      const response=await context.request.get(origin+pathname,{timeout:20000});
      const status=response.status();
      cache.set(pathname,{status,body:status===200?await response.text():""});
    }
    const result=cache.get(pathname);
    if(result.status!==200) {
      broken.push({target,status:result.status,sources});
      continue;
    }
    if(hash && !result.body.includes('id="'+hash+'"')) {
      broken.push({target,error:"missing fragment id",sources});
    }
    checked++;
  }
  await page.goto(origin+"/",{waitUntil:"domcontentloaded"});
  const footer=page.locator('footer a[href="'+calendly+'"]').first();
  assert.equal(await footer.getAttribute("target"),"_blank","Footer scheduling should open a new tab");
  assert((await footer.getAttribute("rel"))?.includes("noopener"),"Footer new tab must be protected");

  for(const [route,expected] of [
    ["/contact","/#consultation-request"],
    ["/contact-us","/#consultation-request"],
    ["/about","/#about"],
    ["/permit-checker","/testing/mobile-tree-checker.html"]
  ]) {
    const response=await context.request.get(origin+route,{maxRedirects:0});
    assert([301,302,303,307,308].includes(response.status()),"Missing redirect: "+route);
    assert((response.headers()["location"]||"").includes(expected),"Incorrect redirect: "+route);
    console.log("PASS legacy/public redirect: "+route);
  }
  if(broken.length)console.error("Broken internal targets: "+JSON.stringify(broken,null,2));
  assert.equal(broken.length,0,"Internal links or anchors broken");
  console.log("PASS sitewide audit: "+pages.length+" pages, "+total+" links, "+checked+" reachable targets.");
} finally {
  await browser.close();
}
