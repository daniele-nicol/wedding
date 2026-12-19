import { Baby, Check, Heart, LoaderCircle, Mail, MailCheck, Send, Smile, Users, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useLanguage, useT } from '../../i18n.tsx'
import type { Guest, RsvpAdapter, RsvpSubmission } from '../../lib/rsvp/index.ts'
import { wedding } from '../../wedding.ts'
import { buttonBase } from '../ui/LinkButton.tsx'
import { easeOut } from '../ui/Reveal.tsx'
import { DietaryFields } from './DietaryFields.tsx'
import { Chip, ChipGroup, CountSelect, Field, TextArea, TextInput } from './fields.tsx'
import { FormSection } from './FormSection.tsx'
import { GuestCard } from './GuestCard.tsx'
import { dietaryProblem, newGuest, resize } from './guest.ts'

const text = {
  it: {
    sections: {
      you: 'I tuoi dati',
      attendance: 'Partecipazione',
      guests: 'Chi viene con te',
      food: 'Intolleranze e allergie',
      message: 'Un messaggio',
    },
    guestsHint: 'Scrivi il nome di ogni persona che viene con te.',
    foodHint: 'Per ogni ospite indicaci intolleranze, allergie o preferenze alimentari: è importante per preparare il menù in sicurezza.',
    name: 'Nome e cognome',
    email: 'Email',
    emailHint: 'Solo per contattarti in caso di novità.',
    attending: 'Ci sarai?',
    yes: 'Sì, ci sarò',
    no: 'Purtroppo no',
    adults: 'Adulti',
    adultsHint: 'Te compreso, dai 10 anni in su.',
    babies: 'Bambini sotto i 3 anni',
    babiesHint: 'Per seggioloni e pappe.',
    kids: 'Bambini 3–9 anni',
    kidsHint: 'Per il menù bimbi e l’animazione.',
    you: 'Tu',
    adult: 'Adulto',
    child: 'Bambino',
    message: 'Un messaggio per noi',
    submit: 'Invia risposta',
    sending: 'Invio…',
    thanksYes: 'Grazie! Non vediamo l’ora di festeggiare con te.',
    thanksNo: 'Grazie per avercelo detto, ci mancherai.',
    mailApp: 'Si è aperta la tua app di posta con la risposta già scritta: premi Invia per completare.',
    reopen: 'Apri di nuovo l’email',
    again: 'Invia un’altra risposta',
    error: 'Invio non riuscito. Controlla la connessione e riprova.',
    notReady: 'Il modulo sarà attivo a breve.',
  },
  en: {
    sections: {
      you: 'Your details',
      attendance: 'Attendance',
      guests: 'Who is coming with you',
      food: 'Intolerances and allergies',
      message: 'A message',
    },
    guestsHint: 'Write the name of each person coming with you.',
    foodHint: 'For each guest, tell us about any intolerances, allergies or dietary preferences: it matters for preparing the menu safely.',
    name: 'Full name',
    email: 'Email',
    emailHint: 'Only to reach you if plans change.',
    attending: 'Will you be there?',
    yes: 'Yes, I’ll be there',
    no: 'Sadly, no',
    adults: 'Adults',
    adultsHint: 'Including you, aged 10 and over.',
    babies: 'Children under 3',
    babiesHint: 'For high chairs and baby food.',
    kids: 'Children aged 3–9',
    kidsHint: 'For the kids’ menu and entertainment.',
    you: 'You',
    adult: 'Adult',
    child: 'Child',
    message: 'A message for us',
    submit: 'Send reply',
    sending: 'Sending…',
    thanksYes: 'Thank you! We can’t wait to celebrate with you.',
    thanksNo: 'Thank you for letting us know, we’ll miss you.',
    mailApp: 'Your mail app has opened with your reply already written: press Send to finish.',
    reopen: 'Open the email again',
    again: 'Send another reply',
    error: 'Sending failed. Check your connection and try again.',
    notReady: 'The form will be available soon.',
  },
}

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Attending = 'yes' | 'no' | ''

export function RsvpForm({ adapter }: { adapter: Extract<RsvpAdapter, { kind: 'submit' }> }) {
  const { lang } = useLanguage()
  const t = useT(text)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [attending, setAttending] = useState<Attending>('')
  const [adults, setAdults] = useState<Guest[]>([newGuest('adult')])
  const [babies, setBabies] = useState<Guest[]>([])
  const [kids, setKids] = useState<Guest[]>([])
  const children = [...babies, ...kids]
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [lastSubmission, setLastSubmission] = useState<RsvpSubmission | null>(null)
  const [showErrors, setShowErrors] = useState(false)

  const coming = attending === 'yes'
  // The person replying is always adult 1
  const everyone = [...adults.map((g, i) => (i === 0 ? { ...g, name } : g)), ...children]
  const label = (guest: Guest, index: number) => {
    if (guest.kind === 'adult' && index === 0) return name ? `${name} · ${t.you}` : t.you
    const n = guest.kind === 'adult' ? index + 1 : index - adults.length + 1
    return guest.name || `${guest.kind === 'adult' ? t.adult : t.child} ${n}`
  }
  const update = (index: number, guest: Guest) => {
    if (index < adults.length)
      setAdults((list) => list.map((g, i) => (i === index ? { ...guest, name: i === 0 ? g.name : guest.name } : g)))
    else if (index < adults.length + babies.length) setBabies((list) => list.map((g, i) => (i === index - adults.length ? guest : g)))
    else setKids((list) => list.map((g, i) => (i === index - adults.length - babies.length ? guest : g)))
  }

  const reset = () => {
    setName('')
    setEmail('')
    setAttending('')
    setAdults([newGuest('adult')])
    setBabies([])
    setKids([])
    setMessage('')
    setShowErrors(false)
    setStatus('idle')
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!adapter.ready || status === 'sending') return

    // The food answer is required for every guest: jump to the first one still missing
    const firstProblem = coming ? everyone.findIndex((g) => dietaryProblem(g) !== null) : -1
    if (firstProblem !== -1) {
      setShowErrors(true)
      document.getElementById(`food-${firstProblem}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    setStatus('sending')
    try {
      const submission: RsvpSubmission = {
        submittedAt: new Date().toISOString(),
        lang,
        name,
        email,
        attending: coming,
        adults: adults.length,
        children: children.length,
        childrenUnder3: babies.length,
        children3to9: kids.length,
        guests: coming ? everyone : [],
        message,
        honeypot,
      }
      await adapter.send(submission)
      setLastSubmission(submission)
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
        <p className="font-title text-4xl leading-tight md:text-5xl">{coming ? t.thanksYes : t.thanksNo}</p>
        {adapter.opensMailApp && (
          <p className="mt-6 flex max-w-xl items-start gap-3 leading-relaxed text-surface/80">
            <MailCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-secondary" strokeWidth={1.5} />
            {t.mailApp}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          {adapter.opensMailApp && lastSubmission && (
            <button
              type="button"
              onClick={() => void adapter.send(lastSubmission)}
              className={`${buttonBase} bg-surface text-ink hover:bg-secondary`}
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
              {t.reopen}
            </button>
          )}
          <button type="button" onClick={reset} className={`${buttonBase} border border-surface/40 hover:bg-surface hover:text-ink`}>
            {t.again}
          </button>
        </div>
      </motion.div>
    )
  }

  // Sections are numbered in the order they are shown
  const sections: { key: string; title: string; description?: string; content: ReactNode }[] = [
    {
      key: 'you',
      title: t.sections.you,
      content: (
        <div className="grid gap-8 md:grid-cols-2">
          <Field label={t.name}>
            <TextInput required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </Field>
          <Field label={t.email} hint={t.emailHint}>
            <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </Field>
        </div>
      ),
    },
    {
      key: 'attendance',
      title: t.sections.attendance,
      content: (
        <>
          <ChipGroup legend={t.attending}>
            <Chip type="radio" name="attending" required checked={attending === 'yes'} onChange={() => setAttending('yes')} icon={Check}>
              {t.yes}
            </Chip>
            <Chip type="radio" name="attending" checked={attending === 'no'} onChange={() => setAttending('no')} icon={X}>
              {t.no}
            </Chip>
          </ChipGroup>
          <AnimatePresence initial={false}>
            {coming && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: easeOut }}
                className="-mx-2 grid gap-4 overflow-hidden px-2 pb-1 md:grid-cols-3"
              >
                <CountSelect
                  label={t.adults}
                  hint={t.adultsHint}
                  icon={Users}
                  value={adults.length}
                  min={1}
                  max={wedding.rsvp.maxAdults}
                  onChange={(n) => setAdults((list) => resize(list, n, 'adult'))}
                />
                <CountSelect
                  label={t.babies}
                  hint={t.babiesHint}
                  icon={Baby}
                  value={babies.length}
                  min={0}
                  max={wedding.rsvp.maxChildren}
                  onChange={(n) => setBabies((list) => resize(list, n, 'child', '0-2'))}
                />
                <CountSelect
                  label={t.kids}
                  hint={t.kidsHint}
                  icon={Smile}
                  value={kids.length}
                  min={0}
                  max={wedding.rsvp.maxChildren}
                  onChange={(n) => setKids((list) => resize(list, n, 'child', '3-9'))}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ),
    },
  ]

  if (coming && everyone.length > 1) {
    sections.push({
      key: 'guests',
      title: t.sections.guests,
      description: t.guestsHint,
      content: (
        <div className="grid gap-4 md:grid-cols-2">
          {everyone.map((guest, index) =>
            index === 0 ? null : (
              <GuestCard key={`${guest.kind}-${index}`} label={label(guest, index)} guest={guest} onChange={(g) => update(index, g)} />
            ),
          )}
        </div>
      ),
    })
  }

  if (coming) {
    sections.push({
      key: 'food',
      title: t.sections.food,
      description: t.foodHint,
      content: (
        <div className="space-y-4">
          {everyone.map((guest, index) => (
            <DietaryFields
              key={`${guest.kind}-${index}`}
              id={`food-${index}`}
              label={label(guest, index)}
              guest={guest}
              onChange={(g) => update(index, g)}
              showErrors={showErrors}
            />
          ))}
        </div>
      ),
    })
  }

  sections.push({
    key: 'message',
    title: t.sections.message,
    content: (
      <Field label={t.message}>
        <TextArea value={message} onChange={(e) => setMessage(e.target.value)} />
      </Field>
    ),
  })

  return (
    <form onSubmit={submit} className="space-y-16">
      {sections.map((section, index) => (
        <FormSection key={section.key} number={index + 1} title={section.title} description={section.description}>
          {section.content}
        </FormSection>
      ))}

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
          disabled={!adapter.ready || status === 'sending'}
          className={`${buttonBase} min-h-12 bg-surface px-10 text-ink hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {status === 'sending' ? (
            <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" strokeWidth={1.75} />
          )}
          {status === 'sending' ? t.sending : t.submit}
        </button>
        {!adapter.ready && <p className="text-sm text-surface/70 italic">{t.notReady}</p>}
        {status === 'error' && (
          <p role="alert" className="text-sm text-secondary">
            {t.error}
          </p>
        )}
      </div>
    </form>
  )
}
