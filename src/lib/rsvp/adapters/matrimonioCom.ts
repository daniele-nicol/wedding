import { isSet } from '../../format.ts'
import type { RsvpAdapter } from '../types.ts'

/**
 * matrimonio.com (The Knot Worldwide) has no public API for guest lists or RSVPs,
 * so replies cannot be pushed into it from this site. Calling its private endpoints
 * would need your account login in a public page and break its terms of service.
 *
 * The supported integration is its own RSVP page on your matrimonio.com wedding site:
 * replies there update the matrimonio.com guest list directly. This adapter links to it.
 */
export const matrimonioComAdapter = (rsvpPageUrl: string): RsvpAdapter => ({
  kind: 'link',
  id: 'matrimonioCom',
  ready: isSet(rsvpPageUrl),
  url: rsvpPageUrl,
})
