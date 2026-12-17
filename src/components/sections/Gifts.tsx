import { Check, Copy, Gift } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useT } from '../../i18n.tsx'
import { formatIban, isSet } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { buttonBase } from '../ui/LinkButton.tsx'
import { Section } from '../ui/Section.tsx'

const text = {
  it: {
    eyebrow: 'Regali',
    title: 'Un aiuto per il nostro futuro',
    lead: 'La vostra presenza è il regalo più bello. Se desiderate contribuire al nostro futuro insieme, potete farlo con un bonifico.',
    holder: 'Intestatario',
    iban: 'IBAN',
    reason: 'Causale',
    reasonValue: `Regalo di nozze ${wedding.partners.join(' e ')}`,
    copy: 'Copia IBAN',
    copied: 'Copiato',
    missing: 'TODO: imposta VITE_IBAN (vedi docs/setup.md)',
  },
  en: {
    eyebrow: 'Gifts',
    title: 'A gift for our future',
    lead: 'Your presence is the most beautiful gift. If you would like to contribute to our future together, you can do so by bank transfer.',
    holder: 'Account holder',
    iban: 'IBAN',
    reason: 'Reference',
    reasonValue: `Wedding gift ${wedding.partners.join(' & ')}`,
    copy: 'Copy IBAN',
    copied: 'Copied',
    missing: 'TODO: set VITE_IBAN (see docs/setup.md)',
  },
}

const iban = import.meta.env.VITE_IBAN?.trim() ?? ''
const holder = import.meta.env.VITE_IBAN_HOLDER?.trim() || 'TODO'

export function Gifts() {
  const t = useT(text)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(iban.replace(/\s+/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Section id="gifts" eyebrow={t.eyebrow} title={t.title}>
      <p className="font-title text-3xl leading-snug font-light md:text-4xl">{t.lead}</p>

      <div className="relative mt-12 overflow-hidden rounded-3xl border border-ink/10 bg-surface-alt p-6 md:p-10">
        <Gift aria-hidden="true" className="absolute -top-6 -right-6 size-40 text-primary/10" strokeWidth={0.75} />
        <dl className="grid gap-6 md:grid-cols-[10rem_1fr] md:gap-x-8">
          <dt className="text-xs tracking-[0.3em] text-primary-strong uppercase">{t.holder}</dt>
          <dd className="-mt-4 text-lg md:mt-0">{holder}</dd>
          <dt className="text-xs tracking-[0.3em] text-primary-strong uppercase">{t.iban}</dt>
          <dd className="-mt-4 font-mono text-lg tracking-wider break-all md:mt-0 md:text-2xl">
            {isSet(iban) ? formatIban(iban) : t.missing}
          </dd>
          <dt className="text-xs tracking-[0.3em] text-primary-strong uppercase">{t.reason}</dt>
          <dd className="-mt-4 text-lg md:mt-0">{t.reasonValue}</dd>
        </dl>
        {isSet(iban) && (
          <button type="button" onClick={copy} className={`${buttonBase} relative mt-8 bg-primary-strong text-surface hover:bg-ink`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'copied' : 'copy'}
                aria-live="polite"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Copy aria-hidden="true" className="size-4" strokeWidth={1.75} />
                )}
                {copied ? t.copied : t.copy}
              </motion.span>
            </AnimatePresence>
          </button>
        )}
      </div>
    </Section>
  )
}
