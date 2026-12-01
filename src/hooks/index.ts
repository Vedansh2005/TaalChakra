import { useState, useEffect, useRef, useCallback } from 'react'

// ── Scroll direction ─────────────────────────────────────────
export function useScrollDirection() {
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('up')
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let lastY = window.scrollY
    const handler = () => {
      const y = window.scrollY
      setScrollY(y)
      if (Math.abs(y - lastY) > 5) {
        setScrollDir(y > lastY ? 'down' : 'up')
        lastY = y
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return { scrollDir, scrollY }
}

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

// ── Reduced motion preference ────────────────────────────────
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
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
    const modules = import.meta.glob<string>('../../public/images/gallery/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    })

    const imgs: GalleryImage[] = Object.keys(modules).map((path) => {
      const filename = path.split('/').pop() || ''
      const src = modules[path] || path.replace(/^.*\/public/, '')
      // Derive category from filename prefix (e.g., "guru-vandana-01.jpg" → "guru-vandana")
      const match = filename.match(/^([a-z-]+?)(?:-\d+)?\.\w+$/i)
      const category = match ? match[1].toLowerCase() : 'event'
      return { src, category, filename }
    })

    setImages(imgs)
  }, [])

  return images
}
