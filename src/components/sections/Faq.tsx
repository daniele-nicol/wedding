import {
  ArrowUpRight,
  Baby,
  BedDouble,
  Camera,
  Car,
  CarFront,
  MapPin,
  Martini,
  PencilLine,
  Plus,
  Route,
  Shirt,
  SquareParking,
  type LucideIcon,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { useT } from '../../i18n.tsx'
import { directionsUrl, formatLongDate, isSet, mapLinkUrl, placeQuery } from '../../lib/format.ts'
import { drivingUrl } from '../../lib/geo.ts'
import { wedding, type HotelArea } from '../../wedding.ts'
import { easeOut } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'

type FaqId = 'travel' | 'route' | 'noCar' | 'parking' | 'change' | 'bar' | 'stay' | 'dress' | 'kids' | 'photos'

const icons: Record<FaqId, LucideIcon> = {
  travel: Car,
  route: Route,
  noCar: CarFront,
  parking: SquareParking,
  change: PencilLine,
  bar: Martini,
  stay: BedDouble,
  dress: Shirt,
  kids: Baby,
  photos: Camera,
}

type LinkId = 'toVilla' | 'churchToVilla' | 'rsvp' | 'cloud'
type SwatchId = 'green' | 'white' | 'gold'

interface FaqItem {
  id: FaqId
  question: string
  answer: string[]
  links?: { id: LinkId; label: string }[]
  swatches?: Record<SwatchId, string>
  /** Show the suggested hotels, grouped under these headings */
  hotels?: Record<HotelArea, string>
}

const { ceremony, reception } = wedding.venues
const { travel } = wedding
const villa = placeQuery(reception)
const linkHref: Record<LinkId, string | null> = {
  toVilla: villa ? directionsUrl(villa) : null,
  churchToVilla: ceremony.coords && reception.coords ? drivingUrl(ceremony.coords, reception.coords) : null,
  rsvp: '#rsvp',
  cloud: isSet(wedding.photosCloudUrl) ? wedding.photosCloudUrl : null,
}

/** Wedding colors, as theme tokens */
const swatchClass: Record<SwatchId, string> = {
  green: 'bg-primary',
  white: 'bg-surface ring-1 ring-ink/20',
  gold: 'bg-accent',
}

const text: Record<'it' | 'en', { eyebrow: string; title: string; items: FaqItem[] }> = {
  it: {
    eyebrow: 'Info utili',
    title: 'Buono a sapersi',
    items: [
      {
        id: 'travel',
        question: 'Come arrivo a Villa Mattioli?',
        answer: [
          `Villa Mattioli è a Lesmo, a circa ${travel.milanCentraleKm} km dalla stazione di Milano Centrale (${travel.milanCentraleMinutes} minuti circa). Da lì il modo più comodo per arrivare è in auto oppure in taxi o Uber.`,
          'Ci sono anche i mezzi pubblici, ma purtroppo non sono molto comodi.',
        ],
        links: [{ id: 'toVilla', label: 'Indicazioni per la villa' }],
      },
      {
        id: 'route',
        question: 'Come vado dalla chiesa a Villa Mattioli?',
        answer: [
          `La via più comoda è in auto: sono circa ${travel.churchToVillaKm} km, ${travel.churchToVillaMinutes} minuti circa. Ci sono diverse strade possibili, quindi vi consigliamo di affidarvi al navigatore.`,
        ],
        links: [{ id: 'churchToVilla', label: 'Percorso dalla chiesa alla villa' }],
      },
      {
        id: 'noCar',
        question: 'E se non ho un’auto?',
        answer: [
          'Dato che la chiesa e la villa sono piuttosto distanti, a chi non ha un mezzo proprio sconsigliamo di venire in chiesa: vi aspettiamo direttamente a Villa Mattioli per il ricevimento.',
        ],
      },
      {
        id: 'parking',
        question: 'Dove parcheggio?',
        answer: ['Trovi i parcheggi di ogni luogo nella sezione “Il giorno”, con posti disponibili e indicazioni stradali.'],
      },
      {
        id: 'change',
        question: 'Posso modificare la mia risposta?',
        answer: [`Sì: invia di nuovo il modulo entro il ${formatLongDate(wedding.rsvp.deadline, 'it')}, terremo valida l’ultima risposta.`],
      },
      { id: 'bar', question: 'Cosa si beve?', answer: ['Open bar libero per tutto l’evento. Liberi di ordinare tutto.'] },
      {
        id: 'stay',
        question: 'Dove posso dormire?',
        answer: [
          `Villa Mattioli si trova a circa ${travel.milanCentraleKm} km da Milano Centrale e ${travel.monzaKm} km da Monza, e nei dintorni ci sono diversi hotel dove poter dormire.`,
          'Qui sotto qualche suggerimento: sono hotel grandi e comodi da raggiungere. Purtroppo è complicato organizzare l’alloggio per tutti: se ne avete bisogno, parliamone direttamente.',
        ],
        hotels: { near: 'Vicino alla villa', monza: 'Monza', milan: 'Milano Centrale' },
      },
      {
        id: 'dress',
        question: 'C’è un dress code?',
        answer: [
          'Nessun obbligo! Se però vi fa piacere, potete richiamare i colori del matrimonio: verde, bianco e oro.',
          'Basta un dettaglio: una cravatta, le scarpe, una cintura.',
        ],
        swatches: { green: 'Verde', white: 'Bianco', gold: 'Oro' },
      },
      {
        id: 'kids',
        question: 'Bambini e cagnolini sono i benvenuti?',
        answer: [
          'Assolutamente sì, gli uni e gli altri!',
          'Vi chiediamo solo di indicarci nel modulo i bambini e la loro età: così potremo preparare un menù su misura ed eventualmente un’animazione.',
        ],
        links: [{ id: 'rsvp', label: 'Vai al modulo' }],
      },
      {
        id: 'photos',
        question: 'Posso fare foto?',
        answer: [
          'Assolutamente sì, anzi: scattate quanto volete!',
          'Ci saranno anche dei fotografi dedicati, e metteremo a disposizione uno spazio cloud dove vedere, scegliere e caricare i vostri scatti.',
        ],
        links: [{ id: 'cloud', label: 'Apri l’album condiviso' }],
      },
    ],
  },
  en: {
    eyebrow: 'Good to know',
    title: 'Info',
    items: [
      {
        id: 'travel',
        question: 'How do I get to Villa Mattioli?',
        answer: [
          `Villa Mattioli is in Lesmo, about ${travel.milanCentraleKm} km from Milano Centrale station (around ${travel.milanCentraleMinutes} minutes). From there, the easiest way to get to the villa is by car, or by taxi or Uber.`,
          'There is public transport too, but unfortunately it isn’t very convenient.',
        ],
        links: [{ id: 'toVilla', label: 'Directions to the villa' }],
      },
      {
        id: 'route',
        question: 'How do I get from the church to Villa Mattioli?',
        answer: [
          `Driving is the easiest way: it’s about ${travel.churchToVillaKm} km, around ${travel.churchToVillaMinutes} minutes. There are several possible routes, so we recommend following your sat nav.`,
        ],
        links: [{ id: 'churchToVilla', label: 'Route from the church to the villa' }],
      },
      {
        id: 'noCar',
        question: 'What if I don’t have a car?',
        answer: [
          'The church and the villa are quite far apart, so if you don’t have your own transport we’d suggest skipping the church: we’ll be waiting for you at Villa Mattioli for the reception.',
        ],
      },
      {
        id: 'parking',
        question: 'Where can I park?',
        answer: ['You’ll find the car parks for each venue in “The day”, with spaces and directions.'],
      },
      {
        id: 'change',
        question: 'Can I change my reply?',
        answer: [`Yes: send the form again by ${formatLongDate(wedding.rsvp.deadline, 'en')}, we will keep your latest reply.`],
      },
      { id: 'bar', question: 'What about drinks?', answer: ['Open bar for the whole event. Feel free to order anything you like.'] },
      {
        id: 'stay',
        question: 'Where can I stay?',
        answer: [
          `Villa Mattioli is about ${travel.milanCentraleKm} km from Milano Centrale and ${travel.monzaKm} km from Monza, and there are several hotels in the area.`,
          'Below are a few suggestions: large hotels that are easy to reach. Unfortunately it’s hard to arrange accommodation for everyone: if you need help, just get in touch with us.',
        ],
        hotels: { near: 'Near the villa', monza: 'Monza', milan: 'Milano Centrale' },
      },
      {
        id: 'dress',
        question: 'Is there a dress code?',
        answer: [
          'No dress code! But if you’d like, you can pick up the wedding colours: green, white and gold.',
          'A single detail is enough: a tie, your shoes, a belt.',
        ],
        swatches: { green: 'Green', white: 'White', gold: 'Gold' },
      },
      {
        id: 'kids',
        question: 'Are children and dogs welcome?',
        answer: [
          'Absolutely, both of them!',
          'We just ask you to tell us about any children, and their ages, in the form: that way we can prepare a menu just for them and maybe some entertainment.',
        ],
        links: [{ id: 'rsvp', label: 'Go to the form' }],
      },
      {
        id: 'photos',
        question: 'Can I take photos?',
        answer: [
          'Absolutely, please do!',
          'There will also be professional photographers, and we’ll share a cloud album where you can view, pick and upload your own shots.',
        ],
        links: [{ id: 'cloud', label: 'Open the shared album' }],
      },
    ],
  },
}

function Item({ id, question, answer, links = [], swatches, hotels }: FaqItem) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const Icon = icons[id]
  const visibleLinks = links.filter((link) => linkHref[link.id])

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
            <div className="max-w-2xl space-y-3 pb-6 pl-10 leading-relaxed text-ink/80 md:pl-12">
              {answer.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {swatches && (
                <ul className="flex flex-wrap gap-4 pt-2">
                  {(Object.keys(swatches) as SwatchId[]).map((swatch, index) => (
                    <motion.li
                      key={swatch}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 + index * 0.08 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span aria-hidden="true" className={`size-6 rounded-full ${swatchClass[swatch]}`} />
                      {swatches[swatch]}
                    </motion.li>
                  ))}
                </ul>
              )}
              {hotels && (
                <div className="grid gap-5 pt-2 sm:grid-cols-3">
                  {(Object.keys(hotels) as HotelArea[]).map((area) => (
                    <div key={area}>
                      <p className="text-xs tracking-[0.25em] text-primary-strong uppercase">{hotels[area]}</p>
                      <ul className="mt-1">
                        {wedding.hotels
                          .filter((hotel) => hotel.area === area)
                          .map((hotel) => (
                            <li key={hotel.name}>
                              <a
                                href={mapLinkUrl(`${hotel.name}, ${hotel.town}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-11 items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
                              >
                                <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary-strong" strokeWidth={1.5} />
                                <span>
                                  {hotel.name}
                                  {hotel.area === 'near' && <span className="text-ink/60"> · {hotel.town}</span>}
                                </span>
                              </a>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {visibleLinks.length > 0 && (
                <p className="flex flex-wrap gap-x-6 pt-1">
                  {visibleLinks.map(({ id: linkId, label }) => {
                    const href = linkHref[linkId] ?? ''
                    const external = !href.startsWith('#')
                    return (
                      <a
                        key={linkId}
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="inline-flex min-h-11 items-center gap-2 text-xs font-medium tracking-[0.18em] text-primary-strong uppercase underline-offset-4 hover:underline"
                      >
                        {label}
                        <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                      </a>
                    )
                  })}
                </p>
              )}
            </div>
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
