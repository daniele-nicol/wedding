import { Baby, User } from 'lucide-react'
import { useT, type Localized } from '../../i18n.tsx'
import { childAges, type ChildAge, type Guest } from '../../lib/rsvp/index.ts'
import { Chip, ChipGroup, Field, TextInput } from './fields.tsx'

const text: Localized<{ name: string; age: string; ages: Record<ChildAge, string> }> = {
  it: {
    name: 'Nome e cognome',
    age: 'Età',
    ages: { '0-3': '0–3 anni · seggiolone', '4-12': '4–12 anni', '13+': '13 anni e più' },
  },
  en: {
    name: 'Full name',
    age: 'Age',
    ages: { '0-3': '0–3 years · high chair', '4-12': '4–12 years', '13+': '13 and over' },
  },
}

interface GuestCardProps {
  id: string
  label: string
  guest: Guest
  onChange: (guest: Guest) => void
}

/** Name (and age for children) of one guest besides the person replying. */
export function GuestCard({ id, label, guest, onChange }: GuestCardProps) {
  const t = useT(text)
  const Icon = guest.kind === 'child' ? Baby : User

  return (
    <fieldset className="rounded-3xl border border-surface/15 p-5 md:p-6">
      <legend className="flex items-center gap-2 px-2 font-title text-2xl">
        <Icon aria-hidden="true" className="size-5 text-secondary" strokeWidth={1.5} />
        {label}
      </legend>
      <div className="space-y-6">
        <Field label={t.name}>
          <TextInput required value={guest.name} onChange={(e) => onChange({ ...guest, name: e.target.value })} autoComplete="off" />
        </Field>
        {guest.kind === 'child' && (
          <ChipGroup legend={t.age}>
            {childAges.map((age, index) => (
              <Chip
                key={age}
                type="radio"
                name={`${id}-age`}
                required={index === 0}
                checked={guest.age === age}
                onChange={() => onChange({ ...guest, age })}
              >
                {t.ages[age]}
              </Chip>
            ))}
          </ChipGroup>
        )}
      </div>
    </fieldset>
  )
}
