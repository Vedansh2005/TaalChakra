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
    'Show the diversity of classical music — vocal, tabla, harmonium, songs, and dance.',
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

  // Set to false to hide exact sponsorship amounts on the website
  showSponsorshipAmounts: true,

  sponsorship: {
    intro:
      'NAADPARVA is made possible by the support of sponsors. Here are some of the ways you can support it, and we are happy to adjust them to suit you.',
    // Put the real PDF in public/docs/ and set e.g. '/docs/proposal.pdf'; the download button stays hidden while this is empty
    proposalPdf: '',
    categories: [
      {
        title: 'Title Sponsor',
        amount: '₹50,000',
        benefits:
          'Recognition as the principal sponsor, with your company name and logo on the main stage backdrop, banners, posters and key publicity. Mention in digital publicity and event announcements, and an opportunity for a representative to address the gathering, subject to the schedule.',
        example: '“NAADPARVA 2027, presented by [Sponsor].”',
      },
      {
        title: 'Co-Sponsor',
        amount: '₹30,000',
        benefits:
          'Recognition as Co-Sponsor, with your company name and logo on selected publicity, banners and backdrop. Mention in announcements and social media, and the option of a small display desk at the venue, subject to space and approval.',
        example: '“NAADPARVA 2027, co-sponsored by [Sponsor].”',
      },
      {
        title: 'Associate / Supporting Sponsor',
        amount: '₹20,000',
        benefits:
          'Company name or logo on selected promotional material, with an acknowledgement during the Sammelan and in our thank-you note after the event.',
        example: '',
      },
      {
        title: 'Refreshment / Hospitality Partner',
        amount: '₹15,000',
        benefits:
          'Support towards lunch and refreshments for artists, volunteers and guests, in cash or in kind. Recognised as the official Refreshment / Hospitality Partner on selected material and announcements.',
        example: '“Refreshments supported by [Sponsor].”',
      },
      {
        title: 'Publicity / Media Partner',
        amount: '₹10,000',
        benefits:
          'Support through publicity, printing, media coverage or promotional services. Recognised as the official Publicity / Media Partner on selected material and announcements.',
        example: '',
      },
      {
        title: 'Individual Event / Expense Sponsor',
        amount: '₹5,000',
        benefits:
          'You may also support a specific part of the Sammelan. Recognised as official sponsors in banners and other publicity materials.',
        example: '',
      },
    ],
    customNote:
      'All amounts are proposed contributions. Branding, on-stage acknowledgements and display arrangements will be coordinated with you, and contributions can be made in cash or through bank transfer.',
  },
} as const
