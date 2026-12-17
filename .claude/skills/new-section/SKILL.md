---
name: new-section
description: Add a new section component to the one-page wedding site (e.g. Hero, Schedule, Venues, Rsvp, Gifts). Use when the user asks to create or scaffold a page section.
---

# Add a section

1. Add the section's copy to `src/content.ts` as a typed object. Unknown details are `'TODO'`; never invent dates, places or names.
2. Create `src/components/<Name>.tsx`: a functional component with typed props (or none) that reads from `content`.
   - Root element: `<section id="<kebab-name>" aria-labelledby="<kebab-name>-title">` with an `h2` carrying that id. Only the Hero has the page `h1`.
   - Mobile-first Tailwind: base classes for phones, then `md:` and `lg:`. Constrain width (e.g. `mx-auto max-w-3xl px-6`).
   - Theme tokens only (`bg-surface-alt`, `text-ink`, `text-primary-strong`, `font-title`...). No hex values, no default Tailwind colors.
   - Alternate `bg-surface` / `bg-surface-alt` with the neighbouring sections.
   - Transitions only with `motion-safe:`.
3. Import it in `src/App.tsx` in the right order.
4. Run the `check` skill.
