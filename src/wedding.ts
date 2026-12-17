// Facts shared by every language. Unknown values stay 'TODO'.
// Public repo: never put phone numbers, IBAN or guest names here.
// The IBAN comes from VITE_IBAN at build time (see docs/setup.md).

export type VenueId = 'ceremony' | 'reception'
export type EventId = 'ceremony' | 'reception' | 'dance' | 'end'
export type RsvpMode = 'form' | 'external'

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
}

export interface Venue extends Place {
  parking: ParkingSpot[]
}

export interface Photo {
  src: string
  width: number
  height: number
}

export const wedding = {
  partners: ['Daniele', 'Nicol'],
  monogram: 'D & N',
  /** Ceremony start, ISO with offset (drives the countdown and calendar) */
  date: '2027-10-09T10:30:00+02:00',
  /** Example photos from Unsplash (see docs/setup.md): replace with your own, under 300 KB */
  photos: {
    hero: { src: 'images/example-hero.jpg', width: 1920, height: 1280 },
    story: [
      { src: 'images/example-story-1.jpg', width: 1040, height: 1300 },
      { src: 'images/example-story-2.jpg', width: 1400, height: 933 },
    ],
  } satisfies { hero: Photo; story: Photo[] },
  rsvp: {
    /** YYYY-MM-DD */
    deadline: 'TODO',
    /** 'form': the form on this site (answers go to Google Sheets). 'external': a button to externalUrl (e.g. the RSVP page of your matrimonio.com wedding site). */
    mode: 'form' as RsvpMode,
    /** Google Apps Script web app URL (see docs/setup.md) */
    endpoint: 'TODO',
    externalUrl: 'TODO',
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
      mapQuery: 'Villa Mattioli, Lesmo',
      parking: [{ coords: [45.634332, 9.304739] }],
    },
  } satisfies Record<VenueId, Venue>,
  /** Timeline of the day, in order. Add entries here and their text and icon in Day.tsx. */
  schedule: [
    { id: 'ceremony', time: '10:30', venue: 'ceremony' },
    { id: 'reception', time: '13:00', venue: 'reception' },
    { id: 'dance', time: '19:00', venue: 'reception' },
    { id: 'end', time: '23:00', venue: 'reception' },
  ] satisfies { id: EventId; time: string; venue: VenueId }[],
} as const
