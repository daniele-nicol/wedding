export const diets = ['vegetarian', 'vegan', 'pescatarian'] as const
export const allergens = ['gluten', 'lactose', 'eggs', 'nuts', 'peanuts', 'fish', 'shellfish', 'soy', 'sesame'] as const

export type Diet = (typeof diets)[number]
export type Allergen = (typeof allergens)[number]
/** Every guest must answer: '' = not answered yet */
export type DietaryAnswer = '' | 'none' | 'some'

export interface Guest {
  name: string
  child: boolean
  dietary: DietaryAnswer
  diet: Diet | null
  allergens: Allergen[]
  notes: string
}

export const emptyGuest = (): Guest => ({ name: '', child: false, dietary: '', diet: null, allergens: [], notes: '' })

const hasDetails = (guest: Guest) => guest.diet !== null || guest.allergens.length > 0 || guest.notes.trim() !== ''

/** What is still missing in a guest's food answer, if anything. */
export const dietaryProblem = (guest: Guest): 'missing' | 'details' | null => {
  if (guest.dietary === '') return 'missing'
  if (guest.dietary === 'some' && !hasDetails(guest)) return 'details'
  return null
}

/** One readable line per guest, in English so the sheet stays consistent. */
export const describeGuest = (guest: Guest): string =>
  [
    guest.name,
    guest.child ? 'child' : null,
    guest.dietary === 'none' ? 'no dietary needs' : null,
    guest.dietary === 'some' && guest.diet ? guest.diet : null,
    guest.dietary === 'some' && guest.allergens.length ? `allergies/intolerances: ${guest.allergens.join(', ')}` : null,
    guest.dietary === 'some' && guest.notes.trim() ? `notes: ${guest.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join(' — ')
