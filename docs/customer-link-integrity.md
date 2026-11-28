# Tree251 customer link integrity — Task 2.7

This is a **read-only**, zero-subscription regression for the public customer journey. Run the workflow named **Customer link and route integrity** on a proposed change. It builds the website, serves it locally, and uses Chromium to check rendered navigation.

## Coverage

- 18 representative public pages: homepage, inventories, real estate and its checklist, planting, historic trees, the knowledge center and its five laws pages, storm checklist, tree-benefit calculator, report verification, confirmation and payment information.
- Existing header, mobile and footer navigation on those pages.
- Internal destination HTTP responses and fragment IDs, including links to other public pages.
- Legacy Contact, Contact Us, About and Permit Checker redirects.
- The exact existing Jotform and Calendly destination links remain present on each page; footer scheduling opens safely in a new tab.

The first passing run inspected **833 rendered links** and **72 distinct internal targets** (counts change as the site evolves).

## What this test does NOT do

- It does not verify that every external government, social or third-party URL remains available. Those sites may block automated clients or change their own URLs.
- It does not submit Jotform requests, make bookings, dial numbers, authorize payments or test actual municipal permitting decisions.
- It does not visit restricted or seasonal testing routes that are outside the primary customer journey.
- It does not replace visual design, screen-reader or full functionality testing.

The browser blocks external network resources and stubs its local API requests so the audit does not increment the website visitor counter. The checked public routes are served from the local development process, not from live production.

If this workflow finds a broken internal link later, correct the source link or add an intentional redirect in a separate reviewed PR. Do not automatically redirect an unavailable service to an unrelated page.
