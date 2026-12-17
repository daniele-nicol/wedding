import { Baby, BedDouble, Bus, Camera, Car, Martini, PencilLine, Plus, Route, Shirt, SquareParking, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { useT } from '../../i18n.tsx'
import { formatLongDate } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { easeOut } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'

type FaqId = 'travel' | 'route' | 'parking' | 'shuttle' | 'change' | 'bar' | 'stay' | 'dress' | 'kids' | 'photos'

const icons: Record<FaqId, LucideIcon> = {
  travel: Car,
  route: Route,
  parking: SquareParking,
  shuttle: Bus,
  change: PencilLine,
  bar: Martini,
  stay: BedDouble,
  dress: Shirt,
  kids: Baby,
  photos: Camera,
}

// TODO: replace the lorem ipsum answers
const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.'

const text: Record<'it' | 'en', { eyebrow: string; title: string; items: { id: FaqId; question: string; answer: string }[] }> = {
  it: {
    eyebrow: 'Info utili',
    title: 'Buono a sapersi',
    items: [
      { id: 'travel', question: 'Come arrivo?', answer: lorem },
      { id: 'route', question: 'Come vado dalla chiesa a Villa Mattioli?', answer: lorem },
      {
        id: 'parking',
        question: 'Dove parcheggio?',
        answer: 'Trovi i parcheggi di ogni luogo nella sezione “Il giorno”, con posti disponibili e indicazioni stradali.',
      },
      {
        id: 'shuttle',
        question: 'C’è un servizio navetta?',
        answer: 'Sì: a Villa Mattioli il parcheggio è all’interno della villa, con servizio navetta.',
      },
      {
        id: 'change',
        question: 'Posso modificare la mia risposta?',
        answer: `Sì: invia di nuovo il modulo entro il ${formatLongDate(wedding.rsvp.deadline, 'it')}, terremo valida l’ultima risposta.`,
      },
      { id: 'bar', question: 'Cosa si beve?', answer: 'Open bar libero per tutto l’evento. Liberi di ordinare tutto.' },
      { id: 'stay', question: 'Dove posso dormire?', answer: lorem },
      { id: 'dress', question: 'C’è un dress code?', answer: lorem },
      { id: 'kids', question: 'I bambini sono i benvenuti?', answer: lorem },
      { id: 'photos', question: 'Posso fare foto durante la cerimonia?', answer: lorem },
    ],
  },
  en: {
    eyebrow: 'Good to know',
    title: 'Info',
    items: [
      { id: 'travel', question: 'How do I get there?', answer: lorem },
      { id: 'route', question: 'How do I get from the church to Villa Mattioli?', answer: lorem },
      {
        id: 'parking',
        question: 'Where can I park?',
        answer: 'You’ll find the car parks for each venue in “The day”, with spaces and directions.',
      },
      {
        id: 'shuttle',
        question: 'Is there a shuttle?',
        answer: 'Yes: at Villa Mattioli the car park is inside the villa grounds, with a shuttle service.',
      },
      {
        id: 'change',
        question: 'Can I change my reply?',
        answer: `Yes: send the form again by ${formatLongDate(wedding.rsvp.deadline, 'en')}, we will keep your latest reply.`,
      },
      { id: 'bar', question: 'What about drinks?', answer: 'Open bar for the whole event. Feel free to order anything you like.' },
      { id: 'stay', question: 'Where can I stay?', answer: lorem },
      { id: 'dress', question: 'Is there a dress code?', answer: lorem },
      { id: 'kids', question: 'Are children welcome?', answer: lorem },
      { id: 'photos', question: 'Can I take photos during the ceremony?', answer: lorem },
    ],
  },
}

function Item({ id, question, answer }: { id: FaqId; question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const Icon = icons[id]

  return (
    <div className="border-b border-ink/15">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-16 w-full items-center gap-4 py-5 text-left font-title text-2xl md:gap-6 md:text-3xl"
        >
          <Icon aria-hidden="true" className="size-6 shrink-0 text-primary-strong" strokeWidth={1.25} />
          <span className="flex-1">{question}</span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/20 text-primary-strong"
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pl-10 leading-relaxed text-ink/80 md:pl-12">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const t = useT(text)

  return (
    <Section id="faq" eyebrow={t.eyebrow} title={t.title} tone="alt">
      <div className="border-t border-ink/15">
        {t.items.map((item) => (
          <Item key={item.id} {...item} />
        ))}
      </div>
    </Section>
  )
}
