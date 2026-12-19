# Daniele & Nicol wedding website

Static one-page wedding website, hosted on GitHub Pages at https://daniele-nicol.github.io/wedding/

## Stack
- Vite, React, TypeScript (strict)
- Tailwind CSS v4 for styling
- Motion (`motion/react`) for animations, Lucide (`lucide-react`) for icons; no other UI, animation or font packages
- No router, backend, state manager or component library

## Structure
- `src/wedding.ts`: shared facts (names, date, photos incl. the hero carousel, venues with coords and parking spots, day timeline, RSVP settings)
- `src/i18n.tsx`: language context; `useT(text)` picks the current language
- `src/sectionOrder.ts`: section ids, page order, section numbers, menu items
- `src/sections.tsx`: section factory (`registry`, `createSection`)
- `src/components/sections/`: one component per section (Hero, Intro, Story, Day, Rsvp, Gifts, Faq; Hero and Intro have no number or menu entry)
- `src/components/rsvp/`: RSVP form (numbered sections: details, attendance with dropdowns for adults, children under 3 and children 3–9, guests, dietary needs, message), guest cards, dietary fields, form controls
- `src/lib/rsvp/`: RSVP adapter layer (`createRsvpAdapter()`): `email` (opens the guest's mail app, to `VITE_RSVP_EMAIL`), `appsScript` (Google Sheet + tagged email), `matrimonioCom` (link only), `devLog` (dev only); submission types and field formatting
- `src/components/layout/`: Header and Footer
- `src/components/ui/`: shared pieces (Section with per-section icons, Reveal, LinkButton, MapEmbed, Countdown, LanguageSwitch, BackToTop)
- `src/lib/format.ts`: `isSet`, dates, IBAN, asset and Google Maps URLs (`placeQuery`)
- `src/lib/calendar.ts`: Google Calendar link and `.ics` file
- `src/lib/geo.ts`: walking distance estimates and walking route links
- `src/theme.css`: all colors and fonts
- `src/index.css`: imports Tailwind and the theme, base styles and keyframes
- `docs/setup.md`: RSVP Google Sheet and IBAN setup
- `public/images/`: images

## Commands
- `npm run dev`: local development
- `npm run build`: type check and build (must pass before every commit)

## Code
- Code, comments and commits in English; site copy in English and Italian
- Functional components with typed props, no `any`
- Translations are local: each component declares `const text = { it: {...}, en: {...} }` and reads it with `useT(text)`; no shared translation files
- Every string exists in both `it` and `en`; type `text` with `Localized<...>` when keys must match
- Facts shared by both languages (dates, places, times) go in `src/wedding.ts`, not in `text`
- Wrap sections in `ui/Section`; hide unset values with `isSet()` instead of rendering broken links
- Build image paths with `import.meta.env.BASE_URL`, never `/images/...`

## Design
- Mood: "Wasabi Green" garden wedding; olive, sage, ivory and soft gold
- Use only theme tokens, never hex values or default Tailwind colors in components
- Fonts (Google Fonts link in `index.html`): `font-title` Instrument Serif for headings and the monogram, `font-body` Manrope for text, navigation and buttons
- Modern editorial layout: numbered sections with a sticky heading on the left (`ui/Section`), oversized serif type, thin rules, pill buttons, rounded cards
- Alternate `surface` and `surface-alt` sections; `dark` (ink) only for the RSVP section and the footer
- Use `primary-strong` for text and buttons; never gold or sand for text on light backgrounds (`secondary` is fine on `ink`)

## Responsive
- Mobile first; every section must work on phone, iPad and desktop
- Base classes for phones, `md:` for tablets, `lg:` for desktop
- Check at 375px, 768px, 1024px and 1440px, in portrait and landscape
- No horizontal scroll, touch targets at least 44px
- Constrain content width on large screens

## Animations and icons
- Animate with Motion; `App.tsx` wraps everything in `<MotionConfig reducedMotion="user">`
- Scroll reveals: `ui/Reveal`; scroll-linked effects (`useScroll`) must check `useReducedMotion()`
- Keep motion subtle: fades, short lifts, springs on small elements; no bouncing text
- Icons from `lucide-react`, `strokeWidth` 1.25 to 1.75, `aria-hidden="true"` when next to text; icon-only buttons need `aria-label`

## Accessibility and performance
- Semantic HTML, one `h1`, keyboard-usable links and buttons
- Images under 300 KB, with `alt` text and explicit dimensions

## Privacy
- The repository is public: no guest list, phone numbers or secrets
- IBAN and account holder come only from `VITE_IBAN` / `VITE_IBAN_HOLDER` (GitHub secrets, local `.env.local`); never commit them
- RSVP answers go by email from the guest's mail app (`rsvp.adapter: 'email'`, address only in `VITE_RSVP_EMAIL`, never committed), or to a Google Sheet through an Apps Script web app (`rsvp.adapter: 'appsScript'`, `rsvp.appsScriptUrl`), which also emails a notification whose subject starts with `rsvp.emailTag`; or guests reply on matrimonio.com (`rsvp.adapter: 'matrimonioCom'`, `rsvp.matrimonioComUrl`). Never store answers in the repo; the notification address lives only in the Apps Script
- matrimonio.com has no public API: do not scrape or call its private endpoints
- Keep the `noindex` robots meta tag in `index.html`

## Workflow
- Small changes, one task at a time
- No new dependencies unless asked
- Never invent wedding details: use `TODO` placeholders for facts; placeholder prose may be lorem ipsum, marked with a `TODO` comment
- Example photos in `public/images/example-*` are placeholders (see `docs/setup.md`)
- Do not push unless asked