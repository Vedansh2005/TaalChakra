import { useState, useEffect, useRef, useCallback } from 'react'

// ── Intersection observer for reveal animations ──────────────
export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.15, ...options },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return { ref, inView }
}

// ── Animated counter ─────────────────────────────────────────
export function useCounter(end: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, end, duration])

  return count
}

// ── Session-based intro flag ─────────────────────────────────
export function useIntroSeen() {
  const [seen, setSeen] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search)
        if (params.get('intro') === '1' || params.get('intro') === 'true') {
          return false
        }
        // This page plays its own opening; don't run two in a row
        if (window.location.pathname === '/sammelan') return true
      }
      return sessionStorage.getItem('tc-intro-seen') === '1'
    } catch {
      return false
    }
  })

  const markSeen = useCallback(() => {
    setSeen(true)
    try {
      sessionStorage.setItem('tc-intro-seen', '1')
    } catch {}
  }, [])

  return { seen, markSeen }
}

// ── Gallery image loader ─────────────────────────────────────
export interface GalleryImage {
  src: string
  category: string
  filename: string
}

export function useGalleryImages(): GalleryImage[] {
  const [images, setImages] = useState<GalleryImage[]>([])

  useEffect(() => {
    const modules = import.meta.glob<string>('../assets/gallery/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    })

    const imgs: GalleryImage[] = Object.keys(modules).map((path) => {
      const filename = path.split('/').pop() || ''
      const src = modules[path]
      // Derive category from filename prefix (e.g., "guru-vandana-01.jpg" → "guru-vandana")
      const match = filename.match(/^([a-z-]+?)(?:-\d+)?\.\w+$/i)
      const category = match ? match[1].toLowerCase() : 'event'
      return { src, category, filename }
    })

    setImages(imgs)
  }, [])

  return images
}
