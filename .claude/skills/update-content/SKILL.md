---
name: update-content
description: Change wedding details or site copy (date, times, venues, addresses, RSVP deadline or adapter, IBAN, hero photo, FAQ answers, translations). Use when the user gives new wedding information or asks to edit text.
---

# Update content

Where things live:
- `src/wedding.ts`: facts shared by both languages: names, `date` (ceremony start, ISO with offset), `photos`, `rsvp` (`deadline`, `adapter`, `appsScriptUrl`, `matrimonioComUrl`, `emailTag`, `maxAdults`, `maxChildren`), `venues` (name, address, optional `coords` and `mapQuery`, `parking` list of `{ coords, spaces?, inside?, shuttle? }`), `schedule` (the day timeline: time and venue), `travel` (approximate road distances shown in the FAQ), `photosCloudUrl` (shared photo album; its FAQ link appears once set).
- RSVP form: every guest must answer the food question (`dietary`: none / some); with "some" they must pick a diet, an allergen or write a note. Keep this rule when editing `rsvp/`.
- Coordinates are `[lat, lng]` numbers, e.g. `[45.81665, 9.236981]`. Setting a venue's `coords` turns on the walking distance and walking route from each of its car parks.
- A new timeline entry needs: an id in `EventId`, an entry in `schedule`, its title and text in both languages and an icon in `sections/Day.tsx`.
- Text is **local to each component**: the `text = { it, en }` object at the top of the file in `src/components/`. Change **both** languages, and write natural Italian, not word-for-word translation. Examples: FAQ answers in `sections/Faq.tsx`, story in `sections/Story.tsx`, form labels in `rsvp/`.
- IBAN and holder: environment only (`VITE_IBAN`, `VITE_IBAN_HOLDER`), see `docs/setup.md`. **Never write an IBAN in a file**. `.env.local` (git-ignored, currently fictitious values) may be edited locally when asked; never copy its values into tracked files. For the deploy, the user adds the GitHub secrets.

Rules:
- Use exactly what the user gave. Anything missing stays `'TODO'`; list the remaining TODOs at the end (`grep -rn TODO src`).
- Setting a venue or parking `address` turns on its map and direction buttons; `VITE_RSVP_EMAIL` turns on the form with adapter `email` (default), `rsvp.appsScriptUrl` with adapter `appsScript`; `rsvp.deadline` shows the deadline in the timeline, form and footer; `rsvp.adapter: 'matrimonioCom'` with `rsvp.matrimonioComUrl` replaces the form with a button. Changing `rsvp.emailTag` breaks the Gmail filter described in `docs/setup.md`.
- Photos: put them in `public/images/` (under 300 KB; hero landscape about 1920px wide), update `photos` with `src`, `width`, `height`, fill the alt texts in both languages (`Hero.tsx`, `Story.tsx`) and delete the `example-*` files you replaced.
- Lorem ipsum marks copy still to write (`grep -rn lorem src`); replace it in both languages and drop its `TODO` comment.
- The repo is public: refuse phone numbers and guest names.
- Run `npm run build` afterwards.
