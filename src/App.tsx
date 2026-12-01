import { lazy, useCallback, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { IntroAnimation } from '@/components/intro'
import { useIntroSeen } from '@/hooks'
import { getOrganizationLD, getSammelanEventLD } from '@/utils/seo'

// Lazy-loaded pages
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Guruji = lazy(() => import('@/pages/Guruji'))
const Programs = lazy(() => import('@/pages/Programs'))
const Students = lazy(() => import('@/pages/Students'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Sammelan = lazy(() => import('@/pages/Sammelan'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  const { seen, markSeen } = useIntroSeen()
  const handleIntroComplete = useCallback(() => markSeen(), [markSeen])

  // Inject JSON-LD
  useEffect(() => {
    const orgScript = document.createElement('script')
    orgScript.type = 'application/ld+json'
    orgScript.textContent = JSON.stringify(getOrganizationLD())
    document.head.appendChild(orgScript)

    const eventScript = document.createElement('script')
    eventScript.type = 'application/ld+json'
    eventScript.textContent = JSON.stringify(getSammelanEventLD())
    document.head.appendChild(eventScript)

    return () => {
      document.head.removeChild(orgScript)
      document.head.removeChild(eventScript)
    }
  }, [])

  return (
    <>
      {!seen && <IntroAnimation onComplete={handleIntroComplete} />}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/guruji" element={<Guruji />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/students" element={<Students />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/sammelan" element={<Sammelan />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
