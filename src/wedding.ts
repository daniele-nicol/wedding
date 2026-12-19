// Facts shared by every language. Unknown values stay 'TODO'.
// Public repo: never put phone numbers, IBAN or guest names here.
// The IBAN comes from VITE_IBAN at build time (see docs/setup.md).

import type { RsvpAdapterId } from './lib/rsvp/index.ts'

export type VenueId = 'ceremony' | 'reception'
export type EventId = 'ceremony' | 'reception' | 'dance' | 'end'

/** [latitude, longitude] */
export type Coords = readonly [number, number]

export interface Place {
  name: string
  /** Shown to guests */
  address: string
  /** Exact position: used for the map and walking distances */
  coords?: Coords
  /** What Google Maps searches for when there are no coords; defaults to the address */
  mapQuery?: string
}

export interface ParkingSpot {
  coords: Coords
  spaces?: number
  /** Inside the venue grounds */
  inside?: boolean
  /** A shuttle runs from the car park */
  shuttle?: boolean
  /** Walking distance to the venue in meters, when known (otherwise estimated from coords) */
  walkMeters?: number
}

export interface Venue extends Place {
  parking: ParkingSpot[]
}

export interface Photo {
  src: string
  width: number
  height: number
}

export type HotelArea = 'near' | 'monza' | 'milan'

export const wedding = {
  partners: ['Daniele', 'Nicol'],
  monogram: 'D & N',
  /** Ceremony start, ISO with offset (drives the countdown and calendar) */
  date: '2027-10-09T10:30:00+02:00',
  /** Example photos from Unsplash (see docs/setup.md): replace with your own, under 300 KB */
  photos: {
    /** Hero carousel, in order (landscape photos look best) */
    hero: [
      { src: 'images/example-hero.jpg', width: 1920, height: 1280 },
      { src: 'images/example-hero-2.jpg', width: 1920, height: 1280 },
      { src: 'images/example-hero-3.jpg', width: 1920, height: 1280 },
    ],
    story: [
      { src: 'images/example-story-1.jpg', width: 1040, height: 1300 },
      { src: 'images/example-story-2.jpg', width: 1400, height: 894 },
    ],
  } satisfies { hero: Photo[]; story: Photo[] },
  rsvp: {
    /** YYYY-MM-DD */
    deadline: '2027-08-31',
    /**
     * Where replies go (src/lib/rsvp):
     * 'email' = the form opens the guest's mail app, addressed to VITE_RSVP_EMAIL (see docs/setup.md);
     * 'appsScript' = form → Google Sheet + email, no mail app needed;
     * 'matrimonioCom' = button to your matrimonio.com RSVP page
     */
    adapter: 'email' as RsvpAdapterId,
    /** Google Apps Script web app URL (see docs/setup.md) */
    appsScriptUrl: 'TODO',
    /** RSVP page of your matrimonio.com wedding site */
    matrimonioComUrl: 'TODO',
    /** Put in every email subject: filter your mailbox on it */
    emailTag: 'RSVP Matrimonio D&N',
    /** Largest number in the form dropdowns: adults, and each children's age group */
    maxAdults: 6,
    maxChildren: 6,
  },
  venues: {
    ceremony: {
      name: 'Chiesa dei S. Pietro e Paolo',
      address: 'Arcellasco, Erba (CO)',
      coords: [45.8165545, 9.2366759],
      parking: [
        { coords: [45.81665, 9.236981], spaces: 25 },
        { coords: [45.816037, 9.237865], spaces: 30 },
        { coords: [45.814766, 9.240703], spaces: 50 },
      ],
    },
    reception: {
      name: 'Villa Mattioli',
      // TODO: confirm the street address with the villa
      address: 'Lesmo (MB)',
      coords: [45.6354254, 9.3029579],
      parking: [{ coords: [45.634332, 9.304739], inside: true, shuttle: true, walkMeters: 200 }],
    },
  } satisfies Record<VenueId, Venue>,
  /** Timeline of the day, in order. Add entries here and their text and icon in Day.tsx. */
  schedule: [
    { id: 'ceremony', time: '10:30', venue: 'ceremony' },
    { id: 'reception', time: '13:00', venue: 'reception' },
    { id: 'dance', time: '19:00', venue: 'reception' },
    { id: 'end', time: '23:00', venue: 'reception' },
  ] satisfies { id: EventId; time: string; venue: VenueId }[],
  /** Approximate road distances, used in the FAQ (Milan = Milano Centrale station, the handiest starting point) */
  travel: {
    milanCentraleKm: 25,
    milanCentraleMinutes: 35,
    monzaKm: 9,
    churchToVillaKm: 26,
    churchToVillaMinutes: 35,
  },
  /** Suggested hotels (FAQ "Where can I stay?"): large, well-known hotels; links open Google Maps */
  hotels: [
    { name: 'Cosmo Hotel Torri', town: 'Vimercate', area: 'near' },
    { name: 'Best Western Plus BorgoLecco Hotel', town: 'Arcore', area: 'near' },
    { name: 'Hotel de la Ville', town: 'Monza', area: 'monza' },
    { name: 'Hyatt Centric Milan Centrale', town: 'Milano', area: 'milan' },
    { name: 'Excelsior Hotel Gallia', town: 'Milano', area: 'milan' },
    { name: 'B&B Hotel Milano Central Station', town: 'Milano', area: 'milan' },
  ] satisfies { name: string; town: string; area: HotelArea }[],
  /** Shared album where guests view, pick and upload their photos */
  photosCloudUrl: 'TODO',
} as const
