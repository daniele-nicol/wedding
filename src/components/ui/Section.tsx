import { CalendarHeart, Gift, Heart, MailOpen, MessageCircleQuestion, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { sectionNumber, type SectionId } from '../../sectionOrder.ts'
import { Reveal } from './Reveal.tsx'

export type Tone = 'surface' | 'alt' | 'dark'

interface SectionProps {
  id: SectionId
  eyebrow: string
  title: string
  intro?: ReactNode
  tone?: Tone
  children: ReactNode
}

const tones: Record<Tone, { section: string; eyebrow: string; intro: string }> = {
  surface: { section: 'bg-surface text-ink', eyebrow: 'text-primary-strong', intro: 'text-ink/75' },
  alt: { section: 'bg-surface-alt text-ink', eyebrow: 'text-primary-strong', intro: 'text-ink/75' },
  dark: { section: 'bg-ink text-surface', eyebrow: 'text-secondary', intro: 'text-surface/75' },
}

const icons: Partial<Record<SectionId, LucideIcon>> = {
  story: Heart,
  day: CalendarHeart,
  rsvp: MailOpen,
  gifts: Gift,
  faq: MessageCircleQuestion,
}

/** Editorial layout: numbered sticky heading on the left, content on the right (stacked on phones). */
export function Section({ id, eyebrow, title, intro, tone = 'surface', children }: SectionProps) {
  const style = tones[tone]
  const titleId = `${id}-title`
  const Icon = icons[id]

  return (
    <section id={id} aria-labelledby={titleId} className={`${style.section} scroll-mt-16 px-6 py-24 md:px-10 md:py-32`}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className={`flex items-center gap-4 text-xs font-medium tracking-[0.3em] uppercase ${style.eyebrow}`}>
              <span>{sectionNumber(id)}</span>
              <span aria-hidden="true" className="h-px w-10 bg-current" />
              <span>{eyebrow}</span>
              {Icon && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.3 }}
                  className="ml-auto grid size-10 place-items-center rounded-full border border-current/25 lg:ml-2"
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </motion.span>
              )}
            </p>
            <h2 id={titleId} className="mt-6 font-title text-5xl leading-[0.95] font-light md:text-6xl">
              {title}
            </h2>
            {intro && <div className={`mt-6 max-w-sm leading-relaxed ${style.intro}`}>{intro}</div>}
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8">{children}</Reveal>
      </div>
    </section>
  )
}
