import Link from "next/link";
import {
  ArboristLogo,
  calendlySchedulingUrl,
  consultationAnchor,
  isaCredentialUrl,
  socialLinks
} from "@/components/ConsultBranding";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Youtube
} from "lucide-react";
import type { SVGProps } from "react";

const desktopNavItems = [
  { href: "/#services", label: "Services" },
  { href: "/tree-inventories", label: "Inventories" },
  { href: "/real-estate", label: "Real Estate" },
  { href: "/#about", label: "About" }
];

const resourceNavItems = [
  { href: "/plant", label: "Tree Planting & Care", external: false },
  { href: "/historic-trees", label: "Historic Trees", external: false },
  { href: "/resources/storm-tree-checklist", label: "Storm Tree Checklist", external: false },
  { href: "/knowledge-center", label: "Tree Codes", external: false },
  { href: "/resources/tree-benefit-calculator", label: "Tree Benefit Calculator", external: false }
] as const;

const headerSocialLinks = socialLinks.filter((link) => link.label !== "Google");

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M15.6 3c.3 1.8 1.4 3.3 3.1 4.1.7.3 1.5.5 2.3.5v3.6c-1.9 0-3.7-.6-5.3-1.7v7.1a5.6 5.6 0 1 1-4.8-5.5v3.7a2 2 0 1 0 1.2 1.8V3h3.5Z" />
    </svg>
  );
}

function RedditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.5 12.1c.9.4 1.5 1.3 1.5 2.3 0 1.1-.7 2.1-1.8 2.5.1.3.1.7.1 1 0 3.1-3.7 5.6-8.3 5.6S3.7 21 3.7 17.9c0-.3 0-.7.1-1A2.7 2.7 0 0 1 2 14.4c0-1.5 1.2-2.7 2.7-2.7.7 0 1.3.2 1.8.7 1.4-.9 3.3-1.5 5.3-1.6l1-4.7c.1-.4.5-.7.9-.6l3.3.7a2.3 2.3 0 1 1-.3 1.4l-2.6-.5-.8 3.8c2 .2 3.8.7 5.2 1.6.5-.5 1.2-.7 2-.4ZM8.5 16.4a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm7 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm.2 3.2a.7.7 0 0 0-1-.1c-.6.5-1.6.8-2.7.8s-2.1-.3-2.7-.8a.7.7 0 1 0-.9 1.1c.9.7 2.2 1.1 3.6 1.1s2.7-.4 3.6-1.1c.3-.2.4-.7.1-1Z" />
    </svg>
  );
}

function SubstackIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 3h16v2H4V3Zm0 4h16v2H4V7Zm0 4h16v10l8-5 8 5V11Z" />
    </svg>
  );
}

const socialIcons: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  Substack: SubstackIcon,
  Reddit: RedditIcon,
  YouTube: Youtube,
  TikTok: TikTokIcon
};

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-teal-300/20 bg-[#050b12]/95 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-xl">
        <div className="hidden border-b border-[#f6c95a]/30 bg-[#07131b] lg:block">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4 px-8 py-1.5">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#f6c95a]">
              Follow The Arborist
            </p>
            <nav aria-label="Social media profiles" className="flex items-center justify-end gap-1.5">
              {headerSocialLinks.map((link) => {
                const Icon = socialIcons[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    data-track-event="Social Link Click"
                    data-track-label={link.label}
                    data-track-location="top_social_bar"
                    className="flex items-center justify-center rounded-full border border-teal-300/20 bg-white/[0.04] px-3.5 py-1.5 text-emerald-50/90 transition hover:border-[#f6c95a]/70 hover:bg-white/10 hover:text-white focus-ring"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <Link href="/" className="flex shrink-0 items-start gap-3 focus-ring sm:gap-3.5">
            <ArboristLogo showText={false} compact className="shrink-0" />
            <span className="min-w-0 pt-0.5">
              <span className="block text-base font-black uppercase leading-none tracking-[0.07em] text-white sm:text-xl">The Arborist</span>
              <span className="mt-0.5 block text-xs font-black leading-tight text-[#f6c95a] sm:mt-1 sm:text-sm">Peter Toler</span>
              <span className="hidden truncate text-xs font-bold leading-tight text-emerald-100/80 min-[430px]:block">ISA Certified Arborist serving the Gulf Coast</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 text-sm font-bold text-emerald-50/80 lg:flex xl:gap-1">
            {desktopNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-track-event="Navigation Click"
                data-track-label={item.label}
                data-track-location="desktop_header"
                className="rounded-full px-2.5 py-2 transition hover:bg-white/10 hover:text-white focus-ring xl:px-3"
              >
                {item.label}
              </Link>
            ))}

            <div className="group relative">
              <button type="button" aria-haspopup="true" className="inline-flex items-center gap-1 rounded-full px-2.5 py-2 transition hover:bg-white/10 hover:text-white focus-ring xl:px-3">
                Resources
                <ChevronDown className="size-3.5 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
              </button>
              <div className="invisible absolute right-0 top-full z-50 w-64 translate-y-1 rounded-2xl border border-teal-300/20 bg-[#07131b] p-2 opacity-0 shadow-[0_18px_44px_rgba(0,0,0,0.45)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <a
                  href="/permit-checker"
                  data-track-event="Permit Checker Click"
                  data-track-location="desktop_resources"
                  className="block rounded-xl px-3 py-2.5 text-sm font-black text-[#f6c95a] transition hover:bg-white/10 hover:text-white focus-ring"
                >
                  Mobile Tree Permit Checker
                </a>
                {resourceNavItems.map((item) =>
                  item.external ? (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl px-3 py-2.5 text-sm text-emerald-50/85 transition hover:bg-white/10 hover:text-white focus-ring"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm text-emerald-50/85 transition hover:bg-white/10 hover:text-white focus-ring"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={isaCredentialUrl}
              target="_blank"
              rel="noreferrer"
              data-track-event="Verify ISA Click"
              data-track-location="header"
              className="hidden items-center justify-center gap-2 rounded-full border border-teal-300/25 bg-white/[0.04] px-3.5 py-2.5 text-sm font-black text-white transition hover:border-[#f6c95a]/70 hover:bg-white/10 focus-ring 2xl:inline-flex"
            >
              <BadgeCheck className="size-4 text-[#f6c95a]" aria-hidden="true" />
              Verify ISA
            </a>
            <Link
              href={consultationAnchor}
              target="_blank"
              rel="noopener noreferrer"
              data-track-event="Request Assessment Click"
              data-track-location="header"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#f6c95a] px-3 py-2 text-xs font-black text-[#06110d] shadow-[0_12px_28px_rgba(246,201,90,0.22)] transition hover:bg-[#ffdc70] focus-ring sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <span className="sm:hidden">Request</span>
              <span className="hidden sm:inline">Request Assessment</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav aria-label="Mobile quick navigation — scroll horizontally for more pages" className="flex gap-1 overflow-x-auto overscroll-x-contain border-t border-teal-300/15 px-2 py-1.5 text-center text-xs font-black text-emerald-50/90 lg:hidden">
          <Link href="/#start-here" className="min-w-[5.2rem] rounded-full border border-white/10 px-2 py-2.5 focus-ring">Start Here</Link>
          <Link href="/#services" className="min-w-[5.2rem] rounded-full border border-white/10 px-2 py-2.5 focus-ring">Services</Link>
          <Link href="/real-estate" className="min-w-[5.8rem] shrink-0 rounded-full border border-white/10 px-2 py-2.5 focus-ring">Real Estate</Link>
          <Link href="/tree-inventories" className="min-w-[5.8rem] shrink-0 rounded-full border border-white/10 px-2 py-2.5 focus-ring">Inventories</Link>
          <a href="/permit-checker" data-track-event="Permit Checker Click" data-track-location="mobile_navigation" className="min-w-[7.5rem] rounded-full border border-[#f6c95a]/45 bg-[#f6c95a]/10 px-3 py-2.5 focus-ring">Permit Checker</a>
          <Link href="/#resources-projects" className="min-w-[6rem] rounded-full border border-white/10 px-2 py-2.5 focus-ring">Resources</Link>
        </nav>
      </header>

      <nav aria-label="Mobile contact actions" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-1 border-t border-teal-300/20 bg-[#050b12]/97 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-14px_34px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:hidden">
        <a
          href="tel:+12516223200"
          aria-label="Call The Arborist by phone"
          data-track-event="Phone Click"
          data-track-location="mobile_sticky_bar"
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-black uppercase tracking-[0.04em] text-white focus-ring"
        >
          <Phone className="size-4 text-[#f6c95a]" aria-hidden="true" />
          Call
        </a>
        <a
          href={calendlySchedulingUrl}
          aria-label="Schedule a phone consultation (opens in a new tab)"
          target="_blank"
          rel="noreferrer"
          data-track-event="Schedule Phone Click"
          data-track-location="mobile_sticky_bar"
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border-x border-white/10 text-xs font-black uppercase tracking-[0.04em] text-white focus-ring"
        >
          <CalendarDays className="size-4 text-[#f6c95a]" aria-hidden="true" />
          <span className="text-center leading-tight">Phone consult</span>
        </a>
        <Link
          href={consultationAnchor}
          aria-label="Request a tree assessment (opens the request form in a new tab)"
          target="_blank"
          rel="noopener noreferrer"
          data-track-event="Request Assessment Click"
          data-track-location="mobile_sticky_bar"
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-[#f6c95a] text-xs font-black uppercase tracking-[0.04em] text-[#06110d] focus-ring"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
          <span className="text-center leading-tight">Assessment</span>
        </Link>
      </nav>
    </>
  );
}
