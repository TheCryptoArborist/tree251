# Task 3.4 — Mobile navigation and consultation accessibility

## Audit findings
- The fixed mobile action bar uses short labels **Call**, **Schedule**, and **Request**; the latter two are ambiguous without context.
- The horizontal quick navigation has an established ordering covered by an existing regression and should not be reordered casually.
- The fixed contact bar covers the bottom portion of the viewport; without reserved document clearance, last-page/footer links can be obscured when scrolling to the end.
- Existing desktop resources, skip link, focus-ring utility, reduced-motion support, Jotform and Calendly destinations are preserved.

## Changes
- Rename mobile bar labels to **Call**, **Phone consult**, and **Assessment** with descriptive screen-reader labels; keep destination URLs and safe new-tab behavior.
- Preserve the existing mobile quick-navigation ordering and label. Keep horizontal scrolling contained within the navigation.
- Reserve responsive bottom space (including device safe-area inset) to keep footer links clear of the fixed contact actions.
- Add isolated Playwright regression checks at 320px, 390px, and 768px plus desktop visibility. Tests do not click, dial, submit forms or make bookings.

## Out of scope
No analytics, event changes, tracking, user-identifying data, pricing, business policy, paid services or third-party configuration.

## Acceptance
- [ ] GitHub lint, typecheck, build, and mobile regression pass on the PR head.
- [ ] Existing customer-link and accessibility workflows pass.
- [ ] Netlify preview for PR head is ready.
- [ ] Manual review recommended on an actual iPhone or iPad before final rollout.
- [ ] Explicit owner approval before merge/deploy.
