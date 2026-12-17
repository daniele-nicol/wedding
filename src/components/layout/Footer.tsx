import { ArrowUp, Heart } from 'lucide-react'
import { useLanguage, useT } from '../../i18n.tsx'
import { formatLongDate } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'

const text = {
  it: { signature: 'Con amore', top: 'Torna su' },
  en: { signature: 'With love', top: 'Back to top' },
}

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
        <p className="mt-4 font-title text-[clamp(4.5rem,18vw,15rem)] leading-[0.85] font-light">{wedding.monogram}</p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-surface/20 pt-6 text-sm text-surface/75">
          <p>
            {wedding.partners.join(' & ')} · {formatLongDate(wedding.date, lang)}
          </p>
          <a href="#hero" className="inline-flex min-h-11 items-center gap-2 text-xs tracking-[0.2em] uppercase hover:text-surface">
            {t.top}
            <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  )
}
