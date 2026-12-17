import {
  ArrowRight,
  Bus,
  CalendarPlus,
  MailCheck,
  Car,
  Church,
  Clock,
  Footprints,
  MapPin,
  Martini,
  Moon,
  Music,
  Navigation,
  SquareParking,
  Wine,
  type LucideIcon,
} from 'lucide-react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { useLanguage, useT, type Localized } from '../../i18n.tsx'
import { googleCalendarUrl, icsDataUrl } from '../../lib/calendar.ts'
import { directionsUrl, formatLongDate, isSet, mapLinkUrl, placeQuery } from '../../lib/format.ts'
import { coordsQuery, formatDistance, walkingEstimate, walkingTime, walkingUrl } from '../../lib/geo.ts'
import { wedding, type EventId, type ParkingSpot, type Venue, type VenueId } from '../../wedding.ts'
import { LinkButton } from '../ui/LinkButton.tsx'
import { MapEmbed } from '../ui/MapEmbed.tsx'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'

const text: Localized<{
  eyebrow: string
  title: string
  events: Record<EventId, { title: string; body: string }>
  venues: Record<VenueId, string>
  from: string
  openMap: string
  directions: string
  parking: string
  spot: string
  spaces: string
  walk: string
  walkRoute: string
  openBar: { title: string; body: string }
  rsvp: { label: string; title: string; body: string; cta: string }
  inside: string
  shuttle: string
  calendarTitle: string
  calendarBody: string
  google: string
  ics: string
}> = {
  it: {
    eyebrow: 'Programma',
    title: 'Il giorno',
    events: {
      ceremony: { title: 'Cerimonia', body: 'Ci diciamo sì in chiesa.' },
      reception: { title: 'Ricevimento', body: 'Dalle 13:00 vi aspettiamo a Villa Mattioli per festeggiare insieme.' },
      dance: { title: 'Si balla', body: 'Si apre la pista: tutti a ballare!' },
      end: { title: 'Fine festa', body: 'Gli ultimi brindisi e i saluti.' },
    },
    venues: { ceremony: 'Cerimonia', reception: 'Ricevimento' },
    from: 'dalle',
    openMap: 'Mappa',
    directions: 'Indicazioni',
    parking: 'Parcheggi',
    spot: 'Parcheggio',
    spaces: 'posti',
    walk: 'a piedi',
    walkRoute: 'Percorso a piedi',
    openBar: { title: 'Open bar', body: 'Open bar libero per tutto l’evento. Liberi di ordinare tutto.' },
    rsvp: {
      label: 'Entro il',
      title: 'Conferma la presenza',
      body: 'Inviaci la tua partecipazione entro questa data, con intolleranze e allergie.',
      cta: 'Rispondi ora',
    },
    inside: 'All’interno della villa',
    shuttle: 'Servizio navetta',
    calendarTitle: 'Segna la data',
    calendarBody: 'Aggiungi il matrimonio al tuo calendario.',
    google: 'Google Calendar',
    ics: 'Apple / Outlook',
  },
  en: {
    eyebrow: 'Schedule',
    title: 'The day',
    events: {
      ceremony: { title: 'Ceremony', body: 'We say “I do” in church.' },
      reception: { title: 'Reception', body: 'From 1 pm we welcome you at Villa Mattioli to celebrate together.' },
      dance: { title: 'Dancing', body: 'The dance floor opens: everybody dance!' },
      end: { title: 'End of the party', body: 'Last toasts and goodbyes.' },
    },
    venues: { ceremony: 'Ceremony', reception: 'Reception' },
    from: 'from',
    openMap: 'Map',
    directions: 'Directions',
    parking: 'Parking',
    spot: 'Car park',
    spaces: 'spaces',
    walk: 'on foot',
    walkRoute: 'Walking route',
    openBar: { title: 'Open bar', body: 'Open bar for the whole event. Feel free to order anything you like.' },
    rsvp: {
      label: 'By',
      title: 'Let us know you’re coming',
      body: 'Send us your reply by this date, with any intolerances and allergies.',
      cta: 'Reply now',
    },
    inside: 'Inside the villa grounds',
    shuttle: 'Shuttle service',
    calendarTitle: 'Save the date',
    calendarBody: 'Add the wedding to your calendar.',
    google: 'Google Calendar',
    ics: 'Apple / Outlook',
  },
}

const icons: Record<EventId, LucideIcon> = { ceremony: Church, reception: Wine, dance: Music, end: Moon }
const venueOrder: VenueId[] = ['ceremony', 'reception']

/** First step, before the day: the RSVP deadline, joined to the day by a dotted line. */
function DeadlineStep() {
  const { lang } = useLanguage()
  const t = useT(text)
  if (!isSet(wedding.rsvp.deadline)) return null

  return (
    <div className="relative grid grid-cols-[3rem_1fr] gap-6 pb-14 md:gap-8">
      <span aria-hidden="true" className="absolute top-14 bottom-2 left-6 -translate-x-1/2 border-l-2 border-dotted border-primary/60" />
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative z-10 grid size-12 place-items-center rounded-full border-2 border-dashed border-primary-strong bg-surface-alt text-primary-strong"
      >
        <MailCheck aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </motion.span>
      <Reveal>
        <p className="text-sm font-medium tracking-[0.2em] text-primary-strong uppercase">
          {t.rsvp.label} <time dateTime={wedding.rsvp.deadline}>{formatLongDate(wedding.rsvp.deadline, lang)}</time>
        </p>
        <h3 className="mt-1 font-title text-4xl leading-tight md:text-5xl">{t.rsvp.title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-ink/75">{t.rsvp.body}</p>
        <a
          href="#rsvp"
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-medium tracking-[0.18em] text-primary-strong uppercase underline-offset-4 hover:underline"
        >
          {t.rsvp.cta}
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </a>
      </Reveal>
    </div>
  )
}

function Timeline() {
  const t = useT(text)
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] })

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-ink/10" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute top-2 bottom-2 left-6 w-px origin-top bg-primary"
      />
      {wedding.schedule.map(({ id, time, venue }, index) => {
        const Icon = icons[id]
        const place = wedding.venues[venue]
        return (
          <li key={id} className="relative grid grid-cols-[3rem_1fr] gap-6 pb-12 last:pb-0 md:gap-8">
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.1 }}
              className="relative z-10 grid size-12 place-items-center rounded-full bg-primary-strong text-surface ring-8 ring-surface-alt"
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
            </motion.span>
            <Reveal delay={index * 0.1}>
              <p className="flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-primary-strong">
                <Clock aria-hidden="true" className="size-4" strokeWidth={1.75} />
                <time className="lining-nums tabular-nums">{time}</time>
              </p>
              <h3 className="mt-1 font-title text-4xl leading-tight md:text-5xl">{t.events[id].title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-ink/75">{t.events[id].body}</p>
              {isSet(place.name) && (
                <p className="mt-3 flex items-center gap-2 text-sm text-ink/70">
                  <MapPin aria-hidden="true" className="size-4 text-primary-strong" strokeWidth={1.75} />
                  {place.name}
                </p>
              )}
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}

function ParkingItem({ spot, venue, label }: { spot: ParkingSpot; venue: Venue; label: string }) {
  const { lang } = useLanguage()
  const t = useT(text)
  const walk = spot.walkMeters
    ? walkingTime(spot.walkMeters)
    : venue.coords && !spot.shuttle
      ? walkingEstimate(spot.coords, venue.coords)
      : null

  return (
    <li className="rounded-2xl bg-surface-alt/70 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-medium">{label}</p>
        {spot.spaces && (
          <p className="flex items-center gap-1.5 text-sm text-ink/70">
            <Car aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {spot.spaces} {t.spaces}
          </p>
        )}
      </div>
      {(spot.inside || spot.shuttle) && (
        <div className="mt-2 flex flex-wrap gap-2">
          {spot.inside && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs text-ink/80">
              <SquareParking aria-hidden="true" className="size-3.5 text-primary-strong" strokeWidth={1.75} />
              {t.inside}
            </span>
          )}
          {spot.shuttle && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs text-ink/80">
              <Bus aria-hidden="true" className="size-3.5 text-primary-strong" strokeWidth={1.75} />
              {t.shuttle}
            </span>
          )}
        </div>
      )}
      {walk && (
        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/75">
          <Footprints aria-hidden="true" className="size-4 text-primary-strong" strokeWidth={1.75} />
          {formatDistance(walk.meters, lang)} · {walk.minutes} min {t.walk}
        </p>
      )}
      <div className="mt-1 flex flex-wrap gap-x-5">
        <a
          href={directionsUrl(coordsQuery(spot.coords))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-medium tracking-[0.18em] text-primary-strong uppercase underline-offset-4 hover:underline"
        >
          <Navigation aria-hidden="true" className="size-4" strokeWidth={1.75} />
          {t.directions}
        </a>
        {walk && venue.coords && (
          <a
            href={walkingUrl(spot.coords, venue.coords)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-medium tracking-[0.18em] text-primary-strong uppercase underline-offset-4 hover:underline"
          >
            <Footprints aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {t.walkRoute}
          </a>
        )}
      </div>
    </li>
  )
}

function VenueCard({ id, venue, time }: { id: VenueId; venue: Venue; time: string }) {
  const t = useT(text)
  const query = placeQuery(venue)

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="flex w-full flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_1px_0_0] shadow-ink/5 motion-safe:transition-shadow hover:shadow-[0_24px_48px_-24px] hover:shadow-ink/25"
    >
      <MapEmbed place={venue} />
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="flex items-center justify-between text-xs tracking-[0.3em] text-primary-strong uppercase">
          {t.venues[id]}
          <span className="flex items-center gap-1.5 tracking-[0.15em] lining-nums">
            <Clock aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
            {time}
          </span>
        </p>
        <h3 className="mt-3 font-title text-3xl md:text-4xl">{venue.name}</h3>
        <address className="mt-1 text-ink/75 not-italic">{venue.address}</address>
        {query && (
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={mapLinkUrl(query)} icon={MapPin} external>
              {t.openMap}
            </LinkButton>
            <LinkButton href={directionsUrl(query)} icon={Navigation} variant="outline" external>
              {t.directions}
            </LinkButton>
          </div>
        )}

        <div className="mt-8 border-t border-ink/10 pt-6">
          <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-primary-strong uppercase">
            <SquareParking aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {t.parking}
          </p>
          <ul className="mt-4 space-y-3">
            {venue.parking.map((spot, index) => (
              <ParkingItem
                key={coordsQuery(spot.coords)}
                spot={spot}
                venue={venue}
                label={venue.parking.length > 1 ? `${t.spot} ${index + 1}` : t.spot}
              />
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  )
}

export function Day() {
  const { lang } = useLanguage()
  const t = useT(text)

  const event = {
    title: `${wedding.partners.join(' & ')} — ${lang === 'it' ? 'Matrimonio' : 'Wedding'}`,
    description: wedding.schedule.map((e) => `${e.time} ${t.events[e.id].title}`).join('\n'),
    location: [wedding.venues.ceremony, wedding.venues.reception]
      .filter((v) => isSet(v.name))
      .map((v) => `${v.name}, ${v.address}`)
      .join(' / '),
  }
  const google = googleCalendarUrl(wedding.date, event)
  const ics = icsDataUrl(wedding.date, event)
  const time = (venue: VenueId) => wedding.schedule.find((e) => e.venue === venue)?.time ?? 'TODO'

  return (
    <Section id="day" eyebrow={t.eyebrow} title={t.title} intro={formatLongDate(wedding.date, lang)} tone="alt">
      <DeadlineStep />
      <Timeline />

      <Reveal className="mt-12 flex items-start gap-5 rounded-3xl border border-accent/50 bg-surface p-6 md:items-center md:p-8">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent/20 text-primary-strong">
          <Martini aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </span>
        <div>
          <p className="font-title text-3xl">{t.openBar.title}</p>
          <p className="mt-1 leading-relaxed text-ink/75">{t.openBar.body}</p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {venueOrder.map((id, index) => (
          <Reveal key={id} delay={index * 0.12} className="flex">
            <VenueCard id={id} venue={wedding.venues[id]} time={time(id)} />
          </Reveal>
        ))}
      </div>

      {google && ics && (
        <Reveal className="mt-6 flex flex-col gap-6 rounded-3xl bg-primary-strong p-6 text-surface md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-center gap-4">
            <CalendarPlus aria-hidden="true" className="size-8 shrink-0 text-secondary" strokeWidth={1.25} />
            <div>
              <p className="font-title text-2xl md:text-3xl">{t.calendarTitle}</p>
              <p className="text-sm text-surface/75">{t.calendarBody}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href={google} variant="light" external>
              {t.google}
            </LinkButton>
            <LinkButton href={ics} variant="light" download="daniele-nicol-wedding.ics">
              {t.ics}
            </LinkButton>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
