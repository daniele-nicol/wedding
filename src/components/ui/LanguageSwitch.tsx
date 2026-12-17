import { languages, useLanguage, useT } from '../../i18n.tsx'

const text = {
  it: { label: 'Lingua' },
  en: { label: 'Language' },
}

export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage()
  const t = useT(text)

  return (
    <div role="group" aria-label={t.label} className={`flex text-xs tracking-[0.2em] ${className}`}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`min-h-11 min-w-10 uppercase motion-safe:transition-opacity ${lang === code ? 'font-semibold' : 'opacity-60 hover:opacity-100'}`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
