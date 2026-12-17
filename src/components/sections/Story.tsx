import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useT } from '../../i18n.tsx'
import { assetUrl } from '../../lib/format.ts'
import { wedding } from '../../wedding.ts'
import { Reveal } from '../ui/Reveal.tsx'
import { Section } from '../ui/Section.tsx'

// TODO: replace the lorem ipsum with your story
const lorem = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.',
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  ],
}

const text = {
  it: {
    eyebrow: 'Noi',
    title: 'La nostra storia',
    ...lorem,
    alts: ['Foto di esempio: un mazzo di rose bianche con luci soffuse', 'Foto di esempio: una valle verde con cipressi e colline'],
  },
  en: {
    eyebrow: 'Us',
    title: 'Our story',
    ...lorem,
    alts: ['Example photo: a bouquet of white roses in soft light', 'Example photo: a green valley with cypress trees and hills'],
  },
}

export function Story() {
  const t = useT(text)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const [first, second] = wedding.photos.story

  return (
    <Section id="story" eyebrow={t.eyebrow} title={t.title}>
      <p className="font-title text-3xl leading-snug md:text-5xl md:leading-tight">{t.lead}</p>

      <div ref={ref} className="mt-14 grid grid-cols-12 items-start gap-4 md:gap-6">
        {first && (
          <Reveal className="col-span-7 md:col-span-6">
            <img
              src={assetUrl(first.src)}
              alt={t.alts[0]}
              width={first.width}
              height={first.height}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-3xl object-cover motion-safe:transition-transform motion-safe:duration-[1.2s] motion-safe:ease-out hover:scale-[1.03]"
            />
          </Reveal>
        )}
        {second && (
          <motion.div style={{ y: shift }} className="col-span-5 mt-24 md:col-span-6 md:mt-40">
            <Reveal delay={0.15}>
              <img
                src={assetUrl(second.src)}
                alt={t.alts[1]}
                width={second.width}
                height={second.height}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-3xl object-cover motion-safe:transition-transform motion-safe:duration-[1.2s] motion-safe:ease-out hover:scale-[1.03] md:aspect-[4/3]"
              />
            </Reveal>
          </motion.div>
        )}
      </div>

      <div className="mt-14 grid gap-6 leading-relaxed text-ink/80 md:grid-cols-2 md:gap-10">
        {t.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
