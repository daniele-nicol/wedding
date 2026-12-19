import type { Allergen, Diet, Guest, RsvpSubmission } from './types.ts'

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
  childrenUnder3: String(s.attending ? s.childrenUnder3 : 0),
  children3to9: String(s.attending ? s.children3to9 : 0),
  guests: s.attending ? s.guests.map(describeGuest).join('\n') : '',
  dietary: s.attending
    ? s.guests
        .filter((g) => g.dietary === 'some')
        .map(describeGuest)
        .join('\n')
    : '',
  message: s.message,
})

/** Same subject as the Apps Script email, so one mail filter catches both. */
export const mailSubject = (s: RsvpSubmission, tag: string): string =>
  `[${tag}] ${s.name} — ${s.attending ? `Sì — ${s.adults} adulti, ${s.children} bambini` : 'No'}`

// The email is read by the couple: Italian, whatever language the guest used
const dietIt: Record<Diet, string> = { vegetarian: 'vegetariana', vegan: 'vegana', pescatarian: 'pescetariana' }
const allergenIt: Record<Allergen, string> = {
  gluten: 'glutine/celiachia',
  lactose: 'lattosio',
  eggs: 'uova',
  nuts: 'frutta a guscio',
  peanuts: 'arachidi',
  fish: 'pesce',
  shellfish: 'crostacei e molluschi',
  soy: 'soia',
  sesame: 'sesamo',
}

const guestLineIt = (g: Guest): string => {
  const who = g.kind === 'child' ? (g.age === '0-2' ? 'bambino sotto i 3 anni' : 'bambino 3–9 anni') : 'adulto'
  const food =
    g.dietary === 'some'
      ? [
          g.diet ? `dieta ${dietIt[g.diet]}` : null,
          g.allergens.length ? `allergie/intolleranze: ${g.allergens.map((a) => allergenIt[a]).join(', ')}` : null,
          g.notes.trim() ? `note: ${g.notes.trim()}` : null,
        ]
          .filter(Boolean)
          .join('; ')
      : 'nessuna esigenza alimentare'
  return `• ${g.name || '(senza nome)'} (${who}) — ${food}`
}

/** Plain-text email body, in Italian. */
export const mailBody = (s: RsvpSubmission): string => {
  const sent = new Date(s.submittedAt).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' })
  return [
    `Nome: ${s.name}`,
    s.email ? `Email: ${s.email}` : null,
    `Partecipa: ${s.attending ? 'Sì' : 'No'}`,
    s.attending ? `Adulti: ${s.adults}` : null,
    s.attending ? `Bambini sotto i 3 anni: ${s.childrenUnder3}` : null,
    s.attending ? `Bambini tra 3 e 9 anni: ${s.children3to9}` : null,
    s.attending ? `\nOspiti:\n${s.guests.map(guestLineIt).join('\n')}` : null,
    s.message.trim() ? `\nMessaggio:\n${s.message.trim()}` : null,
    `\n—\nInviato il ${sent} dal sito (lingua: ${s.lang})`,
  ]
    .filter(Boolean)
    .join('\n')
}
