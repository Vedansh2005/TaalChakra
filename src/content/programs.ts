// Programs, Baithaks, and Sammelans organized by Taal Chakra Sangeet Saunstha

export interface Program {
  id: string
  title: string
  titleMarathi?: string
  subtitle?: string
  description: string[]
  image: string
  stats?: { value: string; label: string; labelMarathi?: string }[]
  featured?: boolean
}

// ── 1. Dedicated Baithaks Content ──────────────────────────────
export const baithakDetails = {
  title: 'Monthly Baithaks',
  titleMarathi: 'मासिक संगीत बैठक परंपरा',
  subtitle: 'Intimate acoustic sessions at disciples’ homes across Goa',
  intro:
    'A cornerstone of Taal Chakra’s tradition is our monthly baithak. Every month, disciples and music lovers gather at a different student\'s home. Without artificial amplification or stage barriers, 4 to 5 artists present vocal, tabla solo, and harmonium lehra in the purest acoustic environment.',
  highlights: [
    {
      title: '35+ Baithaks Held',
      titleMarathi: '३५+ अखंड बैठका',
      desc: 'An unbroken monthly continuum hosted across Goan villages and towns.',
    },
    {
      title: '4–5 Artists Per Session',
      titleMarathi: '४-५ कलाकारांची साथसंगत',
      desc: 'Disciples accompany each other on tabla, harmonium, and vocal.',
    },
    {
      title: 'Acoustic Riyaz & Rasik Sabha',
      titleMarathi: 'नैसर्गिक रियाझ आणि रसिक संवाद',
      desc: 'Close interaction with knowledgeable elders and listeners builds genuine stage poise.',
    },
    {
      title: 'Home-to-Home Legacy',
      titleMarathi: 'घरोघरी संगीताचा जागर',
      desc: 'Transforming family living rooms into sanctums of classical sangeet.',
    },
  ],
  image: '/images/baithaks/baithak-performance.jpg',
  stats: [
    { value: '35+', label: 'Baithaks Completed', labelMarathi: 'बैठका संपन्न' },
    { value: '4–5', label: 'Artists per Baithak', labelMarathi: 'कलाकार प्रति बैठक' },
    { value: '100%', label: 'Acoustic & Pure', labelMarathi: 'नैसर्गिक व विनामूल्य' },
  ],
}

// ── 2. Dedicated Sammelans & Festivals Organized ───────────────
export interface SammelanEvent {
  id: string
  title: string
  titleMarathi: string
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
    title: 'Taal Chakra Sangeet Sammelan 2027',
    titleMarathi: 'ताल चक्र संगीत संमेलन २०२७',
    yearOrFrequency: '3 Jan 2027',
    venue: 'Black Box, Kala Academy, Panaji, Goa',
    tagline: 'A full-day congregation of 21 maestros and disciples under one roof',
    description: [
      'The flagship festival taking Goan classical talent to a grand auditorium stage. Featuring vocal recitals, tabla solos, harmonium jugalbandi, and classical dance.',
      'Designed specifically so young disciples share the spotlight directly with senior invited maestros before hundreds of rasikas.',
    ],
    image: '/images/events/sammelan-2027-tabla.jpg',
    badge: 'Flagship Event',
    stats: [
      { value: '21', label: 'Performing Artists' },
      { value: '11', label: 'Hours (10 AM – 9 PM)' },
      { value: '5', label: 'Art Forms' },
    ],
    highlights: [
      '21 Accomplished & Rising Artists',
      'Vocal, Tabla Solo, Harmonium, Classical Dance',
      'Hosted at Goa\'s premier cultural landmark: Kala Academy',
    ],
  },
  {
    id: 'guru-vandana-annual',
    title: 'Annual Guru Vandana Mahotsav',
    titleMarathi: 'वार्षिक गुरुवंदना महोत्सव',
    yearOrFrequency: 'Every Guru Purnima · 5+ Years',
    venue: 'Siolim & Cultural Halls, Goa',
    tagline: 'An annual day of continuous offering to Guruji Shri Tukaram Bitye Govekar',
    description: [
      'Celebrated continuously every Guru Purnima for over 5 years. Over 20 distinct solo and group performances take place throughout the day.',
      'Every single disciple — from the youngest beginner to advanced accompanists — prepares an arpan (musical offering) on tabla, vocal, or harmonium.',
    ],
    image: '/images/guru-vandana/guru-vandana-group-1.jpg',
    badge: 'Annual Tradition',
    stats: [
      { value: '5+', label: 'Years Running' },
      { value: '~20', label: 'Performances in One Day' },
      { value: '100%', label: 'Student Disciples' },
    ],
    highlights: [
      'Day-long musical arpan to Guruji',
      'Solo tabla presentations, stuti, and choral vandana',
      'Community feast (prasad) and blessings',
    ],
  },
  {
    id: 'statewide-competitions',
    title: 'State & Inter-State Concert Delegations',
    titleMarathi: 'राज्यस्तरीय व राष्ट्रीय संगीत मंच',
    yearOrFrequency: 'Ongoing Throughout the Year',
    venue: 'Venues Across Goa & Maharashtra',
    tagline: 'Disciples winning accolades in classical sangeet and natak competitions',
    description: [
      'Taal Chakra students regularly represent Goa at celebrated Sangeet Natak and classical music tournaments, consistently winning "Best Accompanist" and top prize honours.',
    ],
    image: '/images/performances/stage-performance.jpg',
    badge: 'Excellence',
    stats: [
      { value: 'Goa & MH', label: 'Circuit' },
      { value: 'Multiple', label: 'Gold & Best Accompanist Awards' },
    ],
    highlights: [
      'Best Tabla Accompanist trophies in drama festivals',
      'Solo stage concerts in Pune, Mumbai, and Goa',
    ],
  },
]

// ── 3. General Programs list for existing references ───────────
export const programs: Program[] = [
  {
    id: 'baithaks',
    title: 'Monthly Baithaks',
    titleMarathi: 'मासिक संगीत बैठका',
    subtitle: 'Music in every home',
    description: [
      'Each month, we hold a baithak at a different student\'s home. Four to five artists come together to perform tabla, vocal, and harmonium in an authentic acoustic setting.',
      'We have held over 35 baithaks so far, and they continue as our most cherished monthly riyaz.',
    ],
    image: '/images/baithaks/baithak-performance.jpg',
    stats: [
      { value: '35+', label: 'Baithaks held', labelMarathi: 'बैठका संपन्न' },
      { value: '4–5', label: 'Artists each session', labelMarathi: 'कलाकार' },
    ],
  },
  {
    id: 'sammelans',
    title: 'Sammelans & Mahotsavs',
    titleMarathi: 'संगीत संमेलने व महोत्सव',
    subtitle: 'Large-scale festivals and cultural celebrations',
    description: [
      'From the grand Taal Chakra Sangeet Sammelan 2027 at Kala Academy to annual Guru Vandana festivals running 5+ years with 20+ performances each time.',
    ],
    image: '/images/hero/inauguration.jpg',
    featured: true,
    stats: [
      { value: '21', label: 'Artists at Sammelan', labelMarathi: 'कलाकार' },
      { value: '5+', label: 'Years of Guru Vandana', labelMarathi: 'वर्षे' },
    ],
  },
  {
    id: 'workshops',
    title: 'Workshops & Guidance',
    titleMarathi: 'कार्यशाळा व मार्गदर्शन',
    subtitle: 'Nurturing classical rhythm & technique',
    description: [
      'Taal Chakra organizes focused riyaz sessions and classical workshops where disciples deepen their grasp of peshkar, kaidas, relas, and layakaari under experienced guidance.',
    ],
    image: '/images/hero/inauguration.jpg',
  },
  {
    id: 'performances',
    title: 'Concerts & Competitions',
    titleMarathi: 'मंच सादरीकरण व यश',
    subtitle: 'On stage, across Goa and Maharashtra',
    description: [
      'Our students regularly perform at cultural events and drama competitions across Goa and Maharashtra, winning Best Accompanist and merit trophies.',
    ],
    image: '/images/performances/stage-performance.jpg',
  },
]
