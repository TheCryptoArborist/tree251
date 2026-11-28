"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { calendlySchedulingUrl, jotformConsultationUrl } from "@/components/ConsultBranding";

// Only fixed page categories and action placements are reported. Never transmit
// URL queries, form fields, uploaded filenames, free-text labels, or visitor IDs.
const servicePaths = new Set([
  "/", "/real-estate", "/tree-inventories", "/plant",
  "/resources/storm-tree-checklist", "/resources/tree-benefit-calculator",
  "/historic-trees", "/knowledge-center", "/permit-checker",
  "/testing/mobile-tree-checker.html"
]);
const consultingPages = new Set([
  "/real-estate", "/tree-inventories", "/plant",
  "/resources/storm-tree-checklist", "/resources/tree-benefit-calculator",
  "/historic-trees", "/knowledge-center", "/permit-checker",
  "/testing/mobile-tree-checker.html"
]);
const allowedPlacements = new Set([
  "header", "mobile_sticky_bar", "site_cta", "request_form_panel",
  "real_estate_hero", "real_estate_closing_cta", "desktop_header",
  "mobile_navigation", "desktop_resources", "services_section",
  "mobile_services", "mobile_more_services", "construction_conflict_section",
  "storm_checklist", "tree_benefit_calculator_limitations",
  "knowledge_center_context", "historic_trees_preservation", "planting_guide",
  "permit_checker_header", "permit_checker_context", "footer",
  "top_social_bar", "start_here", "other"
]);
const resourcePaths = new Set([
  "/plant", "/resources/storm-tree-checklist", "/resources/tree-benefit-calculator",
  "/historic-trees", "/knowledge-center", "/permit-checker"
]);

type SafeProperties = Record<string, string>;

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: SafeProperties }) => void;
    gtag?: (command: "event", eventName: string, params?: SafeProperties) => void;
    dataLayer?: Array<Record<string, string>>;
  }
}

function currentPage(path: string) {
  return servicePaths.has(path) ? path : "other";
}

function placement(element: HTMLElement) {
  const raw = element.dataset.trackLocation;
  if (raw && allowedPlacements.has(raw)) return raw;
  if (element.closest('nav[aria-label="Mobile contact actions"]')) return "mobile_sticky_bar";
  if (element.closest('nav[aria-label="Mobile quick navigation"]')) return "mobile_navigation";
  if (element.closest('nav[aria-label="Primary navigation"]')) return "desktop_header";
  if (element.closest("footer")) return "footer";
  return "other";
}

function destination(element: HTMLAnchorElement) {
  const value = element.getAttribute("href") ?? "";
  if (value === jotformConsultationUrl) return "assessment_form";
  if (value === calendlySchedulingUrl) return "phone_consultation";
  if (value === "tel:+12516223200") return "call";
  if (value.startsWith("/") && !value.startsWith("//")) {
    const path = value.split(/[?#]/)[0] || "/";
    if (servicePaths.has(path)) return path;
  }
  return "other";
}

function sendEvent(name: string, props: SafeProperties) {
  // The site currently has optional provider hooks, not an installed analytics
  // destination. This bridge sends events only to a provider the owner connects.
  window.plausible?.(name, { props });
  if (window.gtag) {
    window.gtag("event", name, props);
  } else {
    window.dataLayer?.push({ event: "tree251_" + name.toLowerCase().replace(/[^a-z0-9]+/g, "_"), ...props });
  }
}

function eventForLink(link: HTMLAnchorElement): string | null {
  const target = destination(link);
  if (target === "assessment_form") return "Assessment Intent";
  if (target === "phone_consultation") return "Phone Consultation Intent";
  if (target === "call") return "Phone Call Intent";
  if (link.dataset.trackEvent === "Service Situation Click") return "Service Selection";
  if (target !== "other" && link.closest("nav, footer")) {
    return resourcePaths.has(target) ? "Resource Navigation" : "Service Navigation";
  }
  return null;
}

export function AnalyticsEventsBridge() {
  const pathname = usePathname();

  useEffect(() => {
    if (consultingPages.has(pathname)) {
      sendEvent("Service Page View", { page: currentPage(pathname) });
    }
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (anchor instanceof HTMLAnchorElement) {
        const name = eventForLink(anchor);
        if (name) {
          sendEvent(name, {
            page: currentPage(window.location.pathname),
            placement: placement(anchor),
            destination: destination(anchor)
          });
          return;
        }
      }

      // Existing non-conversion instrumentation remains, but untrusted
      // free-text labels and arbitrary data-* attributes are not exported.
      const tracked = event.target.closest<HTMLElement>("[data-track-event]");
      const allowed = new Set([
        "Navigation Click", "Permit Checker Click", "Social Link Click",
        "Verify ISA Click", "Back To Top Click", "Email Peter Click",
        "Real Estate Checklist Click", "Support Tree Education Click",
        "Submit Photos Click"
      ]);
      if (tracked && allowed.has(tracked.dataset.trackEvent ?? "")) {
        sendEvent(tracked.dataset.trackEvent!, {
          page: currentPage(window.location.pathname),
          placement: placement(tracked)
        });
      }
    };

    const handleToggle = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement) || !target.open) return;
      const section = target.closest("section");
      const sectionId = section?.id ?? "";
      // A fixed section identifier is sufficient to measure FAQ usage;
      // never export the actual question/answer text.
      const safeSection = ["faq", "services", "resources-projects"].includes(sectionId)
        ? sectionId : "other";
      sendEvent("Accordion Open", {
        page: currentPage(window.location.pathname),
        section: safeSection
      });
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("toggle", handleToggle, true);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("toggle", handleToggle, true);
    };
  }, []);

  return null;
}
