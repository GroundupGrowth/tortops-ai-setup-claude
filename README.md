# TortOps AI Setup — Landing Page

A self-contained, production-ready marketing landing page for **TortOps AI Setup**: a done-for-you,
approval-based AI operating system for tort & personal-injury firms (intake, referral follow-up,
case-context brain, and marketing assets).

Built with Vite + React + TypeScript and plain CSS — no UI framework, no runtime CSS dependency.
The visual language (white header, serif editorial hero, warm cream surfaces, navy proof/stats band,
service cards, alternating image/text sections, strong footer) is modeled on Student Loan Clarity's
warm legal / professional-services aesthetic.

## Getting started

```bash
npm install
npm run dev      # local dev server (Vite)
npm run build    # type-check (tsc -b) + production build to dist/
npm run preview  # serve the production build locally
npm run lint     # type-check only, no emit
```

## Project structure

```
index.html        # document shell, meta/OG tags, Google Fonts (Source Serif 4 + Inter)
src/
  main.tsx        # React entry point
  App.tsx         # the whole page — thin rendering layer over content.ts
  content.ts      # ALL marketing copy and data (edit text here)
  icons.tsx       # hand-rolled line icons in one consistent stroke style
  index.css       # design system + every section's styles (plain CSS, brand tokens in :root)
  vite-env.d.ts
```

## Editing the page

- **Copy / content:** everything user-facing lives in [`src/content.ts`](src/content.ts) — brand,
  hero, pains, before/after outcomes, what's-included, the Hermes + Obsidian mechanism, process,
  proof/stats, packages, FAQ, footer, and the legal disclaimer. `App.tsx` only renders over it.
- **Colors / type:** brand tokens (`--navy`, `--gold`, `--cream`, `--ink`, `--slate`, `--line`)
  are defined at the top of [`src/index.css`](src/index.css).
- **Icons:** add a new key to `IconKey` in `content.ts` and a matching entry in `icons.tsx`.

## Before launch (placeholders to replace)

- Phone number and booking link (`BRAND.phoneDisplay` / `BRAND.phoneHref`).
- The booking form is a **demo** — it stores/sends nothing. Wire it to a real scheduler/CRM.
- Testimonials and the proof band are placeholders until real, written-permission client reviews exist.
- Replace the `PLACEHOLDER` hero/section imagery with real photography.
- Add a real `1200×630` social share image at `/og-default.png`.
- Footer contact details (`FOOTER.address`, `FOOTER.emailHref`).
