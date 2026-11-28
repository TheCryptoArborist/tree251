# Tree251 conversion intent tracking — Task 2.4

## Measurement boundaries

This release measures **intent on Tree251**, not completed leads, bookings, conversations or revenue.

| Event | Trigger | Interpretation |
| --- | --- | --- |
| Assessment Intent | Click to external Jotform | Request started, not submitted |
| Phone Consultation Intent | Click to Calendly | Scheduling intent, not a booking |
| Phone Call Intent | Click telephone link | Dial intent, not connected call |
| Service Selection | Click service situation card | Service interest |
| Service Navigation / Resource Navigation | Follow relevant site navigation | Navigation engagement |
| Service Page View | Visit a defined service or resource page | Page reached |
| Accordion Open | Expand detail or FAQ item | Content interaction |

Do not use these event totals as completed-lead conversions. Verify completed Jotform submissions and Calendly bookings in their respective systems. Phone calls require separate call logs to verify connection and outcomes.

## Privacy boundaries

All event properties are limited to hard-coded page path (no query or fragment), placement and destination category. No user identity, IP address, form entries, photo filenames, full outbound URL, contact information, custom labels, cookie ID or persistent visitor ID is collected by the bridge.

This change adds no cookies, server-side event database, pixels, or local storage. The pre-existing homepage visitor counter is not an accurate unique-visitor denominator.

## Provider prerequisite

The existing bridge contained optional Plausible and Google Analytics hooks. There is no matching analytics script or provider configuration in the inspected repository or Netlify environment. These events will be emitted only **when an analytics provider is installed and configured**. Until then no persisted conversion reporting should be claimed.

Integration options: Plausible, Google Analytics via gtag, or an existing Google Tag Manager dataLayer. Configure only one intended provider path per event to avoid duplicate counts. Review any necessary privacy disclosure and consent requirements before loading a third-party analytics provider.

For verification, inspect the browser event capture with an instrumented mock; test clicks without submitting an assessment or booking a consultation.

## Task 3.1 reporting readiness

See [conversion-reporting-readiness.md](./conversion-reporting-readiness.md) for the audit, free reporting alternatives, data definitions, privacy requirements, and the owner-controlled provider activation checklist. No provider is installed by that documentation-only task.
