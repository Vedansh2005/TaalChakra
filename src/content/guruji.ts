// Guruji's profile — edit text here.

export const guruji = {
  name: 'Shri Tukaram Bitye Govekar',
  title: 'Guru & Founder',
  photo: '/images/guruji/guruji-portrait.jpg',

  bio: [
    'Shri Tukaram Bitye Govekar is one of Goa\'s best-known vocalists and tabla players, with over 20+ years of experience in mentoring and teaching Indian classical music.',
    'He has mentored more than 200 students over the course of his career, guiding many of them to perform across Goa and beyond.',
    'He has guided Taal Chakra Sangeet Saunstha from the very beginning and teaches every student free of charge.',
  ],

  stats: [
    { value: '20+', label: 'Years of mentoring & teaching' },
    { value: '200+', label: 'Students mentored' },
  ],

  // ── Biodata ──
  facts: [
    { label: 'Born', value: '1985' },
    { label: 'Village', value: 'Gude, Siolim (शिवोली), Bardez, Goa' },
    { label: 'Qualification', value: 'Sangeet Visharad (Purna), Akhil Bharatiya Gandharva Mahavidyalaya' },
    { label: 'All India Radio', value: 'B-High grade artist' },
  ],

  summary:
    'Tabla player and music teacher with the Directorate of Art & Culture, Goa, currently teaching at St. Francis Xavier High School, Siolim. He learned tabla from the age of 6, trained for years under the late Pt. Maruti Kurdikar at Kala Academy Goa, and has been a disciple of Pt. Ramdas Palsule (Pune) since 2013. A Sangeet Visharad and an All India Radio B-High grade artist, he has accompanied eminent artists at major sammelans and teaches 40+ students free of charge.',

  gurus: [
    { name: 'Late Shri Manohar Kalangutkar', nameMarathi: 'कै. मनोहर कलंगुटकर', detail: 'First tabla lessons from the age of 6' },
    { name: 'Shri Ratnakar Shetgaonkar', nameMarathi: 'श्री रत्नाकर शेटगावकर', detail: '3 years at Bal Bhavan, Siolim' },
    { name: 'Late Pt. Maruti Kurdikar', nameMarathi: 'गुरुवर्य कै. पं. मारुती कुर्डीकर', detail: 'Kala Academy Goa and Swami Vivekananda Society, Panaji. Systematic training in tabla, with lessons in pakhawaj, until 2009' },
    { name: 'Pt. Ramdas Palsule (Pune)', nameMarathi: 'पं. रामदास पळसुले', detail: 'Internationally renowned tabla maestro. Advanced training since 2013' },
  ],

  teaching: [
    { period: '2005 – 2013', place: 'Music teacher, People’s High School, Camurlim, Bardez' },
    { period: '2014', place: 'Joined the Directorate of Art & Culture, Goa. Pragati High School, Verem and Govt. High School, Alto Porvorim' },
    { period: 'Present', place: 'Music teacher, St. Francis Xavier High School, Siolim' },
  ],

  highlights: [
    'Accompanied eminent vocalists and instrumentalists at many renowned sangeet sammelans',
    'Recorded an album of Ghumat aartis on Goa’s traditional ghumat, bringing pakhawaj bols into ghumat playing',
    'Performed in kathak and fusion presentations at the international G-20 programme in Goa',
    'Teaches 40+ students free of charge',
  ],

  quote: {
    text: 'अजून ही मला तबला कळाला नाही आहे, अजूनही प्रयत्न चालू आहे.',
    translation: 'Even today, I have not fully understood the tabla. The effort continues.',
    attribution: '— Shri Tukaram Bitye Govekar',
  },
} as const
