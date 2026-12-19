import { ChevronDown, type LucideIcon } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'

// Form controls for the dark RSVP section.

const control =
  'w-full rounded-none border-0 border-b border-surface/30 bg-transparent px-0 py-3 text-lg text-surface placeholder:text-surface/40 focus:border-secondary focus:outline-none'

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs tracking-[0.25em] text-surface/70 uppercase">{label}</span>
      {children}
      {hint && <span className="mt-2 block text-sm text-surface/60">{hint}</span>}
    </label>
  )
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={control} />
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={3} {...props} className={`${control} resize-y`} />
}

interface ChipProps {
  type: 'radio' | 'checkbox'
  name: string
  checked: boolean
  onChange: () => void
  children: ReactNode
  icon?: LucideIcon
  required?: boolean
}

/** Radio or checkbox styled as a pill. The native input stays for keyboard and screen readers. */
export function Chip({ type, name, checked, onChange, children, icon: Icon, required }: ChipProps) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} required={required} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-surface/30 px-5 text-sm motion-safe:transition-colors peer-checked:border-surface peer-checked:bg-surface peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary hover:border-surface">
        {Icon && <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />}
        {children}
      </span>
    </label>
  )
}

export function ChipGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-xs tracking-[0.25em] text-surface/70 uppercase">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

interface CountSelectProps {
  label: string
  hint?: string
  icon: LucideIcon
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

/** Dropdown to pick how many people (min to max). */
export function CountSelect({ label, hint, icon: Icon, value, min, max, onChange }: CountSelectProps) {
  const id = useId()
  return (
    <div className="rounded-2xl border border-surface/15 p-5">
      <label htmlFor={id} className="flex items-center gap-2 text-xs tracking-[0.25em] text-surface/70 uppercase">
        <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
        {label}
      </label>
      <div className="relative mt-3">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="min-h-12 w-full cursor-pointer appearance-none rounded-none border-0 border-b border-surface/30 bg-transparent py-2 pr-10 font-title text-4xl leading-none text-surface lining-nums tabular-nums focus:border-secondary focus:outline-none"
        >
          {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => (
            <option key={n} value={n} className="bg-ink font-body text-base text-surface">
              {n}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-1 size-5 -translate-y-1/2 text-surface/70"
          strokeWidth={1.5}
        />
      </div>
      {hint && <p className="mt-3 text-sm text-surface/60">{hint}</p>}
    </div>
  )
}
