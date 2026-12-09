# Harbour & Oak Renovations

Static marketing website for **Harbour & Oak Renovations**, a demonstration family-run residential renovation builder based in Kunda Park on the Sunshine Coast, Queensland.

## Stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`, unoptimised images)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with CSS custom properties
- **Typography:** Schibsted Grotesk (display) and Source Serif 4 (body) via `next/font/google`
- **Icons:** `lucide-react`
- **Package manager:** `pnpm`

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page: hero, team intro, featured projects, services list, scroll-drawn process timeline, before/after slider, client reviews, areas & FAQ, call to action |
| `/work` | All eight projects with URL-synced category filters (`?category=kitchens`) |
| `/work/[slug]` | Static case studies for all eight projects with facts bar, story, before/after slider, lightbox gallery, specs, and next-project link |
| `/services` | Five renovation services (`#kitchens`, `#bathrooms`, `#extensions`, `#whole-home`, `#outdoor-living`), cost table, job standards, process, and FAQ |
| `/about` | Company story since 2012, timeline, three working principles, team bios, demo licences table, and Kunda Park workshop details |
| `/contact` | Validated quote enquiry form (blur/submit validation, character counter, honeypot, 900 ms stubbed submission) and workshop map |
| `/privacy` | Demo privacy policy template |
| `/terms` | Demo terms of service template |
| `/sitemap` | Full HTML sitemap of all routes and project case studies |

## Highlights

- **Static export:** Generates pure HTML, CSS, and JS in `out/` with no database, login, or backend server.
- **Accessible interactions:** Keyboard-navigable `<dialog>` photo lightbox with focus trapping, accessible range-backed before/after slider, and 48 px minimum tap targets on mobile.
- **Mobile polish:** Sticky bottom action bar (`Call` and `Get a free quote`) after the hero (hidden on `/contact`), safe-area bottom spacing, and 16 px form inputs to prevent mobile zoom.
- **Brand mark & favicon:** Custom geometric Harbour & Oak SVG mark (`public/icon.svg` and `components/site/brand-mark.tsx`) wired into the browser tab icon, header, and footer.

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static build

```bash
pnpm build
```

The static site is exported to `out/`.

## Editing content

- All copy, project case studies, services, FAQs, and navigation links live in [`lib/data.ts`](lib/data.ts).
- Enquiry form submission is stubbed in [`lib/submit.ts`](lib/submit.ts), with comments showing where to connect a static form endpoint such as Formspree.

## Demo notice

Harbour & Oak Renovations Pty Ltd is a fictional demonstration business. Licence numbers, ABN, client quotes, and photography (via Unsplash) are placeholders for showcase purposes.
