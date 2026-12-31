import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal, SafeImage } from '@/components/ui'
import { useGalleryImages } from '@/hooks'
import { galleryCategories } from '@/content/gallery'
import type { GalleryCategory } from '@/content/gallery'

function Gallery() {
  const images = useGalleryImages()
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter((img) => img.category === activeCategory)

  // A filter appears once it has at least one photo
  const visibleCategories = galleryCategories.filter(
    (cat) => cat.id === 'all' || images.some((img) => img.category === cat.id),
  )

  const isLightboxOpen = lightboxIndex !== null

  /* ───────── Lightbox navigation ───────── */

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null,
    )
  }, [filteredImages.length])

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filteredImages.length : null,
    )
  }, [filteredImages.length])

  /* ───────── Keyboard handler ───────── */

  useEffect(() => {
    if (!isLightboxOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case 'Escape':
          closeLightbox()
          break
        case 'ArrowLeft':
          goToPrev()
          break
        case 'ArrowRight':
          goToNext()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, closeLightbox, goToPrev, goToNext])

  /* ───────── Lock body scroll when lightbox open ───────── */

  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isLightboxOpen])

  /* ───────── Helpers ───────── */

  function formatAltText(filename: string): string {
    // guru-vandana-01.jpg → "Guru Vandana 1"
    return filename
      .replace(/\.[^/.]+$/, '')
      .replace(/[-_]0*/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }

  return (
    <div>
      {/* ═══════════ PAGE HEADER ═══════════ */}
      <section className="bg-navy-dark py-24 md:py-32 pt-28 sm:pt-32">
        <div className="container-narrow text-center">
          <Reveal>
            <div className="heading-line mb-4 mx-auto" />
            <h1 className="text-display font-heading font-medium tracking-tight text-cream">Gallery</h1>
            <p className="mt-3 text-lg max-w-2xl mx-auto text-cream/70">
              Glimpses of baithaks, performances, and annual celebrations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ FILTER BAR + GRID ═══════════ */}
      <section className="section-padding bg-cream">
        <div className="container-narrow">
          {/* Filter bar */}
          <div className="mb-10 -mx-4 px-4 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2 sm:gap-3 sm:justify-center min-w-max">
              {visibleCategories.map((cat) => {
                const isActive = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id)
                      setLightboxIndex(null)
                    }}
                    className={`
                      px-5 py-2 rounded-full font-body text-sm font-semibold tracking-wide
                      uppercase transition-colors duration-300 whitespace-nowrap
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach
                      ${
                        isActive
                          ? 'bg-peach text-navy-dark'
                          : 'bg-navy-dark/10 text-ink/60 hover:text-navy-dark hover:bg-navy-dark/20'
                      }
                    `}
                    aria-pressed={isActive}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Masonry grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="mb-4 break-inside-avoid"
                >
                  <button
                    onClick={() => setLightboxIndex(index)}
                    className="
                      group block w-full overflow-hidden rounded-xl
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-peach focus-visible:ring-offset-2
                      focus-visible:ring-offset-cream
                    "
                    aria-label={`View ${formatAltText(image.filename)}`}
                  >
                    <SafeImage
                      src={image.src}
                      alt={formatAltText(image.filename)}
                      className="
                        w-full h-auto rounded-xl
                        transition-transform duration-500 ease-out
                        group-hover:scale-[1.02]
                      "
                    />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filteredImages.length === 0 && (
            <p className="text-center font-body text-ink/60 py-16 text-lg">
              No images found in this category.
            </p>
          )}
        </div>
      </section>

      {/* ═══════════ LIGHTBOX ═══════════ */}
      <AnimatePresence>
        {isLightboxOpen && lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="
              fixed inset-0 z-50 flex items-center justify-center
              bg-navy-dark/90 backdrop-blur-md
            "
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              autoFocus
              className="
                absolute top-4 right-4 z-10 p-2 rounded-full
                text-cream/80 hover:text-cream bg-navy-dark/40
                hover:bg-navy-dark/60 transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach
              "
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev button */}
            {filteredImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrev()
                }}
                className="
                  absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10
                  p-2 rounded-full text-cream/80 hover:text-cream
                  bg-navy-dark/40 hover:bg-navy-dark/60
                  transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach
                "
                aria-label="Previous image"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
            )}

            {/* Image */}
            <motion.div
              key={filteredImages[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-w-[90vw] max-h-[85vh] px-4 sm:px-12 md:px-20"
              onClick={(e) => e.stopPropagation()}
            >
              <SafeImage
                src={filteredImages[lightboxIndex].src}
                alt={formatAltText(filteredImages[lightboxIndex].filename)}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </motion.div>

            {/* Next button */}
            {filteredImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToNext()
                }}
                className="
                  absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10
                  p-2 rounded-full text-cream/80 hover:text-cream
                  bg-navy-dark/40 hover:bg-navy-dark/60
                  transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach
                "
                aria-label="Next image"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            )}

            {/* Image counter */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-body text-sm text-cream/60">
              {lightboxIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
