# Daniele & Nicol wedding website

Static one-page wedding website, hosted on GitHub Pages at https://daniele-nicol.github.io/wedding/

## Stack
- Vite, React, TypeScript (strict)
- Tailwind CSS v4 (only styling dependency, no animation or font packages)
- No router, backend, state manager or component library

## Structure
- `src/content.ts`: all text, dates, addresses and links, fully typed
- `src/theme.css`: all colors and fonts
- `src/index.css`: imports Tailwind and the theme, base styles only
- `src/components/`: one component per section (Hero, Schedule, Venues, Rsvp, Gifts)
- `src/App.tsx`: section order
- `public/images/`: images

## Commands
- `npm run dev`: local development
- `npm run build`: type check and build (must pass before every commit)

## Code
- All code, comments, commits and site copy are in English
- Functional components with typed props, no `any`
- No copy hardcoded in JSX
- Build image paths with `import.meta.env.BASE_URL`, never `/images/...`

## Design
- Mood: warm, elegant, sunset wedding; terracotta, sand, cream and gold
- Palette is provisional: use only theme tokens, never hex values or default Tailwind colors in components
- `font-title` for headings, `font-body` for text
- Generous spacing, thin gold dividers, alternate `surface` and `surface-alt` sections
- Light theme only
- Use `primary-strong` for text and buttons; never gold or sand for text on light backgrounds

## Responsive
- Mobile first; every section must work on phone, iPad and desktop
- Base classes for phones, `md:` for tablets, `lg:` for desktop
- Check at 375px, 768px, 1024px and 1440px, in portrait and landscape
- No horizontal scroll, touch targets at least 44px
- Constrain content width on large screens

## Animations
- Subtle CSS transitions with Tailwind only
- Prefix them with `motion-safe:`

## Accessibility and performance
- Semantic HTML, one `h1`, keyboard-usable links and buttons
- Images under 300 KB, with `alt` text and explicit dimensions

## Privacy
- The repository is public: no guest list, phone numbers, IBAN or secrets
- RSVP uses an external form (link in `content.ts`)
- Keep the `noindex` robots meta tag in `index.html`

## Workflow
- Small changes, one task at a time
- No new dependencies unless asked
- Never invent wedding details: use `TODO` placeholders
- Do not push unless asked