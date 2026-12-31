// NAADPARVA 2027 — edit all event details here.

export const sammelan = {
  title: 'NAADPARVA',
  date: '3 January 2027',
  dateISO: '2027-01-03',
  time: '10:00 AM to 9:00 PM',
  venue: 'Black Box, Kala Academy, Goa',
  venueMapUrl:
    'https://maps.google.com/maps?q=Kala+Academy,+Campal,+Panaji,+Goa&z=16&output=embed',

  purpose: [
    'Take Indian classical music to a wider audience.',
    'Give young students a stage to perform beside senior and invited artists.',
    'Show the diversity of classical music — vocal, tabla, harmonium, and dance.',
  ],

  whoBenefits: [
    'Students who get to perform alongside experienced artists',
    'Music lovers who get to experience a full day of classical music',
    'The broader community, by keeping classical traditions alive and visible',
  ],

  // Posters in the slider, shown in this order
  posters: [
    { src: '/images/events/naadparva-poster-1.jpg', alt: 'NAADPARVA poster: Taal Chakra in collaboration with the Directorate of Art and Culture, Government of Goa. 3 January 2027, 10:00 AM onwards, Black Box, Kala Academy, Goa.' },
    { src: '/images/events/naadparva-poster-2.jpg', alt: 'Artists: Amisha Adkonkar and Anushri Koli (Bharatnatyam duet); Saideep Shetgaonkar, Ninad Ajarekar, Siddharaj Mhamal and Mahadev Gawas (tabla sahavaadan); Sonik Velingkar (flute); Gurudas Gaonkar (vocal); Shrirang Joglekar (harmonium); Hemant Joshi (tabla); Bhagyashree Deshpande (vocal).' },
    { src: '/images/events/naadparva-poster-3.jpg', alt: 'Accompanying artists: Tukaram Bitye Govekar, Govind Naik, Dattaraj Chari, Aditya Tari, Pavan Volvoikar, Shailesh Shirodkar, Shrirang Joglekar, Sujan Sawant, Akash Naik, Raj Kerkar, Soham Mhamal, Sagar Pednekar, Bhise Gawas. Compere: Paresh Naik.' },
  ],
} as const
