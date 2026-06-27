# CVMI 2027 — Conference Website

Production-ready website template for the **6th IEEE International Conference on Computer
Vision and Machine Intelligence (CVMI 2027)**, hosted by **IIITDM Kancheepuram**.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui**, branded
with the IIITDM "Academic Prestige" design system (deep maroon · emerald · gold, Roboto Flex).

> ⚠️ **This is a template populated with placeholder/dummy data.** Dates, names, fees,
> speakers, and committee members are illustrative. Replace them with official details
> before going live (see [Editing content](#editing-content)).

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Pages

| Route           | Description                                                        |
| --------------- | ------------------------------------------------------------------ |
| `/`             | Home — hero, countdown, about, important dates, highlights, tracks, speakers, sponsors, CTA |
| `/about`        | About CVMI, host institute (IIITDM), and CVMI history timeline     |
| `/cfp`          | Call for Papers — tracks/topics, submission guidelines, important dates |
| `/speakers`     | Keynote & invited speakers                                         |
| `/committee`    | Patrons, chairs, organizing & advisory committee                  |
| `/registration` | Fee table (INR/USD) + mock registration form                      |
| `/schedule`     | Three-day program with PhD colloquium                             |
| `/venue`        | Venue, travel, and accommodation                                  |
| `/contact`      | Contact details + mock contact form + map                        |

## Project structure

```
app/                 App Router pages + root layout + globals.css (design tokens)
components/
  layout/            Header, Footer, Logo
  sections/          Home-page sections (Hero, Highlights, Tracks, …)
  common/            Reusable UI (cards, tables, timeline, countdown, social icons)
  forms/             Mock forms (registration, contact, newsletter)
  ui/                shadcn/ui primitives
content/             ✏️ All site data as typed TS modules (single source of truth)
lib/                 utils (cn) + zod validators
```

## Editing content

All copy and data live in typed modules under `content/` — components never hardcode data.
To customise the site, edit these files:

- `content/conference.ts` — name, dates, venue, host, contact, social links
- `content/important-dates.ts` — submission/registration timeline
- `content/tracks.ts` — research tracks & topics
- `content/speakers.ts` — keynote/invited speakers
- `content/committee.ts` — committee members
- `content/fees.ts` — registration fee table & notes
- `content/schedule.ts` — program schedule
- `content/sponsors.ts` · `content/history.ts` · `content/highlights.ts` · `content/nav.ts`

## Design tokens

The brand palette, fonts, radii, and spacing are defined in `app/globals.css`
(`@theme` block). Brand utilities such as `bg-maroon`, `text-emerald`, `text-gold-dark`,
`bg-surface`, and `py-section` are available throughout.

| Token   | Value     | Use                          |
| ------- | --------- | ---------------------------- |
| maroon  | `#8a0225` | Primary brand / buttons / nav |
| emerald | `#1b5340` | Secondary / sustainability    |
| gold    | `#8b6d31` | Accents / highlights          |

## Forms

The registration, contact, and newsletter forms are **UI-only mocks** (react-hook-form +
zod validation + a success toast; no network call). To make them functional, replace the
`onSubmit` handler in each `components/forms/*.tsx` with a call to an API route, server
action, or a service such as Resend/Formspree.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new) — framework auto-detects as Next.js.
3. Deploy (no environment variables required for the template).

## Assets to replace

- Official CVMI / IIITDM / IEEE logos → drop into `public/images/` and update
  `components/layout/logo.tsx`.
- Speaker & committee photos → add to `public/images/` and set the `image` field in the
  relevant `content/*.ts` entry (the UI falls back to initials avatars when absent).
- The brand favicon is `app/icon.svg` (Next.js generates the favicon from it). Add an Open
  Graph preview image (1200×630) for richer social sharing.

## Image credits

Campus photography in `public/images/campus/` is sourced from Wikimedia Commons
(© Sharath C / User:SharathC01, licensed **CC BY-SA 4.0**) and is used here as
placeholder imagery. Attribution is shown on the pages that use it (configured in
`content/gallery.ts`). For the production site, replace these with the institute's own
high-resolution photography.
