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
