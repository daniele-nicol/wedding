import { Check, CircleAlert, Fish, Leaf, NotebookPen, Sprout, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useT, type Localized } from '../../i18n.tsx'
import { allergens, diets, type Allergen, type Diet, type Guest } from '../../lib/rsvp/index.ts'
import { easeOut } from '../ui/Reveal.tsx'
import { Chip, ChipGroup, Field, TextInput } from './fields.tsx'
import { dietaryProblem } from './guest.ts'

const dietIcons: Record<Diet, LucideIcon> = { vegetarian: Leaf, vegan: Sprout, pescatarian: Fish }

const text: Localized<{
  question: string
  none: string
  some: string
  diet: string
  diets: Record<Diet, string>
  allergens: string
  allergenNames: Record<Allergen, string>
  notes: string
  notesHint: string
  missing: string
  details: string
}> = {
  it: {
    question: 'Intolleranze, allergie o preferenze alimentari?',
    none: 'Nessuna',
    some: 'Sì, le indico',
    diet: 'Preferenze alimentari',
    diets: { vegetarian: 'Vegetariana', vegan: 'Vegana', pescatarian: 'Pescetariana' },
    allergens: 'Allergie e intolleranze',
    allergenNames: {
      gluten: 'Glutine / celiachia',
      lactose: 'Lattosio',
      eggs: 'Uova',
      nuts: 'Frutta a guscio',
      peanuts: 'Arachidi',
      fish: 'Pesce',
      shellfish: 'Crostacei e molluschi',
      soy: 'Soia',
      sesame: 'Sesamo',
    },
    notes: 'Altro da segnalare',
    notesHint: 'Altre allergie, gravità (anche tracce?), esigenze particolari.',
    missing: 'Indica se ci sono intolleranze, allergie o preferenze alimentari.',
    details: 'Seleziona almeno una voce o scrivi nelle note.',
  },
  en: {
    question: 'Any intolerances, allergies or dietary preferences?',
    none: 'None',
    some: 'Yes, let me specify',
    diet: 'Dietary preferences',
    diets: { vegetarian: 'Vegetarian', vegan: 'Vegan', pescatarian: 'Pescatarian' },
    allergens: 'Allergies and intolerances',
    allergenNames: {
      gluten: 'Gluten / coeliac',
      lactose: 'Lactose',
      eggs: 'Eggs',
      nuts: 'Tree nuts',
      peanuts: 'Peanuts',
      fish: 'Fish',
      shellfish: 'Shellfish',
      soy: 'Soy',
      sesame: 'Sesame',
    },
    notes: 'Anything else',
    notesHint: 'Other allergies, severity (even traces?), special needs.',
    missing: 'Tell us about any intolerances, allergies or dietary preferences.',
    details: 'Select at least one option or write in the notes.',
  },
}

interface DietaryFieldsProps {
  id: string
  label: string
  guest: Guest
  onChange: (guest: Guest) => void
  showErrors: boolean
}

/** The food question for one guest. */
export function DietaryFields({ id, label, guest, onChange, showErrors }: DietaryFieldsProps) {
  const t = useT(text)
  const problem = showErrors ? dietaryProblem(guest) : null
  const errorId = `${id}-error`
  const update = (patch: Partial<Guest>) => onChange({ ...guest, ...patch })
  const toggleAllergen = (allergen: Allergen) =>
    update({
      allergens: guest.allergens.includes(allergen) ? guest.allergens.filter((a) => a !== allergen) : [...guest.allergens, allergen],
    })

  return (
    <fieldset
      id={id}
      aria-describedby={problem ? errorId : undefined}
      className={`scroll-mt-28 rounded-3xl border p-5 md:p-6 motion-safe:transition-colors ${problem ? 'border-secondary' : 'border-surface/15'}`}
    >
      <legend className="px-2 font-title text-2xl">{label}</legend>
      <div className="space-y-8">
        <ChipGroup legend={t.question}>
          <Chip
            type="radio"
            name={`${id}-dietary`}
            required
            checked={guest.dietary === 'none'}
            onChange={() => update({ dietary: 'none' })}
            icon={Check}
          >
            {t.none}
          </Chip>
          <Chip
            type="radio"
            name={`${id}-dietary`}
            checked={guest.dietary === 'some'}
            onChange={() => update({ dietary: 'some' })}
            icon={NotebookPen}
          >
            {t.some}
          </Chip>
        </ChipGroup>

        <AnimatePresence initial={false}>
          {guest.dietary === 'some' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="-mx-2 space-y-8 overflow-hidden px-2 pb-1"
            >
              <ChipGroup legend={t.diet}>
                {diets.map((diet) => (
                  <Chip
                    key={diet}
                    type="checkbox"
                    name={`${id}-diet`}
                    checked={guest.diet === diet}
                    onChange={() => update({ diet: guest.diet === diet ? null : diet })}
                    icon={dietIcons[diet]}
                  >
                    {t.diets[diet]}
                  </Chip>
                ))}
              </ChipGroup>
              <ChipGroup legend={t.allergens}>
                {allergens.map((allergen) => (
                  <Chip
                    key={allergen}
                    type="checkbox"
                    name={`${id}-allergens`}
                    checked={guest.allergens.includes(allergen)}
                    onChange={() => toggleAllergen(allergen)}
                  >
                    {t.allergenNames[allergen]}
                  </Chip>
                ))}
              </ChipGroup>
              <Field label={t.notes} hint={t.notesHint}>
                <TextInput value={guest.notes} onChange={(e) => update({ notes: e.target.value })} />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        {problem && (
          <p id={errorId} role="alert" className="flex items-start gap-2 text-sm text-secondary">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            {problem === 'missing' ? t.missing : t.details}
          </p>
        )}
      </div>
    </fieldset>
  )
}
