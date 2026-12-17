import type { Guest, RsvpSubmission } from './types.ts'

/** One readable line per guest, in English so the sheet and the emails stay consistent. */
export const describeGuest = (guest: Guest): string =>
  [
    guest.name || '(no name)',
    guest.kind === 'child' ? `child ${guest.age || '?'} y` : 'adult',
    guest.dietary === 'none' ? 'no dietary needs' : null,
    guest.dietary === 'some' && guest.diet ? guest.diet : null,
    guest.dietary === 'some' && guest.allergens.length ? `allergies/intolerances: ${guest.allergens.join(', ')}` : null,
    guest.dietary === 'some' && guest.notes.trim() ? `notes: ${guest.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join(' — ')

/** Flat key/value fields: column names in the sheet and lines in the email. */
export const toFields = (s: RsvpSubmission): Record<string, string> => ({
  submittedAt: s.submittedAt,
  lang: s.lang,
  name: s.name,
  email: s.email,
  attending: s.attending ? 'yes' : 'no',
  adults: String(s.attending ? s.adults : 0),
  children: String(s.attending ? s.children : 0),
  guests: s.attending ? s.guests.map(describeGuest).join('\n') : '',
  dietary: s.attending
    ? s.guests
        .filter((g) => g.dietary === 'some')
        .map(describeGuest)
        .join('\n')
    : '',
  message: s.message,
})
