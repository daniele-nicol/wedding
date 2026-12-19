import { Baby, User } from 'lucide-react'
import { useT, type Localized } from '../../i18n.tsx'
import type { ChildAge, Guest } from '../../lib/rsvp/index.ts'
import { Field, TextInput } from './fields.tsx'

const text: Localized<{ name: string; ages: Record<ChildAge, string> }> = {
  it: { name: 'Nome e cognome', ages: { '0-2': 'Sotto i 3 anni', '3-9': 'Tra 3 e 9 anni' } },
  en: { name: 'Full name', ages: { '0-2': 'Under 3', '3-9': 'Aged 3 to 9' } },
}

interface GuestCardProps {
  label: string
  guest: Guest
  onChange: (guest: Guest) => void
}

/** Name of one guest besides the person replying; children show their age group. */
export function GuestCard({ label, guest, onChange }: GuestCardProps) {
  const t = useT(text)
  const Icon = guest.kind === 'child' ? Baby : User

  return (
    <fieldset className="rounded-3xl border border-surface/15 p-5 md:p-6">
      <legend className="flex items-center gap-2 px-2 font-title text-2xl">
        <Icon aria-hidden="true" className="size-5 text-secondary" strokeWidth={1.5} />
        {label}
      </legend>
      {guest.kind === 'child' && guest.age && (
        <p className="mb-4 inline-flex rounded-full bg-surface/10 px-3 py-1 text-xs tracking-[0.15em] text-surface/80 uppercase">
          {t.ages[guest.age]}
        </p>
      )}
      <Field label={t.name}>
        <TextInput required value={guest.name} onChange={(e) => onChange({ ...guest, name: e.target.value })} autoComplete="off" />
      </Field>
    </fieldset>
  )
}
