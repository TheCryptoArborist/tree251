# Tree251 — Task 3.1: conversion reporting readiness

Status: **not connected**. This document is a review and deployment plan, not a claim that analytics is collecting data.

## Audit of the current implementation (2026-11-28)

- `components/AnalyticsEventsBridge.tsx` recognizes **Assessment Intent**, **Phone Consultation Intent**, **Phone Call Intent**, **Service Selection**, **Service Navigation**, **Resource Navigation**, **Service Page View**, and **Accordion Open**. Other static navigation actions are also supported.
- Its metadata is restricted to allowlisted page paths, placements, destination categories and section codes. It never intentionally sends URL queries, form fields, visitor identifiers or user-entered text.
- The bridge calls an **existing** `window.plausible`, `window.gtag`, or (when `gtag` is absent) an **existing** `window.dataLayer`. It does not load any of them. Without a provider there is no persisted reporting.
- `app/layout.tsx` mounts the event bridge, but contains no Google Analytics, Google Tag Manager, or Plausible loader. No corresponding analytics configuration was identified in the available Netlify project environment review. **Re-check before any provider is configured.**
- Jotform and Calendly open on third-party sites: outbound clicks represent *intent only*. Their final submission and booking events are not captured by this bridge. Telephone clicks do not establish connected calls.
- The homepage's existing visitor counter is not a unique-visitor or funnel denominator and should not be compared to completed leads.

## Free and low-cost options: decision table

| Option | Monetary consideration | What it measures | Limitation |
| --- | --- | --- | --- |
| **GA4 (recommended when approved)** | No-charge standard GA4 offering; check current limits and terms before setup | Page views and configured website conversion-intent events, with reporting by page and event | Third-party collection, consent/privacy review, configuration required; does **not** independently confirm Jotform submissions or Calendly bookings |
| **Google Tag Manager + GA4** | No-charge standard GTM container and GA4; check current terms | Routes existing `dataLayer` events to GA4, if tags and triggers are specifically configured | More configuration; never enable GA4 gtag *and* a GTM forwarding route for the same events or counts may duplicate |
| **Jotform + Calendly account reports** | Existing plan reporting; free-plan features and quotas vary | Actual received assessment submissions and confirmed consultation bookings | Separate systems, no unified attribution, no full website click funnel |
| **Google Search Console** | Free | Organic search visibility and search clicks | Not a conversion-event or appointment-completion analytics system |
| **Plausible** | Typically subscription-based (confirm current terms) | Lightweight event reports via existing optional hook | Not a zero-cost default and not connected |

**Recommendation:** Do not install any provider as part of Task 3.1. Preserve existing privacy-safe tracking; use the existing Jotform/Calendly records for completed outcomes. After owner approval of a provider and its privacy/consent requirements, configure *one* event-delivery path. GA4 is a prospective no-cost reporting choice, not a live integration.

## Definitions for operational reporting

| Measure | Source | Interpretation |
| --- | --- | --- |
| Assessment intents | Tree251 analytics provider, if connected | Clicks to Jotform; not submissions |
| Phone consultation intents | Tree251 provider, if connected | Clicks to Calendly; not bookings |
| Phone call intents | Tree251 provider, if connected | Dial-link clicks; not connected calls |
| Assessment requests received | Jotform submissions | Actual submissions, subject to spam/test exclusion |
| Consultations booked | Calendly event bookings | Actual bookings, subject to cancellation/rescheduling reconciliation |
| Connected phone consultations | Business call notes | Confirmed conversations, not directly observable from website |
| Leads / customers acquired | Manually verified CRM or business records | Never inferred from website clicks |
| Intent rate | Assessment Intent / eligible page views, same reporting provider/timeframe | **Directional only**; do not use the visitor counter as denominator |
| Request-to-book ratio | Reconciled records over compatible dates and definitions | Not a per-visitor funnel without explicit privacy-conscious joining |

Use consistent America/Chicago report windows. Deduplicate internal tests and spam. Do not claim exact visitor-to-booking attribution when cross-domain records are unlinked.

## Owner-controlled activation checklist (future change only)

1. Choose whether to connect GA4 directly or through GTM; obtain owner approval and review current privacy disclosure, consent and third-party processing requirements.
2. Configure one property/container for `tree251.xyz` and its preferred hostname. Do not transmit personal information or full query strings as event parameters; disable unwanted enhanced measurement if necessary.
3. Implement provider loading in a **separate reviewed PR**. Preserve the allowlisted bridge; do not put tracking IDs, secrets or tokens into publicly shared review notes beyond nonsecret public measurement IDs needed for implementation.
4. In an isolated browser check at mobile and desktop widths, verify a single `Assessment Intent`, `Phone Consultation Intent`, and `Phone Call Intent` per action, and no outbound full URLs, form fields or URL query values.
5. Verify provider **debug/realtime** receipts and eventual aggregated dashboard counts. Browser mock tests **alone do not prove delivery to the provider**.
6. Consult existing Jotform and Calendly records for completed outcomes; optionally compile a monthly aggregate manually, without user identifiers.
7. After a separate approval, deploy and monitor error rates and event duplication, with a documented rollback.

## This task's acceptance criteria

- [x] Verify event taxonomy, safe metadata, provider dependencies and outcome limitations in source.
- [x] Document free reporting alternatives and a conservative measurement plan.
- [x] Preserve zero-cost, no-provider, no-cookie, no-form-submission behavior in the changes.
- [ ] GitHub checks green on the Task 3.1 PR head.
- [ ] Netlify deploy preview ready for the same head commit.
- [ ] **Explicit owner approval before merge/production deployment.**

This task does not create analytics accounts, inject analytics scripts, connect Jotform/Calendly credentials, change form settings, send real booking requests or add paid services.
