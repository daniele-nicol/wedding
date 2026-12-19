import type { Lang } from '../i18n.tsx'
import type { Coords } from '../wedding.ts'

const EARTH_RADIUS = 6_371_000
/** Streets are never straight: scale the straight-line distance to approximate the walking route. */
const ROUTE_FACTOR = 1.3
/** About 4.8 km/h */
const WALK_METERS_PER_MINUTE = 80

const rad = (deg: number) => (deg * Math.PI) / 180

export const distanceMeters = ([lat1, lng1]: Coords, [lat2, lng2]: Coords): number => {
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2
  return 2 * EARTH_RADIUS * Math.asin(Math.sqrt(a))
}

export const walkingTime = (meters: number) => ({
  meters: Math.round(meters / 10) * 10,
  minutes: Math.max(1, Math.round(meters / WALK_METERS_PER_MINUTE)),
})

export const walkingEstimate = (from: Coords, to: Coords) => walkingTime(distanceMeters(from, to) * ROUTE_FACTOR)

export const formatDistance = (meters: number, lang: Lang): string =>
  meters < 1000
    ? `${meters} m`
    : `${new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-GB', { maximumFractionDigits: 1 }).format(meters / 1000)} km`

export const coordsQuery = ([lat, lng]: Coords): string => `${lat},${lng}`

export const drivingUrl = (from: Coords, to: Coords): string =>
  `https://www.google.com/maps/dir/?api=1&origin=${coordsQuery(from)}&destination=${coordsQuery(to)}&travelmode=driving`

export const walkingUrl = (from: Coords, to: Coords): string =>
  `https://www.google.com/maps/dir/?api=1&origin=${coordsQuery(from)}&destination=${coordsQuery(to)}&travelmode=walking`
