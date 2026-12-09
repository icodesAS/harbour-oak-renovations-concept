PROJECT
Harbour & Oak Renovations: demo marketing website for a family-run renovation builder on the Sunshine Coast, Queensland, Australia. Static site: no backend, no database, no login. Visitors are homeowners aged 35 to 65, usually on a phone, comparing two or three builders. The site must prove the work is good, show real projects with budgets and timeframes, and get a quote request or a phone call. Use Australian English (colour, licence, metre). Currency is AUD.

STACK
Next.js App Router, TypeScript, Tailwind CSS, lucide-react icons, static export (output: 'export', images unoptimized). If the tool cannot use Next.js, use Vite + React Router with the same routes (/work/:slug).

COLOURS (define as CSS variables, use only these)
--bg-dark: #1A1816
--surface-dark: #25221F
--line-dark: #3A3530
--text-on-dark: #F2EFEA
--muted-on-dark: #A39C92
--bg-light: #F5F4F2
--surface-light: #FFFFFF
--line-light: #E2DFDA
--text-on-light: #1A1816
--muted-on-light: #66605A
--accent: #B58B5C (brass: primary buttons, key links on dark, focus rings, star icons)
--accent-hover: #C79C6C
--accent-on-light: #8A6238 (same brass, darker, for text links on light backgrounds)
--error: #D1584B (form errors only)
Text on the accent button is --bg-dark.

FONTS (Google Fonts)
Display: Schibsted Grotesk, weights 500/600/700. Used for headlines, nav, buttons, labels, footer headings.
Body: Source Serif 4, weights 400/600, plus 400 italic. Used for paragraphs of two or more lines.
Scale: H1 clamp(44px, 7vw, 88px) / line-height 1.0 / letter-spacing -0.03em / weight 600. H2 clamp(32px, 4.5vw, 56px) / 1.05 / -0.02em. H3 24px / 1.2. Body 18px (17px on mobile) / line-height 1.65. Small text 14px. Paragraph width max 62ch. Sentence case everywhere.

SHAPE AND SPACING
Borders: 1px hairlines in --line-dark or --line-light. No shadows at all.
Radius, three values only: 20px (photos, large panels), 12px (inputs), 999px (buttons, pills).
Spacing unit 8px. Section padding 128px desktop, 80px mobile. Container max 1240px, side padding 24px mobile, 48px desktop. 12-column grid, 24px gap.
Section backgrounds alternate dark and light (see the order in Prompt 1).
Primary button: accent pill, label in Schibsted Grotesk 600, with a 36px dark circle holding an arrow icon on the right. Minimum height 48px. Secondary button: plain text link with underline on hover.

MOTION
Easing cubic-bezier(0.22, 1, 0.36, 1).
1. Hero on first load only: headline lines rise 24px and fade in, 80ms apart; photo frame reveals with a clip-path from the bottom. Total under 900ms.
2. Photos in sections reveal once, softly (opacity plus slight clip, 600ms), the first time they enter the screen. Text does not animate on scroll.
3. The process timeline line draws as you scroll. This is the one signature scroll effect.
4. Hover: buttons (arrow circle nudges 4px), links (underline), project cards (photo scales 1.0 to 1.04 over 600ms, nothing else moves).
5. Things that respond to a click animate in 200 to 300ms: menu, accordion, slider, filters, lightbox, form confirmation.
6. Respect prefers-reduced-motion: turn off everything except fades under 150ms.
7. Smooth anchor scrolling with CSS scroll-behavior only. No scroll libraries.

UX RULES
Sticky header 72px. Mobile sticky bottom bar with Call and Get a free quote (appears after the hero, hidden on /contact). Visible 2px accent focus ring with 3px offset on every interactive element. All tap targets at least 48px. Every image has descriptive alt text, fixed aspect ratio (no layout shift), lazy loading except the hero. Form labels sit above inputs; error messages say how to fix the problem. Form inputs are 16px on mobile. Button names stay identical everywhere: "Get a free quote", "See the project", "See all work".

WRITING RULES
Every sentence carries a fact (a material, a number, a suburb, a day of the week). Plain verbs, active voice, no filler. Banned words: welcome, excellence, passionate, solutions, journey, dream home, tailored, seamless, world-class, elevate.

This project uses pnpm. Use "pnpm install", "pnpm dev" and "pnpm build". Never use npm or create package-lock.json.

DO NOT
- No gradients, except one plain dark-to-transparent fade (max 40% of the photo height) behind text that sits on a photo.
- No cards inside cards. No box around every section. Photos are not cards.
- No shadows, glow, blur or glass effects.
- No row of three identical boxes with an icon on top. Use lists with dividers, a table, or an uneven photo layout.
- No tracked-out ALL CAPS labels above headings. No text-transform: uppercase anywhere.
- Never colour or italicise a single word inside a headline.
- No 01/02/03 numbers except in the process timeline (a real sequence).
- No emoji. Icons only: arrow, plus, minus, close, check, star, phone, menu, chevrons.
- No Lorem ipsum, no "Coming soon", no "Feature one".
- No scroll fade-up on every section, no hover lift on every card, no parallax, no auto-playing carousels, no cursor effects, no full-page loading spinners.
- Do not add pages, sections or features that were not requested.