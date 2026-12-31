// Meritorious students — edit bios and add photos here.

export interface Student {
  id: string
  name: string
  photo: string
  achievements: string[]
  bio: string
}

export const students: Student[] = [
  {
    id: 'dattaraj-chari',
    name: 'Dattaraj Chari',
    photo: '/images/students/dattaraj-chari.jpg',
    achievements: ['Best Tabla Accompanist — drama competitions in Goa and Maharashtra'],
    bio: 'Accomplished disciple of Taalchakra with extensive stage performance and accompanist experience.',
  },
  {
    id: 'aditya-tari',
    name: 'Aditya Tari',
    photo: '/images/students/aditya-tari.jpg',
    achievements: ['Best Tabla Accompanist — drama competitions in Goa and Maharashtra'],
    bio: 'Dedicated disciple representing Taalchakra in state and regional music platforms.',
  },
  {
    id: 'govind-naik',
    name: 'Govind Naik',
    photo: '/images/students/govind-naik.jpg',
    achievements: ['Merit performer in classical music events across Goa and outside'],
    bio: 'Talented student known for rhythmic precision and musical accompaniment.',
  },
  {
    id: 'shailesh-shirodkar',
    name: 'Shailesh Shirodkar',
    photo: '/images/students/shailesh-shirodkar.jpg',
    achievements: ['Merit performer in music events in Goa and outside'],
    bio: 'Passionate practitioner and active stage performer of classical tabla.',
  },
  {
    id: 'bhise-gawas',
    name: 'Bhise Gawas',
    photo: '/images/students/bhise-gawas.jpg',
    achievements: ['Merit performer in music events in Goa and outside'],
    bio: 'Dedicated disciple undergoing rigorous training under Shri Tukaram Bitye Govekar.',
  },
  {
    id: 'ninad-ajarekar',
    name: 'Ninad Ajarekar',
    photo: '/images/students/ninad-ajarekar.jpg',
    achievements: ['Merit performer in music events in Goa and outside'],
    bio: 'Committed young artist performing across regional classical concerts.',
  },
  {
    id: 'saideep-shetgaonkar',
    name: 'Saideep Shetgaonkar',
    photo: '/images/students/saideep-shetgaonkar.jpg',
    achievements: ['Merit performer in music events in Goa and outside'],
    bio: 'Skilled student with consistent stage presence and accompaniment prowess.',
  },
  {
    id: 'mahadev-gawas',
    name: 'Mahadev Gawas',
    photo: '/images/students/mahadev-gawas.jpg',
    achievements: ['Merit performer in youth music platforms and cultural assemblies'],
    bio: 'Promising young disciple mastering traditional Farukhabad repertoire.',
  },
  {
    id: 'chaitanya-gawas',
    name: 'Chaitanya Gawas',
    photo: '/images/students/chaitanya-gawas.jpg',
    achievements: ['Merit performer in music events in Goa and outside'],
    bio: 'Dedicated disciple and active tabla performer on classical stages.',
  },
]
