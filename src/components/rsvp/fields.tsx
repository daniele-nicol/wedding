import type { LucideIcon } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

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
