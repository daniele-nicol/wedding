import { motion } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { easeOut } from '../ui/Reveal.tsx'

interface FormSectionProps {
  number: number
  title: string
  description?: string
  children: ReactNode
}

/** A numbered block of the RSVP form. */
export function FormSection({ number, title, description, children }: FormSectionProps) {
  const id = useId()

  return (
    <motion.section
      aria-labelledby={id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
    >
      <header className="flex items-baseline gap-4 border-b border-surface/15 pb-4">
        <span className="font-title text-xl text-secondary lining-nums">{String(number).padStart(2, '0')}</span>
        <h3 id={id} className="font-title text-3xl md:text-4xl">
          {title}
        </h3>
      </header>
      {description && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-surface/75">{description}</p>}
      <div className="mt-8 space-y-8">{children}</div>
    </motion.section>
  )
}
