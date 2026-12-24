---
project: khsystems-org
type: changelog
status: active
last_updated: 2026-12-23
tags: [project/khsystems-org]
---

# Changelog

See also: [[Project]], [[Decisions]]

Reconstructed from `git log`. The repository currently has a single commit —
this appears to be a fresh/squashed history rather than the full development
record.

## 2026-12-24 — Phone-only site (not yet published)

- All online forms are off behind `FORMS_ENABLED` in `src/lib/content/site-options.ts`. Referral, appointment, contact, careers and survey pages show phone numbers instead; the newsletter sign-up is hidden; `email.ts` refuses to send while forms are off.
- Site text no longer promises online forms, and stays correct if they return.
- Before turning forms back on: `RESEND_API_KEY`, and HIPAA agreements with the email and hosting companies.

## 2026-12-23 — PRP ad page (`/start/prp`, `45cfc51`)

- Landing page for PRP ads: call button, what PRP helps with, offices, accepted plans as text (no logos). `noindex` and not in the menu or sitemap.
- A two-question guide (Medicaid, current clinician) shows the right next step, because PRP needs a clinician's referral. Answers stay in the browser and must never be stored, sent or logged.
- No ad tracking. Do not add any until KHS approves a HIPAA-safe setup.

## 2026-12-23 — FDA label pages and launch fixes (`7c49ab3`, `149b117`)

- The 27 medication pages without a licensed sheet now show a plain-English reading of the current FDA label: boxed warning, urgent signs, common effects, other warnings, who should not take it, and what to tell the provider. Text, label date and DailyMed set ID are in `src/lib/content/medication-labels.json`.
- These pages say "Draft: not yet reviewed by our clinical staff", are `noindex` and are left out of the sitemap. After clinical approval, remove the note in `drug-label-page.tsx`, the `robots` rule in the page and the filter in `sitemap.ts`.
- Old WordPress addresses redirect to the new pages (`next.config.ts`).
- Forms that could not be delivered say so and keep what was typed; failed Resend sends are no longer reported as delivered; submissions are no longer written to the server log.
- Open before the domain move: Resend key, HIPAA agreements for referral form email and hosting, DNS access.

## 2026-12-23 — Medication pages replace the PDFs (`8b06d04`, `2355bd1`)

- Each of the 29 medications has a web page at `/medication-side-effects/<slug>`, plus one for the Quick Medication Fact Sheet. The site no longer links to any medication PDF, so the old `/wp-content/` files are not needed for the domain move.
- Word for word: the KHS Quick Medication Fact Sheet, and the AAPP/NAMI sheets for atomoxetine and escitalopram (CC BY-ND 4.0, complete and with attribution). Text is in `src/lib/content/medication-sheets.ts`.
- The other 27 show only our own summaries and a MedlinePlus link. Their verbatim sheets await the authors' permission (Rajnish Mago MD / Simple and Practical Medical Education; the source of the gabapentin sheet is unknown).
- Open: the summaries still need clinical review.

## 2026-12-23 — Facts and content matched to the live site (`8b0dd3c`, `041b72e`)

- Medicaid only (no self-pay); PRP needs a treating clinician's referral; each office has its own phone; clinicians match the live team page (20).
- Added the 27 adult PRP priority population diagnoses and a messaging terms page; privacy policy and resources replaced with the live text.
- Open: medication PDFs are still linked from the old site's `/wp-content/` and will break when the domain moves; medication side-effect summaries need clinical review; KHS to confirm how PRP assessments should be sent.

## 2026-12-23 — Facts matched to the live site (branch `feat/individual-therapy-page`, not yet published)

- Payment: Medicaid only. Self-pay and private insurance are not accepted; the cash, check and money order wording is gone.
- PRP needs a referral from the client's treating mental health clinician. Outpatient care takes self-referrals.
- `company.phone` is the new-client line, 443-689-1100. Each office in `company.ts` has its own number.
- Clinicians match the live team page: 20 people. New clinicians have no photo.
- Open: the two intro videos still show 410-578-4340 on screen (now the Baltimore office number), so their captions do too.

## 2026-12-23 — Service pages and plan logos (branch `feat/individual-therapy-page`, not yet published)

- All nine service pages use one layout (`service-page-layout.tsx`); their content lives in `src/lib/content/services.ts`.
- Accepted plans move across those pages and `/services`, with a pause button. Logos are in `public/images/plans/`, each from the plan's own website. UnitedHealthcare shows as text (file not yet saved).
- Corrected two plan names: UnitedHealthcare Community Plan, Wellpoint Maryland.
- Open: KHS to confirm it may show the plans' logos; check Priority Partners' enrollment status.

## 2026 — Initial commit

- **`eac6e80`** — Improve SEO, AI-crawler visibility, and structured data
  sitewide. Includes `public/llms.txt` for AI-crawler visibility and
  sitewide structured data. This commit represents the full current state of
  the Next.js rebuild: App Router site with ~20 top-level routes plus 8
  service sub-pages, 5 Resend-backed forms, EN/ES bilingual chrome and Home
  page via next-intl, and the legacy WordPress export preserved under
  `legacy-export/` as a content reference only.

This documentation set (`docs/obsidian/`) was added after this commit and
does not itself represent an application change.
