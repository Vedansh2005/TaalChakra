import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, Suspense } from 'react'
import Header from './Header'
import Footer from './Footer'

function PageLoader() {
  return (
    // full-screen so the footer stays below the fold while a page chunk loads (avoids CLS)
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-ink/50 text-sm font-body">Loading…</p>
      </div>
    </div>
  )
}

export default function Layout() {
  const { hash, key } = useLocation()

  // Scroll to top or to the hash target on every navigation; keyed on `key` so re-clicking the current link scrolls too
  useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '')
      let attempts = 0
      let timer: ReturnType<typeof setTimeout>
      const tryScroll = () => {
        const target = document.getElementById(elementId)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        } else if (attempts < 6) {
          attempts++
          timer = setTimeout(tryScroll, 100)
        }
      }
      timer = setTimeout(tryScroll, 100)
      return () => clearTimeout(timer)
    } else {
      // instant: the CSS smooth scroll gets cancelled by the re-render on same-page clicks
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [key, hash])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
