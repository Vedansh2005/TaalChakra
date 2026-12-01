// Gallery settings — the gallery auto-loads images from public/images/gallery.
// Just drop files into that folder. Name them with a category prefix:
//   workshop-01.jpg, baithak-01.jpg, guru-vandana-01.jpg, performance-01.jpg, event-01.jpg
// The category is derived from the filename prefix.

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'baithak', label: 'Baithaks' },
  { id: 'guru-vandana', label: 'Guru Vandana' },
  { id: 'performance', label: 'Performances' },
  { id: 'event', label: 'Events' },
] as const

export type GalleryCategory = (typeof galleryCategories)[number]['id']
