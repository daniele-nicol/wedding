import type { Lang } from '../i18n.tsx'

/** False for empty strings and 'TODO' placeholders. */
export const isSet = (value: string | undefined | null): value is string => !!value && value.trim() !== '' && !value.startsWith('TODO')

/** Accepts 'YYYY-MM-DD' (local midnight) or a full ISO date-time. */
export const parseDate = (value: string): Date | null => {
  if (!isSet(value)) return null
  const date = new Date(value.includes('T') ? value : `${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

const locales: Record<Lang, string> = { it: 'it-IT', en: 'en-GB' }

export const formatLongDate = (value: string, lang: Lang): string => {
  const date = parseDate(value)
  if (!date) return 'TODO'
  return new Intl.DateTimeFormat(locales[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

/** e.g. 09.10.2027 */
export const formatShortDate = (value: string): string => {
  const date = parseDate(value)
  if (!date) return 'TODO'
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`
}

/** Groups an IBAN in blocks of four. */
export const formatIban = (iban: string): string =>
  iban
    .replace(/\s+/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim()

export const assetUrl = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

/** What to search on Google Maps for a place, or null when its address is still TODO. */
export const placeQuery = (place: { address: string; mapQuery?: string; coords?: readonly [number, number] }): string | null => {
  if (place.coords) return place.coords.join(',')
  return isSet(place.address) ? (place.mapQuery ?? place.address) : null
}

const q = (address: string) => encodeURIComponent(address)
export const mapEmbedUrl = (address: string) => `https://maps.google.com/maps?q=${q(address)}&z=15&output=embed`
export const mapLinkUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${q(address)}`
export const directionsUrl = (address: string) => `https://www.google.com/maps/dir/?api=1&destination=${q(address)}`
