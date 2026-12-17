---
name: update-content
description: Change wedding details or site copy (dates, times, venues, addresses, RSVP link, gift info). Use when the user gives new wedding information or asks to edit text.
---

# Update content

- Edit `src/content.ts` only; components must not contain copy.
- Use exactly what the user gave. Anything missing stays `'TODO'`; list remaining TODOs at the end.
- Copy is in English.
- Refuse to commit private data (phone numbers, IBAN, guest list); the repo is public. Suggest linking to an external form instead.
- Run `npm run build` afterwards.
