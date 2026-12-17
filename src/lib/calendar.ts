import { parseDate } from './format.ts'

interface CalendarEvent {
  title: string
  description: string
  location: string
}

const pad = (n: number) => String(n).padStart(2, '0')
const dayStamp = (date: Date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`

/** All-day event on the wedding date (end time is not known yet). */
const days = (iso: string): [string, string] | null => {
  const start = parseDate(iso)
  if (!start) return null
  const end = new Date(start)
  end.setDate(end.getDate() + 1)
  return [dayStamp(start), dayStamp(end)]
}

export const googleCalendarUrl = (iso: string, event: CalendarEvent): string | null => {
  const range = days(iso)
  if (!range) return null
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: range.join('/'),
    details: event.description,
    location: event.location,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const escape = (value: string) => value.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export const icsDataUrl = (iso: string, event: CalendarEvent): string | null => {
  const range = days(iso)
  if (!range) return null
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wedding//EN',
    'BEGIN:VEVENT',
    `UID:wedding-${range[0]}@daniele-nicol`,
    `DTSTAMP:${range[0]}T000000Z`,
    `DTSTART;VALUE=DATE:${range[0]}`,
    `DTEND;VALUE=DATE:${range[1]}`,
    `SUMMARY:${escape(event.title)}`,
    `DESCRIPTION:${escape(event.description)}`,
    `LOCATION:${escape(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
}
