import { ChevronDown, Heart, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage, useT } from '../../i18n.tsx'
import { assetUrl, formatLongDate, formatShortDate, isSet, parseDate } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { Countdown } from '../ui/Countdown.tsx'
import { easeOut } from '../ui/Reveal.tsx'

const text = {
  it: {
    eyebrow: 'Ci sposiamo',
    dateLabel: 'Save the date',
    // TODO: describe your own photos (one per wedding.photos.hero, same order)
    imageAlts: [
      'Foto di esempio: il lago di Como tra le montagne, con raggi di sole tra le nuvole',
      'Foto di esempio: Bellagio e il lago di Como sotto un cielo di nuvole',
      'Foto di esempio: una villa con cipressi sulla riva del lago, vista tra i rami di ulivo',
    ],
    scroll: 'Scopri di più',
    slides: 'Foto',
    slide: 'Mostra foto',
    pause: 'Metti in pausa le foto',
    play: 'Riprendi le foto',
  },
  en: {
    eyebrow: 'We’re getting married',
    dateLabel: 'Save the date',
    imageAlts: [
      'Example photo: Lake Como between the mountains, with sunbeams through the clouds',
      'Example photo: Bellagio and Lake Como under a cloudy sky',
      'Example photo: a villa with cypress trees on the lake shore, seen through olive branches',
    ],
    scroll: 'Discover more',
    slides: 'Photos',
    slide: 'Show photo',
    pause: 'Pause the photos',
    play: 'Play the photos',
  },
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
/** Time each photo stays on screen */
const SLIDE_MS = 6500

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

  const photos = wedding.photos.hero.filter((photo) => isSet(photo.src))
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = photos.length > 1 && !paused && !reduce

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % photos.length), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [playing, index, photos.length])

  const photo = photos[index]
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
        {photo ? (
          <AnimatePresence initial={false}>
            <motion.img
              key={photo.src}
              src={assetUrl(photo.src)}
              alt={t.imageAlts[index] ?? ''}
              width={photo.width}
              height={photo.height}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { opacity: { duration: 1.6, ease: 'easeInOut' }, scale: { duration: SLIDE_MS / 1000 + 1.6, ease: 'linear' } },
              }}
              exit={{ opacity: 0, transition: { duration: 1.6, ease: 'easeInOut' } }}
              className="absolute inset-0 size-full object-cover object-center"
            />
          </AnimatePresence>
        ) : (
          <div className="size-full bg-linear-to-br from-ink via-primary-strong to-primary" />
        )}
      </motion.div>
      {photos.length > 1 && (
        <div hidden>
          {photos.map((p) => (
            <link key={p.src} rel="prefetch" as="image" href={assetUrl(p.src)} />
          ))}
        </div>
      )}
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

        <motion.div variants={item} className="mt-8 flex items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
          {photos.length > 1 ? (
            <div role="group" aria-label={t.slides} className="flex items-center">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${t.slide} ${i + 1}`}
                  aria-current={i === index}
                  className="group grid h-11 w-10 place-items-center md:w-14"
                >
                  <span className="relative h-[3px] w-7 overflow-hidden rounded-full bg-surface/30 md:w-10">
                    {i === index && (
                      <motion.span
                        key={`${index}-${playing}`}
                        className="absolute inset-0 origin-left rounded-full bg-surface"
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playing ? SLIDE_MS / 1000 : 0, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              ))}
              {!reduce && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? t.play : t.pause}
                  className="grid size-11 place-items-center rounded-full opacity-80 hover:opacity-100"
                >
                  {paused ? (
                    <Play aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  ) : (
                    <Pause aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  )}
                </button>
              )}
            </div>
          ) : (
            <span />
          )}

          <a
            href="#story"
            aria-label={t.scroll}
            className="hidden size-11 place-items-center rounded-full border border-surface/30 hover:bg-surface/10 md:grid"
          >
            <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
              <ChevronDown aria-hidden="true" className="size-5" strokeWidth={1.5} />
            </motion.span>
          </a>

          {photos.length > 1 && (
            <p aria-hidden="true" className="justify-self-end font-title text-lg tabular-nums italic opacity-80">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
              <span className="opacity-60"> / {String(photos.length).padStart(2, '0')}</span>
            </p>
          )}
        </motion.div>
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
