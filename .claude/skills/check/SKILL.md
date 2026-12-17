---
name: check
description: Verify the wedding site before committing - build, project rules and privacy. Use after any change, or when the user asks to check, verify or review the site.
---

# Check the site

1. Run `npm run build`. It must pass with no type errors.
2. Search `src/` for rule violations and fix them:
   - Hardcoded colors: `grep -rnE '#[0-9a-fA-F]{3,8}\b|\[(#|rgb)|\b(bg|text|border)-(red|blue|gray|slate|zinc|neutral|stone|amber|orange|white|black)-?' src/components src/App.tsx`
   - Absolute image paths: `grep -rn "'/images" src` (use `import.meta.env.BASE_URL`).
   - `any` types, and copy hardcoded in JSX instead of the component's local `text` object.
   - Translations: every `text` object has both `it` and `en` with the same keys, and the Italian is actually translated.
   - Motion: no new CSS keyframes when Motion can do it; scroll-linked effects check `useReducedMotion()`. Icon-only buttons have `aria-label`.
   - New sections are registered in `src/sections.tsx` and listed in `src/sectionOrder.ts`.
3. Privacy: no phone numbers, emails, guest names or secrets in the diff (`git diff`). No IBAN in any file: `grep -rniE '\b[A-Z]{2}[0-9]{2}[A-Z0-9 ]{11,30}\b' src docs` must only match placeholders. `.env.local` is not staged. `index.html` still has the `noindex` robots meta.
4. RSVP form: fields in `src/lib/rsvp/format.ts` (`toFields`) still match the columns and the Apps Script in `docs/setup.md`; the honeypot `company` field is still there.
5. Images in `public/images/` are under 300 KB: `find public/images -size +300k`.
6. Layout at 375, 768, 1024 and 1440px wide, in both languages (Italian strings are longer), with the RSVP form opened (attending = yes, 2+ guests): no horizontal scroll, header does not wrap, touch targets at least 44px. Run `npm run build && npx vite preview`, then use a browser tool if one is available. Headless Chrome windows can't go below about 500px wide, so emulate phone widths with DevTools device metrics instead.

Report what passed and what you fixed.
