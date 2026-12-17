export type SectionId = 'hero' | 'story' | 'day' | 'rsvp' | 'gifts' | 'faq'
export type NavId = Exclude<SectionId, 'hero' | 'rsvp'>

/** Page order. Remove an id to hide its section, its number and its menu entry. */
export const sectionOrder: SectionId[] = ['hero', 'story', 'day', 'rsvp', 'gifts', 'faq']

const numbered: SectionId[] = sectionOrder.filter((id) => id !== 'hero')
export const sectionNumber = (id: SectionId): string => String(numbered.indexOf(id) + 1).padStart(2, '0')

export const navItems: NavId[] = sectionOrder.filter((id): id is NavId => id !== 'hero' && id !== 'rsvp')
