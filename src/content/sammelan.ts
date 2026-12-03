// Sammelan 2027 — edit all event details here.

export const sammelan = {
  title: 'Taal Chakra Sangeet Sammelan',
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

  // Set to false to hide exact sponsorship amounts on the website
  showSponsorshipAmounts: true,

  sponsorship: {
    intro:
      'The Sangeet Sammelan is made possible by the support of sponsors. If you or your organisation would like to be part of this event, we would be glad to hear from you.',
    // Put the real PDF in public/docs/ and set e.g. '/docs/proposal.pdf'; the download button stays hidden while this is empty
    proposalPdf: '',
    categories: [
      {
        title: 'Title Sponsor',
        amount: '₹1,50,000',
        benefits: 'Prominent logo on backdrop, banners, posters, social media, and announcements',
      },
      {
        title: 'Co-Sponsor',
        amount: '₹75,000',
        benefits: 'Logo on backdrop, banners, posters, social media, and announcements',
      },
      {
        title: 'Associate Sponsor',
        amount: '₹35,000',
        benefits: 'Logo on banners, posters, social media, and announcements',
      },
      {
        title: 'Refreshment Partner',
        amount: '₹25,000',
        benefits: 'Logo on banners, social media, and announcements',
      },
      {
        title: 'Publicity / Media Partner',
        amount: '₹15,000',
        benefits: 'Logo on posters, social media, and announcements',
      },
    ],
    customNote:
      'You can also choose to support a specific item or need for the event. Get in touch and we will work it out together.',
  },
} as const
