import { Minus, Plus, type LucideIcon } from 'lucide-react'
import { useId } from 'react'

interface StepperProps {
  label: string
  hint?: string
  icon: LucideIcon
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  decreaseLabel: string
  increaseLabel: string
}

const round =
  'grid size-11 place-items-center rounded-full border border-surface/30 motion-safe:transition-colors hover:border-surface hover:bg-surface hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-surface'

/** Number input with − and + buttons. */
export function Stepper({ label, hint, icon: Icon, value, min, max, onChange, decreaseLabel, increaseLabel }: StepperProps) {
  const id = useId()

  return (
    <div role="group" aria-labelledby={id} className="rounded-2xl border border-surface/15 p-5">
      <p id={id} className="flex items-center gap-2 text-xs tracking-[0.25em] text-surface/70 uppercase">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        {label}
      </p>
      <div className="mt-4 flex items-center gap-5">
        <button type="button" aria-label={decreaseLabel} disabled={value <= min} onClick={() => onChange(value - 1)} className={round}>
          <Minus aria-hidden="true" className="size-4" />
        </button>
        <output aria-live="polite" className="min-w-8 text-center font-title text-4xl leading-none lining-nums tabular-nums">
          {value}
        </output>
        <button type="button" aria-label={increaseLabel} disabled={value >= max} onClick={() => onChange(value + 1)} className={round}>
          <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>
      {hint && <p className="mt-3 text-sm text-surface/60">{hint}</p>}
    </div>
  )
}
