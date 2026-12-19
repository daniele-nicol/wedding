export type SectionId = 'hero' | 'intro' | 'story' | 'day' | 'rsvp' | 'gifts' | 'faq'
/** Sections without a number or menu entry */
type Unnumbered = 'hero' | 'intro'
export type NavId = Exclude<SectionId, Unnumbered | 'rsvp'>

/** Page order. Remove an id to hide its section, its number and its menu entry. */
export const sectionOrder: SectionId[] = ['hero', 'intro', 'story', 'day', 'rsvp', 'gifts', 'faq']

const numbered: SectionId[] = sectionOrder.filter((id) => id !== 'hero' && id !== 'intro')
export const sectionNumber = (id: SectionId): string => String(numbered.indexOf(id) + 1).padStart(2, '0')

export const navItems: NavId[] = sectionOrder.filter((id): id is NavId => id !== 'hero' && id !== 'intro' && id !== 'rsvp')
