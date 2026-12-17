# Setup

## IBAN (Gifts section)

The IBAN is never committed. It is read at build time from environment variables.

- **Local:** `.env.local` (git-ignored) holds `VITE_IBAN` and `VITE_IBAN_HOLDER`. It currently contains **fictitious** values for testing: replace them with the real ones. If the file is missing, copy `.env.example`.
- **GitHub Pages:** in the repository, go to Settings → Secrets and variables → Actions and add the secrets `VITE_IBAN` and `VITE_IBAN_HOLDER`. The deploy workflow passes them to the build.

Without the GitHub secrets, the published site shows a TODO instead of the IBAN.

Note: once built, the IBAN is visible on the published site to anyone with the link.

## RSVP: on-site form or matrimonio.com

`rsvp.mode` in `src/wedding.ts` picks how guests reply:

- `'form'` (default): the form on this site, with attendance, diet and allergies per guest. Answers go to your Google Sheet (below).
- `'external'`: a button to `rsvp.externalUrl`, e.g. the RSVP page of your wedding site on matrimonio.com. Their RSVP form updates the matrimonio.com guest list directly.

matrimonio.com (The Knot Worldwide) has no public API for guest lists or RSVPs, so the site cannot send answers into it. With `'form'`, export the Google Sheet and import it into matrimonio.com's guest list if you want everything in one place.

## RSVP form → Google Sheet

Answers are sent to a Google Sheet through a free Google Apps Script web app.

1. Create a Google Sheet (e.g. "Wedding RSVP").
2. Open Extensions → Apps Script, replace the code with the script below and save.
3. Deploy → New deployment → type **Web app**. Execute as **Me**, access **Anyone**. Authorize.
4. Copy the web app URL (ends with `/exec`) into `rsvpEndpoint` in `src/wedding.ts`.
5. Send a test reply from the site and check the new row. After editing the script, deploy a **new version** (Deploy → Manage deployments).

```js
const SHEET_NAME = 'RSVP'

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const data = e.parameter
    if (data.company) return ContentService.createTextOutput('ok') // spam trap
    delete data.company

    const book = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME)
    const headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : []
    Object.keys(data).forEach((key) => headers.includes(key) || headers.push(key))
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])

    // Prefix values that would run as formulas
    const safe = (value) => (/^[=+\-@]/.test(value) ? "'" + value : value)
    sheet.appendRow(headers.map((key) => safe(data[key] ?? '')))
    return ContentService.createTextOutput('ok')
  } finally {
    lock.releaseLock()
  }
}
```

Columns: `submittedAt`, `lang`, `name`, `email`, `attending`, `guestCount`, `guests` (one line per guest: name, child, "no dietary needs" or their diet, allergies/intolerances and notes), `allergies` (only guests with dietary needs, handy for the caterer), `message`.

The form uses `no-cors`, so the site cannot read the script's response: it shows "thank you" once the request is delivered. Check the sheet to confirm.

## Example photos

`public/images/example-*.jpg` are placeholders from Unsplash (free to use under the [Unsplash License](https://unsplash.com/license)). Replace them with your own photos (under 300 KB) and update `photos` in `src/wedding.ts` and the `alt` texts in `Hero.tsx` and `Story.tsx`.

- `example-hero.jpg`: https://unsplash.com/photos/e0-MjQe6fnA
- `example-story-1.jpg`: https://unsplash.com/photos/NIa30b7vVEs
- `example-story-2.jpg`: https://unsplash.com/photos/nwboHnE9zi4
