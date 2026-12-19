import type { ChildAge, Guest } from '../../lib/rsvp/index.ts'

export const newGuest = (kind: Guest['kind'], age: ChildAge | '' = ''): Guest => ({
  kind,
  name: '',
  age,
  dietary: '',
  diet: null,
  allergens: [],
  notes: '',
})

/** Grows or shrinks a list of guests, keeping what was already typed. */
export const resize = (list: Guest[], count: number, kind: Guest['kind'], age: ChildAge | '' = ''): Guest[] =>
  Array.from({ length: count }, (_, i) => list[i] ?? newGuest(kind, age))

const hasDetails = (guest: Guest) => guest.diet !== null || guest.allergens.length > 0 || guest.notes.trim() !== ''

/** What is still missing in a guest's food answer, if anything. */
export const dietaryProblem = (guest: Guest): 'missing' | 'details' | null => {
  if (guest.dietary === '') return 'missing'
  if (guest.dietary === 'some' && !hasDetails(guest)) return 'details'
  return null
}
