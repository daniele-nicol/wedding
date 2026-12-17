import { ExternalLink } from 'lucide-react'
import { useLanguage, useT } from '../../i18n.tsx'
import { formatLongDate, isSet } from '../../lib/format.ts'
import { createRsvpAdapter } from '../../lib/rsvp/index.ts'
import { wedding } from '../../wedding.ts'
import { RsvpForm } from '../rsvp/RsvpForm.tsx'
import { LinkButton } from '../ui/LinkButton.tsx'
import { Section } from '../ui/Section.tsx'

const text = {
  it: {
    eyebrow: 'RSVP',
    title: 'Sarai con noi?',
    intro: 'Conferma la tua presenza e indicaci intolleranze, allergie o preferenze alimentari di ogni ospite.',
    deadline: 'Rispondi entro il',
    external: 'Conferma la presenza',
    externalHint: 'Si apre una nuova pagina dove potrai confermare e indicare allergie e intolleranze.',
    notReady: 'La conferma sarà disponibile a breve.',
  },
  en: {
    eyebrow: 'RSVP',
    title: 'Will you join us?',
    intro: 'Let us know if you can come, and tell us about any intolerances, allergies or dietary preferences for each guest.',
    deadline: 'Kindly reply by',
    external: 'Reply now',
    externalHint: 'Opens a new page where you can reply and tell us about allergies and intolerances.',
    notReady: 'Replies will open soon.',
  },
}

const adapter = createRsvpAdapter()

function ExternalRsvp({ url, ready }: { url: string; ready: boolean }) {
  const t = useT(text)

  return (
    <div className="rounded-3xl border border-surface/15 p-8 md:p-12">
      {ready ? (
        <>
          <LinkButton href={url} icon={ExternalLink} variant="light" external className="min-h-12 px-10">
            {t.external}
          </LinkButton>
          <p className="mt-4 text-sm text-surface/70">{t.externalHint}</p>
        </>
      ) : (
        <p className="text-surface/70 italic">{t.notReady}</p>
      )}
    </div>
  )
}

export function Rsvp() {
  const { lang } = useLanguage()
  const t = useT(text)

  const intro = (
    <>
      <p>{t.intro}</p>
      {isSet(wedding.rsvp.deadline) && (
        <p className="mt-4 text-xs tracking-[0.3em] text-secondary uppercase">
          {t.deadline} {formatLongDate(wedding.rsvp.deadline, lang)}
        </p>
      )}
    </>
  )

  return (
    <Section id="rsvp" eyebrow={t.eyebrow} title={t.title} intro={intro} tone="dark">
      {adapter.kind === 'link' ? <ExternalRsvp url={adapter.url} ready={adapter.ready} /> : <RsvpForm adapter={adapter} />}
    </Section>
  )
}
