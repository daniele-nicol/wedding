---
name: new-section
description: Add a new section to the one-page wedding site (e.g. Gallery, Accommodation). Use when the user asks to create, scaffold or add a page section.
---

# Add a section

Sections are built by the factory in `src/sections.tsx`. Keep the page short: suggest putting small topics in the FAQ (`Faq.tsx`) before adding a section.

1. **Id**: add it to `SectionId` in `src/sectionOrder.ts` and place it in `sectionOrder`. If it should not be in the menu, add it to the `Exclude` in `NavId`.
2. **Menu label**: if it is in the menu, add the label to `nav` in both languages in `src/components/layout/Header.tsx`.
3. **Component**: create `src/components/sections/<Name>.tsx` with its translations **inside the file**:
   ```tsx
   import { useT } from '../../i18n.tsx'
   import { Section } from '../ui/Section.tsx'

   const text = {
     it: { eyebrow: '...', title: '...' },
     en: { eyebrow: '...', title: '...' },
   }

   export function Name() {
     const t = useT(text)
     return (
       <Section id="name" eyebrow={t.eyebrow} title={t.title} tone="alt">
         ...
       </Section>
     )
   }
   ```
   - Use `Localized<{...}>` from `src/i18n.tsx` as the type of `text` when it has `Record` keys, so both languages must match.
   - Shared facts (times, addresses, URLs) go in `src/wedding.ts`. Unknown details are `'TODO'`; never invent dates, places or names.
   - `Section` renders the number, the sticky `h2` and the reveal animation. Only `Hero` has the `h1`.
   - Pick a `tone` (`surface` / `alt`) different from both neighbours; `dark` is reserved for RSVP.
   - Theme tokens only (`text-ink/80`, `text-primary-strong`, `bg-surface-alt`, `font-title`...). No hex values, no default Tailwind colors.
   - Modern editorial style: large `font-title` text, thin `border-ink/15` rules, `rounded-3xl` cards, pill buttons (`buttonBase` / `LinkButton`, which takes an `icon`).
   - Icons: `lucide-react`, `strokeWidth` 1.25–1.75, `aria-hidden="true"` next to text, `text-primary-strong` on light backgrounds.
   - Motion: wrap lists or cards in `ui/Reveal` (optional `delay` for staggering); use `AnimatePresence` for things that open and close. Any `useScroll` effect must respect `useReducedMotion()`.
   - Mobile first: base classes for phones, then `md:` and `lg:`.
   - Hide links and maps when `isSet(value)` is false. Maps: `ui/MapEmbed`, `mapLinkUrl`, `directionsUrl`.
4. **Register**: add the component to `registry` in `src/sections.tsx`.
5. Run the `check` skill.
