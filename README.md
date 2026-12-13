# PawPals Pet Clinic: Landing Page

A responsive landing page for a **fictional** pet clinic, built with React, TypeScript and Vite.
All clinic content (name, hours, services) is made-up sample data. No real clinic data is used.

**Live site:** _TODO: paste your Netlify or Vercel URL here after deploying_

## Features

- Hero with tagline, "Book a visit" call-to-action and an original SVG illustration
- Three-card services strip that stacks on phones and sits in a row on desktop
- Layout built with **flexbox**, mobile-first, with **media queries** at 600px and 900px
- No horizontal scroll at 375px wide
- All content lives in one typed data file: [`src/data/clinic.ts`](src/data/clinic.ts)

## Run locally

Requires Node.js 20 or newer.

```bash
git clone <your-repo-url>
cd pawpals-clinic
npm install
npm run dev        # dev server at http://localhost:5173
```

Production build and local preview:

```bash
npm run build      # type-checks with tsc, then builds to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Project structure

```
src/
  data/clinic.ts        sample clinic name, hours, 3 services (typed)
  components/
    Header.tsx          logo + small CTA
    Hero.tsx            tagline, subtitle, CTA buttons, illustration
    Services.tsx        maps clinic.services into cards
    Footer.tsx          address and opening hours
  App.tsx               composes the page
  index.css             design tokens, flexbox layout, media queries
public/
  hero.svg              original illustration
  favicon.svg
```

## Responsive approach

| Width | Layout |
| --- | --- |
| under 600px (phone) | Everything stacked in one column; full-width buttons; cards stacked |
| 600px and up | Buttons sit side by side; larger headline |
| 900px and up (desktop) | Hero becomes two columns (text left, image right); service cards in one row |

The base styles are the phone layout, and `min-width` media queries add the larger layouts.

## Deploy

### Netlify
1. Push this repo to GitHub.
2. In Netlify choose **Add new site → Import an existing project** and pick the repo.
3. Build command `npm run build`, publish directory `dist` (also set in `netlify.toml`).

### Vercel
1. Choose **Add New → Project** and import the repo.
2. Vercel detects Vite automatically (build `npm run build`, output `dist`).

Then paste the live URL at the top of this README.

## Tech

React 19, TypeScript, Vite, plain CSS (flexbox and media queries).
