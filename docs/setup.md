# Setup

## IBAN (Gifts section)

The IBAN is never committed. It is read at build time from environment variables.

- **Local:** `.env.local` (git-ignored) holds `VITE_IBAN` and `VITE_IBAN_HOLDER`. It currently contains **fictitious** values for testing: replace them with the real ones. If the file is missing, copy `.env.example`.
- **GitHub Pages:** in the repository, go to Settings → Secrets and variables → Actions and add the secrets `VITE_IBAN` and `VITE_IBAN_HOLDER`. The deploy workflow passes them to the build.

Without the GitHub secrets, the published site shows a TODO instead of the IBAN.

Note: once built, the IBAN is visible on the published site to anyone with the link.

## RSVP: where replies go

Replies go through an adapter (`src/lib/rsvp/`), picked by `rsvp.adapter` in `src/wedding.ts`:

| Adapter | What guests see | Where replies go |
|---|---|---|
| `email` (default) | The form on this site; on send, their mail app opens with the reply already written | An email from the guest to `VITE_RSVP_EMAIL`, once they press Send |
| `appsScript` | The same form; it is sent directly, no mail app needed | A row in your Google Sheet **and** an email to your dedicated mailbox |
| `matrimonioCom` | A button to `rsvp.matrimonioComUrl` | The RSVP page of your matrimonio.com wedding site, which updates its guest list |

### `email` adapter

1. Put your dedicated mailbox in `.env.local`: `VITE_RSVP_EMAIL=...` (git-ignored).
2. On GitHub: Settings → Secrets and variables → Actions → add the secret `VITE_RSVP_EMAIL`. The deploy workflow passes it to the build.

The address is not in the repository, but it is visible in the published page (a `mailto:` link always is). Downsides: the guest must press Send, and on a computer without a mail app nothing opens; the thank-you screen has a button to open the email again. For replies that arrive without the guest's mail app, switch to `appsScript`.

While `VITE_RSVP_EMAIL` (adapter `email`) or `appsScriptUrl` (adapter `appsScript`) is not set, `npm run dev` uses a dev adapter that logs replies in the browser console, so you can try the form. The published site shows "available soon".

### Why there is no matrimonio.com API connector

matrimonio.com (The Knot Worldwide) publishes no API for guest lists or RSVPs. Its private endpoints would need your account login inside a public web page (anyone could read it) and would break its terms of service and stop working at any change. The two supported routes are the `matrimonioCom` adapter (guests reply on matrimonio.com) or the `appsScript` adapter plus, if you want everything in matrimonio.com, exporting the sheet and importing it into its guest list.

### Email filter

Every email subject starts with `[RSVP Matrimonio D&N]` (`rsvp.emailTag`), followed by name, answer and number of people, e.g.
`[RSVP Matrimonio D&N] Mario Rossi — Sì — 2 adulti, 1 bambini`.
In Gmail: Settings → Filters → Create filter → Subject: `"RSVP Matrimonio D&N"` → apply a label and skip the inbox. The guest's email (if given) is set as Reply-To, so you can answer directly.

## Apps Script: Google Sheet + email

1. Create a Google Sheet (e.g. "Wedding RSVP") with the Google account that should own the answers.
2. Open Extensions → Apps Script, replace the code with the script below and set `NOTIFY_EMAIL` to your dedicated mailbox. The address stays in your Google account, never in this repo.
3. Deploy → New deployment → type **Web app**. Execute as **Me**, access **Anyone**. Authorize (it asks for Sheets and Gmail sending).
4. Copy the web app URL (ends with `/exec`) into `rsvp.appsScriptUrl` in `src/wedding.ts`.
5. Send a test reply from the site and check the new row and the email. After editing the script, deploy a **new version** (Deploy → Manage deployments).

```js
const SHEET_NAME = 'RSVP'
const NOTIFY_EMAIL = 'your-dedicated-mailbox@example.com' // only here, never in the repo
const SAVE_TO_SHEET = true

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const data = Object.assign({}, e.parameter)
    if (data.company) return ContentService.createTextOutput('ok') // spam trap
    delete data.company
    const tag = data.tag || 'RSVP'
    delete data.tag

    if (SAVE_TO_SHEET) saveRow(data)
    if (NOTIFY_EMAIL) sendEmail(tag, data)
    return ContentService.createTextOutput('ok')
  } finally {
    lock.releaseLock()
  }
}

function saveRow(data) {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME)
  const headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : []
  Object.keys(data).forEach((key) => headers.includes(key) || headers.push(key))
  sheet.getRange(1, 1, 1, headers.length).setValues([headers])
  // Prefix values that would run as formulas
  const safe = (value) => (/^[=+\-@]/.test(value) ? "'" + value : value)
  sheet.appendRow(headers.map((key) => safe(data[key] ?? '')))
}

function sendEmail(tag, data) {
  const yes = data.attending === 'yes'
  const subject = `[${tag}] ${data.name} — ${yes ? 'Sì' : 'No'}` + (yes ? ` — ${data.adults} adulti, ${data.children} bambini` : '')
  const body = [
    `Nome: ${data.name}`,
    `Email: ${data.email || '-'}`,
    `Partecipa: ${yes ? 'Sì' : 'No'}`,
    yes ? `Adulti: ${data.adults} · Bambini: ${data.children}` : '',
    yes ? `\nOspiti:\n${data.guests}` : '',
    yes ? `\nIntolleranze e allergie:\n${data.dietary || 'nessuna'}` : '',
    data.message ? `\nMessaggio:\n${data.message}` : '',
    `\nInviato: ${data.submittedAt} (${data.lang})`,
  ].filter(Boolean).join('\n')
  const options = /^[^@\s]+@[^@\s]+$/.test(data.email || '') ? { replyTo: data.email } : {}
  MailApp.sendEmail(NOTIFY_EMAIL, subject, body, options)
}
```

Columns: `submittedAt`, `lang`, `name`, `email`, `attending`, `adults` (10 years and over, replier included), `children` (total), `childrenUnder3`, `children3to9`, `guests` (one line per guest: name, adult or child with age group, "no dietary needs" or their diet, allergies/intolerances and notes), `dietary` (only guests with needs: ready for the caterer), `message`.

The form uses `no-cors`, so the site cannot read the script's response: it shows "thank you" once the request is delivered. Check the sheet or the mailbox to confirm.

## Example photos

`public/images/example-*.jpg` are placeholders from Unsplash (free to use under the [Unsplash License](https://unsplash.com/license)). Replace them with your own photos (under 300 KB) and update `photos` in `src/wedding.ts` and the `alt` texts in `Hero.tsx` and `Story.tsx`.

- `example-hero.jpg`: https://unsplash.com/photos/m9xr3qVI35g (Lake Como)
- `example-hero-2.jpg`: https://unsplash.com/photos/a_Qd8cyg_Go (Bellagio, Lake Como)
- `example-hero-3.jpg`: https://unsplash.com/photos/6o_DHz1kOTM (villa on Lake Como, cropped)
- `example-story-1.jpg`: https://unsplash.com/photos/NIa30b7vVEs (white roses)
- `example-story-2.jpg`: https://unsplash.com/photos/jBWvc-zHYkM (green valley)
