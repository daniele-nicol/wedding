export const diets = ['vegetarian', 'vegan', 'pescatarian'] as const
export const allergens = ['gluten', 'lactose', 'eggs', 'nuts', 'peanuts', 'fish', 'shellfish', 'soy', 'sesame'] as const
/** Children's age groups asked in the form; from 10 years old guests count as adults */
export const childAges = ['0-2', '3-9'] as const

export type Diet = (typeof diets)[number]
export type Allergen = (typeof allergens)[number]
export type ChildAge = (typeof childAges)[number]
/** Every guest must answer: '' = not answered yet */
export type DietaryAnswer = '' | 'none' | 'some'

export interface Guest {
  kind: 'adult' | 'child'
  name: string
  /** Children only */
  age: ChildAge | ''
  dietary: DietaryAnswer
  diet: Diet | null
  allergens: Allergen[]
  notes: string
}

/** Everything a guest sends with the RSVP form, independent of where it goes. */
export interface RsvpSubmission {
  submittedAt: string
  lang: string
  name: string
  email: string
  attending: boolean
  adults: number
  /** All children, then split by age group */
  children: number
  childrenUnder3: number
  children3to9: number
  guests: Guest[]
  message: string
  /** Spam trap: bots fill it, people never see it */
  honeypot: string
}

/**
 * Where RSVP replies go. A `submit` adapter receives the on-site form;
 * a `link` adapter replaces the form with a button to an external RSVP page.
 */
export type RsvpAdapter =
  | {
      kind: 'submit'
      id: string
      ready: boolean
      /** The reply is not sent yet: the guest's mail app opens and they press Send */
      opensMailApp?: boolean
      send: (submission: RsvpSubmission) => Promise<void>
    }
  | { kind: 'link'; id: string; ready: boolean; url: string }
