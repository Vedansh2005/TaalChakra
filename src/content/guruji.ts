// Guruji's profile — edit text here.

export const guruji = {
  name: 'Shri Tukaram Bitye Govekar',
  title: 'Guru & Founder',
  photo: '/images/guruji/guruji-portrait.jpg',

  bio: [
    'Shri Tukaram Bitye Govekar is one of Goa\'s best-known tabla players, with over 20+ years of experience in performing and teaching tabla.',
    'He has mentored more than 100 students over the course of his career, guiding many of them to perform across Goa and beyond.',
    'He has guided Taal Chakra Sangeet Saunstha from the very beginning, imparting tabla education as selfless seva and nurturing young talent.',
  ],

  stats: [
    { value: '20+', label: 'Years of mentoring & teaching' },
    { value: '100+', label: 'Students mentored' },
  ],

  // ── Biodata ──
  facts: [
    { label: 'Born', value: '1985' },
    { label: 'Village', value: 'Gude, Siolim, Bardez, Goa' },
    { label: 'Qualification', value: 'Sangeet Visharad (Purna), Akhil Bharatiya Gandharva Mahavidyalaya' },
    { label: 'All India Radio', value: 'B-High grade artist' },
  ],

  summary:
    'Tabla player and music teacher with the Directorate of Art & Culture, Goa, currently teaching at St. Francis Xavier High School. He started his musical journey at the age of 6, trained for years under the late Pt. Maruti Kurdikar at Kala Academy Goa, and has been a disciple of Pt. Ramdas Palsule (Pune) since 2013. A Sangeet Visharad and an All India Radio B-High grade artist, he has accompanied eminent artists at major sammelans and imparts tabla education to 40+ students as selfless seva.',

  // ── Our Inspiration: "short" shows on Home, "bio" on the Guruji page ──
  inspiration: [
    {
      name: 'Pandit Ramdas Palsule',
      role: 'Tabla Maestro, Pune',
      photo: '/images/guruji/ramdas-palsule.webp',
      photoPosition: 'object-top',
      short:
        'A renowned tabla maestro from Pune and a disciple of Taalyogi Pt. Suresh Talwalkar. Our Guruji has been learning from him since 2013, and that learning reaches every student of Taal Chakra.',
      bio: [
        'Pandit Ramdas Palsule is a renowned tabla maestro from Pune and a disciple of Taalyogi Pt. Suresh Talwalkar. An A grade artist of All India Radio and Doordarshan, he trained as a mechanical engineer before choosing a life in music.',
        'He is known for his solo playing and has accompanied many of the great names of Indian classical music, including Pt. Jasraj, Pt. Shivkumar Sharma, Pt. Hariprasad Chaurasia and Pt. Birju Maharaj. He is also a dedicated teacher: a Guru at the Lalit Kala Kendra, University of Pune, and a founding member of Avartan Gurukul.',
      ],
      inspires:
        'Shri Tukaram Bitye Govekar has been his disciple since 2013. Even as a teacher, our Guruji remains a student, and that is the example Taal Chakra follows.',
    },
    {
      name: 'Late Pandit Maruti Venkatesh Kurdikar',
      role: 'Tabla Guru, Goa',
      photo: '/images/guruji/maruti-kurdikar.webp',
      photoPosition: 'object-bottom',
      short:
        'The guru who gave our Guruji years of systematic tabla training at Kala Academy Goa. The foundation he laid lives on in the way tabla is taught at Taal Chakra.',
      bio: [
        'Late Pandit Maruti Venkatesh Kurdikar taught our Guruji at Kala Academy Goa and at the Swami Vivekananda Society, Panaji.',
        'Under him, Shri Tukaram Bitye Govekar received systematic training in tabla, along with lessons in pakhawaj, until 2009.',
      ],
      inspires:
        'The foundation he laid lives on in our Guruji’s playing and teaching, and is passed on to the students of Taal Chakra today.',
    },
  ],

  gurus: [
    { name: 'Late Shri Manohar Kalangutkar', detail: 'First tabla lessons from the age of 6' },
    { name: 'Shri Ratnakar Shetgaonkar', detail: '3 years at Bal Bhavan, Siolim' },
    { name: 'Late Pt. Maruti Kurdikar', detail: 'Kala Academy Goa and Swami Vivekananda Society, Panaji. Systematic training in tabla, with lessons in pakhawaj, until 2009' },
    { name: 'Pt. Ramdas Palsule (Pune)', detail: 'Internationally renowned tabla maestro. Advanced training since 2013' },
  ],

  teaching: [
    { period: '2005 – 2013', place: 'Music teacher, People’s High School, Camurlim, Bardez' },
    { period: '2014', place: 'Music teacher, Directorate of Art & Culture, Goa. Pragati High School, Verem and Govt. High School, Alto Porvorim' },
    { period: 'Present', place: 'Music teacher, Directorate of Art & Culture, Goa. St. Francis Xavier High School, Siolim' },
  ],

  highlights: [
    'Accompanied eminent vocalists and instrumentalists at many renowned sangeet sammelans',
    'Recorded an album of Ghumat aartis on Goa’s traditional ghumat, bringing pakhawaj bols into ghumat playing',
    'Performed in kathak and fusion presentations at the international G-20 programme in Goa',
    'Imparts tabla education as selfless seva to 40+ students, nurturing young talent and keeping the tradition alive',
  ],

  quote: {
    text: 'Even today, I have not fully understood the tabla. The effort continues.',
    attribution: '— Shri Tukaram Bitye Govekar',
  },
} as const
