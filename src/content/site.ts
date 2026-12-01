// Site-wide content — edit text here, the website updates automatically.

export const site = {
  name: 'Taal Chakra Sangeet Saunstha',
  nameDevanagari: 'ताल चक्र',
  tagline: 'Carrying Indian classical music forward',
  shortDescription:
    'An Indian classical music group from Siolim, Goa — tabla, vocal, harmonium, and dance.',
  registrationLine:
    'Registered under the Department of Art and Culture, Government of Goa. Reg. No. 149/Goa/2025.',

  // About
  about: {
    headline: 'The story so far',
    paragraphs: [
      'Taal Chakra Sangeet Saunstha began with a simple idea: that Indian classical music deserves to be heard, learned, and carried forward by the next generation.',
      'Based in Guddem, Siolim, Goa, our group brings together 30 to 40 students who study tabla, vocal music, harmonium, and dance under the guidance of Shri Tukaram Bitye Govekar.',
      'We believe in teaching with care, knowing each student well, and giving young musicians a stage to perform, learn from one another, and grow in confidence.',
      'Through workshops, monthly baithaks, the annual Guru Vandana, and performances across Goa and beyond, we work to show how rich and diverse Indian classical music truly is.',
    ],
    objectives: [
      'Carry Indian classical music to the next level',
      'Teach students with care and understand them as individuals',
      'Show the diversity of Indian classical music — vocal, tabla, harmonium, songs, and dance',
      'Give young musicians a stage to perform and grow',
    ],
    // Edit this when you know the founding year
    foundingYear: '2020',
    timeline: [
      { year: '2020', label: 'Founded in Siolim, Goa' },
      { year: '2025', label: 'Registered under the Dept. of Art and Culture, Government of Goa' },
      { year: '2027', label: 'First Sangeet Sammelan at Kala Academy' },
    ],
  },

  // Managing Committee (Official 7 Members as per Government of Goa Registration)
  committee: [
    { name: 'Chaitanya Prakash Gawas', role: 'President', roleMarathi: 'अध्यक्ष' },
    { name: 'Preetam Rama Dhuri', role: 'Secretary', roleMarathi: 'सचिव' },
    { name: 'Abhijit Vasant Chari', role: 'Treasurer', roleMarathi: 'खजिनदार' },
    { name: 'Bhise Nilkanth Gawas', role: 'Member', roleMarathi: 'सदस्य' },
    { name: 'Vedansh Sandeep Dhargalkar', role: 'Member', roleMarathi: 'सदस्य' },
    { name: 'Saideep Gunaji Shetgaonkar', role: 'Member', roleMarathi: 'सदस्य' },
    { name: 'Ganapati alias Omkar Purushottam Prabhu', role: 'Member', roleMarathi: 'सदस्य' },
  ],

  // Contact
  contact: {
    phone: '9130754175',
    email: 'taalchakra149@gmail.com',
    address: 'Guddem, Siolim, Goa',
    whatsapp: '919130754175',
    instagram: 'https://www.instagram.com/taalchakragoa?knvt=MW0zMHl2ZGVqMnZxbA==',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3843.5!2d73.78!3d15.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSiolim%2C+Goa!5e0!3m2!1sen!2sin!4v1',
  },

  // Stats shown on the homepage — only real numbers
  stats: [
    { value: 30, suffix: '+', label: 'Students' },
    { value: 35, suffix: '+', label: 'Baithaks held' },
    { value: 5, suffix: '', label: 'Years of Guru Vandana' },
    { value: 200, suffix: '+', label: 'Students mentored by Guruji' },
  ],

  // Footer
  footerLine:
    'Taal Chakra Sangeet Saunstha is an Indian classical music group from Siolim, Goa, dedicated to teaching and performing tabla, vocal, harmonium, and dance.',
} as const
