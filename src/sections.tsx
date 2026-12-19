import type { ComponentType } from 'react'
import { Day } from './components/sections/Day.tsx'
import { Faq } from './components/sections/Faq.tsx'
import { Gifts } from './components/sections/Gifts.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Intro } from './components/sections/Intro.tsx'
import { Rsvp } from './components/sections/Rsvp.tsx'
import { Story } from './components/sections/Story.tsx'
import { sectionOrder, type SectionId } from './sectionOrder.ts'

/** Section factory: every SectionId maps to exactly one component. */
const registry: Record<SectionId, ComponentType> = {
  hero: Hero,
  intro: Intro,
  story: Story,
  day: Day,
  rsvp: Rsvp,
  gifts: Gifts,
  faq: Faq,
}

export function createSection(id: SectionId) {
  const Component = registry[id]
  return <Component key={id} />
}

export const sections = sectionOrder.map(createSection)
