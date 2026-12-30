// Programs, Baithaks, and Sammelans organized by Taal Chakra Sangeet Saunstha

export const baithakDetails = {
  title: 'Monthly Baithaks',
  subtitle: 'Intimate monthly performances at disciples’ homes across Goa',
  intro:
    'A cornerstone of Taal Chakra’s tradition is our monthly baithak. Every month, disciples and music lovers gather at a different student\'s home, where 4 to 5 student artists perform vocal and instrumental solos. The tradition began with our first baithak on 7 February 2021.',
  highlights: [
    {
      title: '35+ Baithaks Held',
      desc: 'An unbroken monthly continuum hosted across Goan villages and towns.',
    },
    {
      title: '4–5 Artists Per Session',
      desc: 'Disciples perform with each other on tabla, harmonium, and vocal.',
    },
    {
      title: 'Riyaz & Rasik Sabha',
      desc: 'Close interaction with knowledgeable elders and listeners builds genuine stage poise.',
    },
    {
      title: 'Home-to-Home Legacy',
      desc: 'Transforming family living rooms into sanctums of classical sangeet.',
    },
  ],
  image: '/images/baithaks/baithak-performance.jpg',
  photos: [
    // first baithak, 7 Feb 2021
    ...[10, 11].map((n) => `/images/baithaks/baithak-${n}.webp`),
    ...[2, 3, 4, 5, 6].map((n) => `/images/baithaks/baithak-0${n}.jpg`),
    ...[7, 8, 9].map((n) => `/images/baithaks/baithak-0${n}.webp`),
  ],
  stats: [
    { value: '35+', label: 'Baithaks Completed' },
    { value: '4–5', label: 'Artists per Baithak' },
    { value: '2021', label: 'Running Since' },
  ],
}

// ── 2. Dedicated Sammelans & Festivals Organized ───────────────
export interface SammelanEvent {
  id: string
  title: string
  yearOrFrequency: string
  venue: string
  tagline: string
  description: string[]
  image: string
  badge: string
  stats?: { value: string; label: string }[]
  highlights: string[]
}

export const sammelansOrganized: SammelanEvent[] = [
  {
    id: 'sammelan-2027',
    title: 'NAADPARVA',
    yearOrFrequency: '3 Jan 2027',
    venue: 'Black Box, Kala Academy, Panaji, Goa',
    tagline: 'A full-day congregation of 23 maestros and disciples under one roof',
    description: [
      'The flagship festival taking Goan classical talent to a grand auditorium stage. Featuring vocal recitals, tabla solos, harmonium jugalbandi, and classical dance.',
      'Designed specifically so young disciples share the spotlight directly with senior invited maestros before hundreds of rasikas.',
    ],
    image: '/images/events/sammelan-2027-tabla.jpg',
    badge: 'Flagship Event',
    stats: [
      { value: '23', label: 'Performing Artists' },
      { value: '11', label: 'Hours (10 AM – 9 PM)' },
      { value: '5', label: 'Art Forms' },
    ],
    highlights: [
      'A celebration of Indian classical music for rasikas of all ages',
      'Young disciples share the stage with senior and invited artists',
      'A day of music that brings the whole Taal Chakra family together',
    ],
  },
  {
    id: 'guru-vandana-annual',
    title: 'Guru Vandana',
    yearOrFrequency: 'Every Guru Purnima · 8+ Years',
    venue: 'Cultural halls across Goa',
    tagline: 'An annual day of continuous offering to Guruji Shri Tukaram Bitye Govekar',
    description: [
      'Celebrated continuously every Guru Purnima for over 8 years. Over 20 distinct solo and group performances take place throughout the day.',
      'Every single disciple — from the youngest beginner to advanced accompanists — prepares an arpan (musical offering) on tabla, vocal, or harmonium.',
    ],
    image: '/images/guru-vandana/guru-vandana-group-1.jpg',
    badge: 'Annual Tradition',
    stats: [
      { value: '8+', label: 'Years Running' },
      { value: '~20', label: 'Performances in One Day' },
      { value: '100%', label: 'Student Disciples' },
    ],
    highlights: [
      'A heartfelt tribute to Guruji from all his disciples',
      'Every disciple offers their art in gratitude to the guru',
      'A celebration of the guru–shishya parampara and Guruji’s blessings',
    ],
  },
]
