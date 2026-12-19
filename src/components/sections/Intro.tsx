import { ArrowDownRight, Church, Heart, MailCheck, Wine, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { useLanguage, useT } from '../../i18n.tsx'
import { formatLongDate } from '../../lib/format.ts'
import { wedding, type VenueId } from '../../wedding.ts'
import { easeOut, Reveal } from '../ui/Reveal.tsx'

const text = {
  it: {
    // TODO: write your own welcome line
    welcome: 'Saremmo felici di avervi con noi in questo giorno speciale.',
    label: 'In breve',
    ceremony: 'Cerimonia',
    reception: 'Ricevimento',
    rsvp: 'Conferma entro il',
    rsvpCta: 'Rispondi',
    details: 'Dettagli',
  },
  en: {
    welcome: 'We would love to have you with us on this special day.',
    label: 'At a glance',
    ceremony: 'Ceremony',
    reception: 'Reception',
    rsvp: 'Please reply by',
    rsvpCta: 'Reply',
    details: 'Details',
  },
}

interface Highlight {
  icon: LucideIcon
  label: string
  value: string
  detail: string
  href: string
  cta: string
}

/** Bridge between the hero photo and the first section: a welcome line and the key facts at a glance. */
export function Intro() {
  const { lang } = useLanguage()
  const t = useT(text)
  const time = (venue: VenueId) => wedding.schedule.find((e) => e.venue === venue)?.time ?? 'TODO'

  const highlights: Highlight[] = [
    { icon: Church, label: t.ceremony, value: time('ceremony'), detail: wedding.venues.ceremony.name, href: '#day', cta: t.details },
    { icon: Wine, label: t.reception, value: time('reception'), detail: wedding.venues.reception.name, href: '#day', cta: t.details },
    { icon: MailCheck, label: t.rsvp, value: formatLongDate(wedding.rsvp.deadline, lang), detail: '', href: '#rsvp', cta: t.rsvpCta },
  ]

  return (
    <section aria-label={t.label} className="bg-surface px-6 pt-10 text-ink md:px-10 md:pt-14">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div aria-hidden="true" className="flex items-center justify-center gap-4 text-primary">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: easeOut }}
              className="h-px w-16 origin-right bg-current md:w-24"
            />
            <Heart className="size-4 fill-current" strokeWidth={1.5} />
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: easeOut }}
              className="h-px w-16 origin-left bg-current md:w-24"
            />
          </div>
          <p className="mt-6 font-title text-3xl leading-tight text-balance italic md:text-5xl">{t.welcome}</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-6">
          {highlights.map(({ icon: Icon, label, value, detail, href, cta }, index) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: easeOut }}
            >
              <a
                href={href}
                className="group flex h-full items-center gap-5 rounded-3xl border border-ink/10 bg-surface-alt/60 p-5 motion-safe:transition-colors hover:border-primary/40 hover:bg-surface-alt md:p-6 lg:flex-col lg:items-start lg:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-strong text-surface motion-safe:transition-transform group-hover:scale-110">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs tracking-[0.25em] text-primary-strong uppercase">{label}</span>
                  <span className="mt-1 block font-title text-3xl leading-tight md:text-4xl">{value}</span>
                  {detail && <span className="mt-1 block truncate text-sm text-ink/70">{detail}</span>}
                </span>
                <span className="hidden items-center gap-1 text-xs font-medium tracking-[0.18em] text-primary-strong uppercase lg:mt-auto lg:flex">
                  {cta}
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </span>
                <ArrowDownRight aria-hidden="true" className="size-5 shrink-0 text-primary-strong lg:hidden" strokeWidth={1.5} />
              </a>
            </motion.li>
          ))}
        </ul>
        <div aria-hidden="true" className="mt-16 h-px bg-ink/10 md:mt-20" />
      </div>
    </section>
  )
}
