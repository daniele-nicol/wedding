import { ChevronDown, Heart } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react'
import { useRef } from 'react'
import { useLanguage, useT } from '../../i18n.tsx'
import { assetUrl, formatLongDate, formatShortDate, isSet, parseDate } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { Countdown } from '../ui/Countdown.tsx'
import { easeOut } from '../ui/Reveal.tsx'

const text = {
  it: {
    eyebrow: 'Ci sposiamo',
    dateLabel: 'Save the date',
    imageAlt: 'Foto di esempio: una lunga tavola apparecchiata con candele, barattoli di vetro e rami verdi',
    scroll: 'Scopri di più',
  },
  en: {
    eyebrow: 'We’re getting married',
    dateLabel: 'Save the date',
    imageAlt: 'Example photo: a long dinner table set with candles, glass jars and green branches',
    scroll: 'Discover more',
  },
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: easeOut } },
}

export function Hero() {
  const { lang } = useLanguage()
  const t = useT(text)
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])

  const photo = wedding.photos.hero
  const date = parseDate(wedding.date)
  const [first, second] = wedding.partners
  const marquee = `${wedding.partners.join(' & ')} ✦ ${formatShortDate(wedding.date)} ✦ `

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden text-surface"
    >
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 -z-20 scale-110">
        {isSet(photo.src) ? (
          <img
            src={assetUrl(photo.src)}
            alt={t.imageAlt}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            className="size-full object-cover object-center"
          />
        ) : (
          <div className="size-full bg-linear-to-br from-ink via-primary-strong to-primary" />
        )}
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-ink/50" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ opacity: contentOpacity }}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-32 pb-10 md:px-10 md:pb-14"
      >
        <motion.p variants={item} className="flex items-center gap-3 font-title text-xl italic md:text-2xl">
          <Heart aria-hidden="true" className="size-4 fill-secondary text-secondary" strokeWidth={1.5} />
          {t.eyebrow}
        </motion.p>
        <h1 id="hero-title" className="mt-2 font-title text-[clamp(4.5rem,17vw,13rem)] leading-[0.85] font-light tracking-tight">
          <motion.span variants={item} className="block">
            {first}
          </motion.span>
          <motion.span variants={item} className="block pl-[0.5em]">
            <span className="text-secondary italic">&amp;</span> {second}
          </motion.span>
        </h1>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col gap-8 border-t border-surface/30 pt-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs tracking-[0.3em] uppercase opacity-80">{t.dateLabel}</p>
            <p className="mt-2 font-title text-3xl md:text-4xl">{formatLongDate(wedding.date, lang)}</p>
          </div>
          {date && <Countdown target={date} />}
        </motion.div>

        <motion.a
          variants={item}
          href="#story"
          aria-label={t.scroll}
          className="mx-auto mt-8 hidden size-11 place-items-center rounded-full border border-surface/30 hover:bg-surface/10 md:grid"
        >
          <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </motion.span>
        </motion.a>
      </motion.div>

      <div aria-hidden="true" className="overflow-hidden border-t border-surface/15 bg-primary-strong py-3">
        <p className="flex w-max font-title text-lg whitespace-nowrap italic motion-safe:animate-[marquee_45s_linear_infinite]">
          <span>{marquee.repeat(6)}</span>
          <span>{marquee.repeat(6)}</span>
        </p>
      </div>
    </section>
  )
}
