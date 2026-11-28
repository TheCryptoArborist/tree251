# The Arborist

Primary business website for Peter Toler, ISA Certified Arborist in Mobile, Alabama.

The site is built around one lead-generation message:

> Get an independent tree assessment before paying for tree work.

This website is intentionally separate from permit trackers, emergency dashboards, public records
tools, or 311 hazard maps. The main conversion path is a tree assessment request, with secondary
paths for Calendly scheduling, photo submission, and ISA credential verification.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Verification

```bash
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

## Assessment Intake (Jotform)

Jotform is the only live consultation intake system:

- https://form.jotform.com/221198646412861

All primary assessment CTAs open this existing Jotform directly in a new browser tab.
The form owns submission questions, uploads, notifications, and confirmation. Do not
introduce a second intake system or change the Jotform configuration as part of CTA work.

A legacy Supabase consultation form was never used for production intake. Supabase
may still support separate site features; do not delete infrastructure or data
without a separate dependency review.

## Calendly

Phone consultation scheduling uses the active 15-minute Calendly event type:

- `https://calendly.com/petertoler/tree-care-phone-consultation`

The site currently takes its Calendly URL from `components/ConsultBranding.tsx`.

## Current Homepage Focus

- Independent tree assessments
- Tree risk assessments
- Storm damage evaluations
- Work prioritization
- Second opinions before hiring a tree service
- Tree preservation guidance
- Permit and Tree Commission guidance
- Property owner consultations
