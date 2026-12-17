import { ArrowUp, CalendarDays, Heart, Link2, MailCheck, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLanguage, useT, type Localized } from '../../i18n.tsx'
import { formatLongDate, isSet, mapLinkUrl, placeQuery } from '../../lib/format.ts'
import { wedding, type EventId, type VenueId } from '../../wedding.ts'

const text: Localized<{
  signature: string
  top: string
  when: string
  where: string
  reply: string
  links: string
  events: Record<EventId, string>
  venues: Record<VenueId, string>
  map: string
  by: string
  replyCta: string
  nav: { href: string; label: string }[]
}> = {
  it: {
    signature: 'Con amore',
    top: 'Torna su',
    when: 'Quando',
    where: 'Dove',
    reply: 'Conferma',
    links: 'Link utili',
    events: { ceremony: 'Cerimonia', reception: 'Ricevimento', dance: 'Si balla', end: 'Fine festa' },
    venues: { ceremony: 'Cerimonia', reception: 'Ricevimento' },
    map: 'Mappa',
    by: 'Entro il',
    replyCta: 'Conferma la presenza',
    nav: [
      { href: '#day', label: 'Programma' },
      { href: '#day', label: 'Parcheggi' },
      { href: '#rsvp', label: 'Intolleranze e allergie' },
      { href: '#gifts', label: 'Regali' },
      { href: '#faq', label: 'Domande frequenti' },
    ],
  },
  en: {
    signature: 'With love',
    top: 'Back to top',
    when: 'When',
    where: 'Where',
    reply: 'RSVP',
    links: 'Useful links',
    events: { ceremony: 'Ceremony', reception: 'Reception', dance: 'Dancing', end: 'End of the party' },
    venues: { ceremony: 'Ceremony', reception: 'Reception' },
    map: 'Map',
    by: 'By',
    replyCta: 'Reply now',
    nav: [
      { href: '#day', label: 'Schedule' },
      { href: '#day', label: 'Parking' },
      { href: '#rsvp', label: 'Intolerances and allergies' },
      { href: '#gifts', label: 'Gifts' },
      { href: '#faq', label: 'FAQ' },
    ],
  },
}

function Column({ title, icon: Icon, children }: { title: string; icon: typeof MapPin; children: ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-secondary uppercase">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />
        {title}
      </p>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-surface/80">{children}</div>
    </div>
  )
}

const venueOrder: VenueId[] = ['ceremony', 'reception']
const link = 'inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-surface hover:underline'

export function Footer() {
  const { lang } = useLanguage()
  const t = useT(text)

  return (
    <footer className="overflow-hidden bg-ink px-6 pt-20 pb-10 text-surface md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-secondary uppercase">
          <Heart aria-hidden="true" className="size-3.5 fill-current" strokeWidth={1.5} />
          {t.signature}
        </p>
        <p className="mt-4 font-title text-[clamp(4.5rem,18vw,15rem)] leading-[0.85] italic">{wedding.monogram}</p>

        <div className="mt-16 grid gap-10 border-t border-surface/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <Column title={t.when} icon={CalendarDays}>
            <p className="font-title text-2xl text-surface">{formatLongDate(wedding.date, lang)}</p>
            <ul className="space-y-1">
              {wedding.schedule.map(({ id, time }) => (
                <li key={id} className="flex gap-3">
                  <span className="w-12 lining-nums tabular-nums">{time}</span>
                  {t.events[id]}
                </li>
              ))}
            </ul>
          </Column>

          <Column title={t.where} icon={MapPin}>
            {venueOrder.map((id) => {
              const venue = wedding.venues[id]
              const query = placeQuery(venue)
              return (
                <div key={id}>
                  <p className="text-xs tracking-[0.2em] text-surface/60 uppercase">{t.venues[id]}</p>
                  <p className="text-surface">{venue.name}</p>
                  <p>{venue.address}</p>
                  {query && (
                    <a href={mapLinkUrl(query)} target="_blank" rel="noopener noreferrer" className={`${link} min-h-9`}>
                      <MapPin aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                      {t.map}
                    </a>
                  )}
                </div>
              )
            })}
          </Column>

          <Column title={t.reply} icon={MailCheck}>
            {isSet(wedding.rsvp.deadline) && (
              <p>
                {t.by} <span className="text-surface">{formatLongDate(wedding.rsvp.deadline, lang)}</span>
              </p>
            )}
            <a
              href="#rsvp"
              className="inline-flex min-h-11 items-center rounded-full bg-surface px-6 text-xs font-medium tracking-[0.18em] text-ink uppercase hover:bg-secondary"
            >
              {t.replyCta}
            </a>
          </Column>

          <Column title={t.links} icon={Link2}>
            <ul>
              {t.nav.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={`${link} min-h-9`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-surface/20 pt-6 text-sm text-surface/70">
          <p>
            {wedding.partners.join(' & ')} · {formatLongDate(wedding.date, lang)}
          </p>
          <a href="#hero" className={`${link} text-xs tracking-[0.2em] uppercase`}>
            {t.top}
            <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  )
}
