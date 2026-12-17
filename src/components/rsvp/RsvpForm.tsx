import { Check, Heart, LoaderCircle, Send, UtensilsCrossed, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { useLanguage, useT } from '../../i18n.tsx'
import { isSet } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { buttonBase } from '../ui/LinkButton.tsx'
import { easeOut } from '../ui/Reveal.tsx'
import { Chip, ChipGroup, Field, TextArea, TextInput } from './fields.tsx'
import { GuestFields } from './GuestFields.tsx'
import { describeGuest, dietaryProblem, emptyGuest, type Guest } from './guest.ts'

const MAX_GUESTS = 6

const text = {
  it: {
    name: 'Nome e cognome',
    email: 'Email',
    emailHint: 'Solo per contattarti in caso di novità.',
    attending: 'Ci sarai?',
    yes: 'Sì, ci sarò',
    no: 'Purtroppo no',
    count: 'Quante persone, te compreso?',
    foodNote: 'Per ogni ospite indicaci intolleranze, allergie o preferenze alimentari: è importante per preparare il menù in sicurezza.',
    message: 'Un messaggio per noi',
    submit: 'Invia risposta',
    sending: 'Invio…',
    thanksYes: 'Grazie! Non vediamo l’ora di festeggiare con te.',
    thanksNo: 'Grazie per avercelo detto, ci mancherai.',
    again: 'Invia un’altra risposta',
    error: 'Invio non riuscito. Controlla la connessione e riprova.',
    notReady: 'Il modulo sarà attivo a breve.',
  },
  en: {
    name: 'Full name',
    email: 'Email',
    emailHint: 'Only to reach you if plans change.',
    attending: 'Will you be there?',
    yes: 'Yes, I’ll be there',
    no: 'Sadly, no',
    count: 'How many people, including you?',
    foodNote: 'For each guest, tell us about any intolerances, allergies or dietary preferences: it matters for preparing the menu safely.',
    message: 'A message for us',
    submit: 'Send reply',
    sending: 'Sending…',
    thanksYes: 'Thank you! We can’t wait to celebrate with you.',
    thanksNo: 'Thank you for letting us know, we’ll miss you.',
    again: 'Send another reply',
    error: 'Sending failed. Check your connection and try again.',
    notReady: 'The form will be available soon.',
  },
}

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Attending = 'yes' | 'no' | ''

export function RsvpForm() {
  const { lang } = useLanguage()
  const t = useT(text)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [attending, setAttending] = useState<Attending>('')
  const [guests, setGuests] = useState<Guest[]>([emptyGuest()])
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [showErrors, setShowErrors] = useState(false)

  const ready = isSet(wedding.rsvp.endpoint)

  const setCount = (count: number) => setGuests((current) => Array.from({ length: count }, (_, i) => current[i] ?? emptyGuest()))

  const updateGuest = (index: number, guest: Guest) => setGuests((current) => current.map((g, i) => (i === index ? guest : g)))

  const reset = () => {
    setName('')
    setEmail('')
    setAttending('')
    setGuests([emptyGuest()])
    setMessage('')
    setShowErrors(false)
    setStatus('idle')
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!ready || status === 'sending') return

    const coming = attending === 'yes'
    // Food answers are required for every guest: point to the first one still missing
    const firstProblem = coming ? guests.findIndex((g) => dietaryProblem(g) !== null) : -1
    if (firstProblem !== -1) {
      setShowErrors(true)
      document.getElementById(`guest-${firstProblem}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    setStatus('sending')
    const all = guests.map((g, i) => (i === 0 ? { ...g, name } : g))
    const body = new URLSearchParams({
      submittedAt: new Date().toISOString(),
      lang,
      name,
      email,
      attending,
      guestCount: coming ? String(all.length) : '0',
      guests: coming ? all.map(describeGuest).join('\n') : '',
      allergies: coming
        ? all
            .filter((g) => g.dietary === 'some')
            .map(describeGuest)
            .join('\n')
        : '',
      message,
      company: honeypot,
    })

    try {
      // Apps Script sends no CORS headers: the response is opaque, a resolved fetch means it was delivered.
      await fetch(wedding.rsvp.endpoint, { method: 'POST', mode: 'no-cors', body })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="rounded-3xl border border-surface/15 p-8 md:p-12"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.2 }}
          className="mb-6 grid size-14 place-items-center rounded-full bg-secondary text-ink"
        >
          <Heart aria-hidden="true" className="size-6 fill-current" strokeWidth={1.5} />
        </motion.span>
        <p className="font-title text-4xl leading-tight font-light md:text-5xl">{attending === 'yes' ? t.thanksYes : t.thanksNo}</p>
        <button type="button" onClick={reset} className={`${buttonBase} mt-8 border border-surface/40 hover:bg-surface hover:text-ink`}>
          {t.again}
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-10">
      <div className="grid gap-8 md:grid-cols-2">
        <Field label={t.name}>
          <TextInput required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </Field>
        <Field label={t.email} hint={t.emailHint}>
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </Field>
      </div>

      <ChipGroup legend={t.attending}>
        <Chip type="radio" name="attending" required checked={attending === 'yes'} onChange={() => setAttending('yes')} icon={Check}>
          {t.yes}
        </Chip>
        <Chip type="radio" name="attending" checked={attending === 'no'} onChange={() => setAttending('no')} icon={X}>
          {t.no}
        </Chip>
      </ChipGroup>

      <AnimatePresence initial={false}>
        {attending === 'yes' && (
          <motion.div
            key="guests"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="-mx-2 space-y-10 overflow-hidden px-2 pb-1"
          >
            <ChipGroup legend={t.count}>
              {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
                <Chip key={n} type="radio" name="count" checked={guests.length === n} onChange={() => setCount(n)}>
                  <span className="min-w-3 text-center tabular-nums">{n}</span>
                </Chip>
              ))}
            </ChipGroup>
            <p className="flex items-start gap-3 rounded-2xl bg-surface/5 p-4 text-sm leading-relaxed text-surface/85">
              <UtensilsCrossed aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-secondary" strokeWidth={1.5} />
              {t.foodNote}
            </p>
            <div className="space-y-6">
              <AnimatePresence initial={false}>
                {guests.map((guest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                  >
                    <GuestFields index={index} guest={guest} onChange={(g) => updateGuest(index, g)} showErrors={showErrors} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Field label={t.message}>
        <TextArea value={message} onChange={(e) => setMessage(e.target.value)} />
      </Field>

      {/* Spam trap: hidden from people, filled by bots */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={!ready || status === 'sending'}
          className={`${buttonBase} min-h-12 bg-surface px-10 text-ink hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {status === 'sending' ? (
            <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" strokeWidth={1.75} />
          )}
          {status === 'sending' ? t.sending : t.submit}
        </button>
        {!ready && <p className="text-sm text-surface/70 italic">{t.notReady}</p>}
        {status === 'error' && (
          <p role="alert" className="text-sm text-secondary">
            {t.error}
          </p>
        )}
      </div>
    </form>
  )
}
