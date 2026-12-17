import { useEffect, useState } from 'react'
import { useT } from '../../i18n.tsx'

const MINUTE = 60_000

const text = {
  it: { label: 'Al grande giorno', days: 'giorni', hours: 'ore', minutes: 'minuti' },
  en: { label: 'Until the big day', days: 'days', hours: 'hours', minutes: 'minutes' },
}

export function Countdown({ target }: { target: Date }) {
  const t = useT(text)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), MINUTE)
    return () => clearInterval(timer)
  }, [])

  const diff = target.getTime() - now
  if (diff <= 0) return null

  const totalMinutes = Math.floor(diff / MINUTE)
  const parts = [
    { value: Math.floor(totalMinutes / 1440), label: t.days },
    { value: Math.floor((totalMinutes % 1440) / 60), label: t.hours },
    { value: totalMinutes % 60, label: t.minutes },
  ]

  return (
    <div role="timer" aria-label={t.label} className="flex gap-8 md:gap-10">
      {parts.map(({ value, label }) => (
        <div key={label}>
          <p className="font-title text-4xl leading-none font-light lining-nums tabular-nums md:text-5xl">{value}</p>
          <p className="mt-2 text-[0.65rem] tracking-[0.3em] uppercase opacity-80">{label}</p>
        </div>
      ))}
    </div>
  )
}
