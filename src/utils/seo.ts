// JSON-LD structured data

import { site } from '@/content/site'
import { sammelan } from '@/content/sammelan'

export function getOrganizationLD() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: typeof window !== 'undefined' ? window.location.origin : '',
    description: site.shortDescription,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Siolim',
      addressRegion: 'Goa',
      addressCountry: 'IN',
    },
    telephone: `+91${site.contact.phone}`,
    email: site.contact.email,
  }
}

export function getSammelanEventLD() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: sammelan.title,
    startDate: `${sammelan.dateISO}T10:00:00+05:30`,
    endDate: `${sammelan.dateISO}T21:00:00+05:30`,
    location: {
      '@type': 'Place',
      name: sammelan.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Panaji',
        addressRegion: 'Goa',
        addressCountry: 'IN',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: site.name,
    },
    description: sammelan.purpose.join(' '),
  }
}

// Generate calendar URL for Google Calendar
export function getCalendarUrl() {
  const title = encodeURIComponent(sammelan.title)
  const details = encodeURIComponent(sammelan.purpose.join(' '))
  const location = encodeURIComponent(sammelan.venue)
  const day = sammelan.dateISO.replace(/-/g, '')
  const start = `${day}T043000Z` // 10:00 AM IST = 04:30 UTC
  const end = `${day}T153000Z` // 9:00 PM IST = 15:30 UTC
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`
}
