import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, Suspense } from 'react'
import Header from './Header'
import Footer from './Footer'

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-cream">
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-ink/50 text-sm font-body">Loading…</p>
      </div>
    </div>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Scroll to top or scroll to hash target on navigation
  useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '')
      let attempts = 0
      const tryScroll = () => {
        const target = document.getElementById(elementId)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        } else if (attempts < 6) {
          attempts++
          setTimeout(tryScroll, 100)
        }
      }
      const timer = setTimeout(tryScroll, 100)
      return () => clearTimeout(timer)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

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
