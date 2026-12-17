import { MapPin } from 'lucide-react'
import { useT } from '../../i18n.tsx'
import { mapEmbedUrl, placeQuery } from '../../lib/format.ts'
import type { Place } from '../../wedding.ts'

const text = {
  it: { placeholder: 'La mappa apparirà quando l’indirizzo sarà inserito.', title: 'Mappa di' },
  en: { placeholder: 'The map will appear once the address is set.', title: 'Map of' },
}

export function MapEmbed({ place }: { place: Place }) {
  const t = useT(text)
  const query = placeQuery(place)

  if (!query) {
    return (
      <div className="grid aspect-[4/3] place-items-center bg-secondary/30 p-6 text-center text-sm text-ink/70">
        <div>
          <MapPin aria-hidden="true" className="mx-auto mb-3 size-8 text-primary-strong/60" strokeWidth={1.25} />
          {t.placeholder}
        </div>
      </div>
    )
  }

  return (
    <iframe
      title={`${t.title} ${place.name}`}
      src={mapEmbedUrl(query)}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="aspect-[4/3] w-full border-0 grayscale-[35%] sepia-[15%]"
    />
  )
}
