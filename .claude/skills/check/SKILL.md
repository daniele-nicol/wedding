---
name: check
description: Verify the wedding site before committing - build, project rules and privacy. Use after any change, or when the user asks to check, verify or review the site.
---

# Check the site

1. Run `npm run build`. It must pass with no type errors.
2. Search `src/` for rule violations and fix them:
   - Hardcoded colors: `grep -rnE '#[0-9a-fA-F]{3,8}\b|\[(#|rgb)|\b(bg|text|border)-(red|blue|gray|slate|zinc|neutral|stone|amber|orange|white|black)' src/components src/App.tsx`
   - Absolute image paths: `grep -rn "'/images" src` (use `import.meta.env.BASE_URL`).
   - `any` types and copy hardcoded in JSX instead of `content.ts`.
3. Privacy: no phone numbers, emails, IBAN, guest names or secrets in the diff (`git diff`). `index.html` still has the `noindex` robots meta.
4. Images in `public/images/` are under 300 KB: `find public/images -size +300k`.
5. If a dev server is available, check layout at 375, 768, 1024 and 1440px wide: no horizontal scroll, touch targets at least 44px.

Report what passed and what you fixed.
