// Site-wide content — edit text here, the website updates automatically.

export const site = {
  name: 'Taal Chakra Sangeet Saunstha',
  shortName: 'Taal Chakra',
  tagline: 'Carrying Indian classical music forward',
  shortDescription:
    'An Indian classical music saunstha from Goa.',
  registrationLine:
    'Registered under the Department of Art and Culture, Government of Goa. Reg. No. 149/Goa/2025.',

  // About
  about: {
    headline: 'The story so far',
    paragraphs: [
      'Taal Chakra Sangeet Saunstha began with a simple idea: that Indian classical music deserves to be heard, learned, and carried forward by the next generation.',
      'Based in Goa, our group brings together 40+ students who learn tabla under the guidance of Shri Tukaram Bitye Govekar.',
      'We believe in teaching by knowing each student well, and giving young musicians a stage to perform, learn from one another, and grow in confidence.',
      'Through workshops, monthly baithaks, the annual Guru Vandana, NAADPARVA, and performances across Goa and beyond, we work to show how rich and diverse Indian classical music truly is.',
    ],
    objectives: [
      'Carry Indian classical music to the next level',
      'Teach students with care and understand them as individuals',
      'Preserve the diversity of Indian classical music',
      'Give young musicians a stage to perform and grow',
    ],
    timeline: [
      {
        year: '2010',
        label: 'The Journey Begins',
        desc: 'Taal Chakra is founded under the guidance of Shri Tukaram Bitye Govekar, with a handful of devoted disciples.',
      },
      {
        year: '2019',
        label: 'Our First Guru Poornima',
        desc: 'Disciples come together to honour Guruji and celebrate the guru–shishya parampara.',
      },
      {
        year: '2021',
        label: 'The Baithak Tradition Is Born',
        desc: 'Our first monthly baithak is held on 7 February 2021, beginning an unbroken tradition of home concerts.',
      },
      {
        year: '2025',
        label: 'Officially Registered',
        desc: 'Recognised by the Department of Art and Culture, Government of Goa (Reg. No. 149/Goa/2025).',
      },
      {
        year: '2027',
        label: 'NAADPARVA, Our First Sammelan',
        desc: 'A full-day festival of Indian classical music at the Black Box, Kala Academy, Panaji.',
      },
    ],
  },

  // Managing Committee (Official 7 Members as per Government of Goa Registration)
  committee: [
    { name: 'Chaitanya Prakash Gawas', role: 'President', photo: '/images/committee/chaitanya.jpg' },
    { name: 'Preetam Rama Dhuri', role: 'Secretary', photo: '/images/committee/preetam.jpg' },
    { name: 'Abhijit Vasant Chari', role: 'Treasurer', photo: '/images/committee/abhijit.jpg' },
    { name: 'Bhise Nilkanth Gawas', role: 'Member', photo: '/images/committee/bhise.jpg' },
    { name: 'Vedansh Sandeep Dhargalkar', role: 'Member', photo: '/images/committee/vedansh.jpg' },
    { name: 'Saideep Gunaji Shetgaonkar', role: 'Member', photo: '/images/committee/saideep.jpg' },
    { name: 'Ganapati alias Omkar Purushottam Prabhu', role: 'Member', photo: '/images/committee/ganapati.jpg' },
  ],

  // Contact
  contact: {
    phone: '9130754175',
    email: 'taalchakra149@gmail.com',
    address: 'Guddem, Siolim, Goa',
    whatsapp: '919130754175',
    instagram: 'https://www.instagram.com/taalchakragoa?knvt=MW0zMHl2ZGVqMnZxbA==',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Siolim,+Goa&z=14&output=embed',
  },

  // Stats shown on the homepage — only real numbers
  stats: [
    { value: 40, suffix: '+', label: 'Students' },
    { value: 35, suffix: '+', label: 'Baithaks held' },
    { value: 8, suffix: '+', label: 'Years of Guru Vandana' },
    { value: 100, suffix: '+', label: 'Students mentored by Guruji' },
  ],

  // Footer
  footerLine:
    'Taal Chakra Sangeet Saunstha is an Indian classical music group from Goa, dedicated to teaching and performing tabla, vocal, harmonium, and dance.',
} as const
