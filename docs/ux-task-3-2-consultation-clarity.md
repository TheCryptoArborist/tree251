# Task 3.2 — consultation journey clarity

## Scope
Small customer-facing improvements, with no analytics, reporting, tracking scripts, new forms, or service-policy changes.

- **Tree Inventories:** Near the two existing consultation options, explain what project information to prepare (objective, location, approximate size/count, timing) and distinguish email from the existing structured request form.
- **Real Estate:** Near the three existing hero actions, explain the difference between requesting an assessment, scheduling a phone consultation, and opening the homebuyer checklist. Prompt for address and due-diligence deadline without promising availability or a fixed price.
- Keep Jotform/Calendly destination URLs and booking behavior unchanged. Preserve the established scope-first quotation and separate deliverables language.

## Review/acceptance checks
- Verify both pages render with readable copy on mobile and desktop, no crowding or horizontal overflow.
- Verify existing links still go to the same Jotform/Calendly destinations; checklist stays internal.
- Recheck keyboard focus and heading order; no new interactive elements have been introduced.
- Run existing GitHub lint/typecheck/build and link, navigation, consultation regressions.
- Confirm Netlify preview corresponds to the PR head; no production deployment before owner approval.

## Explicit exclusions
No GA4, GTM, analytics dashboard, pixels, new events, cookies, pricing changes, external service configuration, booking, submission, or paid tools.
