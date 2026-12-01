import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone, MessageCircle, Instagram } from 'lucide-react'
import { site } from '@/content/site'
import { social } from '@/content/social'
import Button from '@/components/ui/Button'

interface NavLinkItem {
  label: string
  labelMarathi: string
  to: string
}

const navLinks: NavLinkItem[] = [
  { label: 'Home', labelMarathi: 'मुखपृष्ठ', to: '/' },
  { label: 'About', labelMarathi: 'परिचय', to: '/about' },
  { label: 'Guruji', labelMarathi: 'गुरुवर्य', to: '/guruji' },
  { label: 'Baithaks', labelMarathi: 'बैठका', to: '/#baithaks' },
  { label: 'Sammelans', labelMarathi: 'संमेलने', to: '/#sammelans' },
  { label: 'What We Do', labelMarathi: 'उपक्रम', to: '/programs' },
  { label: 'Students', labelMarathi: 'शिष्य', to: '/students' },
  { label: 'Gallery', labelMarathi: 'छायाचित्रे', to: '/gallery' },
  { label: 'Sammelan 2027', labelMarathi: '२०२७', to: '/sammelan' },
  { label: 'Contact', labelMarathi: 'संपर्क', to: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }, [])

  // Close menu on route or hash changes
  useEffect(() => {
    closeMenu()
  }, [location.pathname, location.hash, closeMenu])

  // Prevent background scroll while menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, closeMenu])

  // Universal navigation handler for mobile links
  const handleMobileNav = (to: string) => {
    // 1. Immediately close the drawer
    closeMenu()

    // 2. Perform smooth scroll or navigation
    if (to.includes('#')) {
      const [path, hash] = to.split('#')
      const targetPath = path || '/'
      const isCurrentPage = location.pathname === targetPath || (targetPath === '/' && location.pathname === '')

      if (isCurrentPage && hash) {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
          window.history.pushState(null, '', `#${hash}`)
          return
        }
      }
      navigate(to)
    } else {
      if (location.pathname === to) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate(to)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
  }

  // Desktop click handler for hash links
  const handleDesktopNavClick = (to: string, e: React.MouseEvent) => {
    if (to.includes('#')) {
      const [path, hash] = to.split('#')
      const isCurrentPage =
        !path || path === '' || path === location.pathname || (path === '/' && location.pathname === '/')

      if (isCurrentPage && hash) {
        e.preventDefault()
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
          window.history.pushState(null, '', `#${hash}`)
        }
      }
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-navy-dark/95 backdrop-blur-md shadow-md border-b border-cream/10 py-2.5'
            : 'bg-gradient-to-b from-navy-dark/95 via-navy-dark/60 to-transparent py-3 sm:py-4'
        }`}
      >
        <div className="container-narrow flex items-center justify-between">
          {/* Brand Link with clean Logo */}
          <Link
            to="/"
            onClick={(e) => handleDesktopNavClick('/', e)}
            className="flex items-center gap-2.5 sm:gap-3 group select-none flex-shrink-0"
            aria-label="Taal Chakra Home"
          >
            {/* Logo container */}
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div
                className={`rounded-full p-1 bg-navy-dark/80 border border-peach/50 shadow-sm transition-all duration-300 group-hover:border-peach flex items-center justify-center ${
                  scrolled ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12'
                }`}
              >
                <img
                  src="/images/logo/logo-transparent.png"
                  alt="Taal Chakra Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_3px_rgba(235,187,146,0.35)]"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement
                    el.onerror = null
                    el.src = '/images/logo/logo.png'
                  }}
                />
              </div>
            </div>

            {/* Typography text */}
            <div className="flex flex-col justify-center">
              <div className="flex items-baseline gap-2">
                <span className="font-devanagari text-peach text-lg sm:text-xl md:text-2xl font-bold leading-tight tracking-wide block drop-shadow-xs group-hover:text-peach/90 transition-colors">
                  {site.nameDevanagari}
                </span>
                <span className="hidden xl:inline-block font-devanagari text-cream/70 text-xs font-normal">
                  संगीत संस्था
                </span>
              </div>
              <span className="text-cream/75 text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase font-body block font-medium leading-none mt-0.5">
                Siolim, Goa · Reg. 149/2025
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (XL screens) */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.to ||
                (link.to.includes('#') &&
                  location.pathname === '/' &&
                  location.hash === link.to.replace('/', ''))

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={(e) => handleDesktopNavClick(link.to, e)}
                  className={`link-underline px-2.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-peach font-bold'
                      : 'text-cream/80 hover:text-peach'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Button
              to="/sammelan#sponsors"
              variant="outline"
              size="sm"
              className="ml-2.5 py-1.5 px-3.5 text-xs border-peach/70 hover:border-peach whitespace-nowrap"
            >
              Support Us
            </Button>
          </nav>

          {/* Medium Screen Sub-nav (lg) */}
          <div className="hidden lg:flex xl:hidden items-center gap-3">
            <Link
              to="/#baithaks"
              onClick={(e) => handleDesktopNavClick('/#baithaks', e)}
              className="text-xs text-cream/85 hover:text-peach transition-colors font-medium"
            >
              Baithaks
            </Link>
            <span className="text-cream/30">•</span>
            <Link
              to="/#sammelans"
              onClick={(e) => handleDesktopNavClick('/#sammelans', e)}
              className="text-xs text-cream/85 hover:text-peach transition-colors font-medium"
            >
              Sammelans
            </Link>
            <span className="text-cream/30">•</span>
            <Link
              to="/sammelan"
              className="text-xs text-peach hover:text-peach/80 transition-colors font-semibold"
            >
              2027 Event
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="text-cream p-1.5 ml-1 border border-cream/20 rounded-sm hover:border-peach cursor-pointer"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Mobile menu trigger button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-navy-dark/90 border border-peach/40 text-peach hover:bg-peach hover:text-navy active:scale-95 transition-all cursor-pointer shadow-sm flex-shrink-0"
            aria-label="Open menu"
          >
            <Menu size={20} />
            <span className="text-xs font-medium uppercase tracking-wider font-body">Menu</span>
          </button>
        </div>
      </header>

      {/* ── Mobile Full-Screen Drawer rendered via React Portal ── */}
      {menuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="mobile-nav-overlay"
            className="fixed inset-0 z-[9999] bg-[#0c1a2b] flex flex-col lg:hidden select-none"
            style={{ overscrollBehavior: 'contain' }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Top Bar of the Mobile Drawer */}
            <div className="h-16 px-4 sm:px-6 border-b border-cream/15 flex items-center justify-between flex-shrink-0 bg-navy-dark">
              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => handleMobileNav('/')}
              >
                <img
                  src="/images/logo/logo-transparent.png"
                  alt="Taal Chakra Logo"
                  className="w-10 h-10 rounded-full border border-peach/40 p-1 bg-navy/60 object-contain"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement
                    el.onerror = null
                    el.src = '/images/logo/logo.png'
                  }}
                />
                <div>
                  <div className="font-devanagari text-peach text-base font-bold leading-tight">
                    ताल चक्र संगीत संस्था
                  </div>
                  <div className="text-[10px] text-cream/60 uppercase tracking-widest font-body">
                    Siolim, Goa · Reg. 149/2025
                  </div>
                </div>
              </div>

              {/* Robust Close Button with guaranteed touch & click responsiveness */}
              <button
                type="button"
                onClick={closeMenu}
                onTouchEnd={(e) => {
                  e.preventDefault()
                  closeMenu()
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-peach/20 border border-peach/70 text-peach hover:bg-peach hover:text-navy active:bg-peach active:text-navy transition-colors text-xs font-body font-bold uppercase tracking-wider cursor-pointer shadow-md select-none touch-manipulation"
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X size={18} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
              <nav className="space-y-1.5" aria-label="Mobile menu options">
                {navLinks.map((link) => {
                  const isActive =
                    location.pathname === link.to ||
                    (link.to.includes('#') &&
                      location.pathname === '/' &&
                      location.hash === link.to.replace('/', ''))

                  return (
                    <button
                      key={link.to}
                      type="button"
                      onClick={() => handleMobileNav(link.to)}
                      onTouchEnd={(e) => {
                        e.preventDefault()
                        handleMobileNav(link.to)
                      }}
                      className={`w-full flex items-center justify-between py-3.5 px-3.5 rounded-sm text-left transition-colors cursor-pointer select-none touch-manipulation ${
                        isActive
                          ? 'bg-peach/20 text-peach font-bold border-l-4 border-peach'
                          : 'text-cream/90 hover:text-peach hover:bg-cream/5 active:bg-peach/15 border-b border-cream/5'
                      }`}
                    >
                      <span className="font-heading text-lg sm:text-xl tracking-wide">
                        {link.label}
                      </span>
                      <span
                        className={`font-devanagari text-xs px-2.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-peach text-navy font-bold shadow-xs'
                            : 'text-gold/90 bg-gold/15'
                        }`}
                      >
                        {link.labelMarathi}
                      </span>
                    </button>
                  )
                })}
              </nav>

              {/* Support Us Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleMobileNav('/sammelan#sponsors')}
                  onTouchEnd={(e) => {
                    e.preventDefault()
                    handleMobileNav('/sammelan#sponsors')
                  }}
                  className="w-full py-3 px-4 rounded-sm bg-peach text-navy hover:bg-peach/90 active:bg-peach/80 text-sm font-semibold tracking-wide uppercase transition-colors shadow-md text-center cursor-pointer select-none touch-manipulation block"
                >
                  Support Taal Chakra · प्रायोजक व्हा
                </button>
              </div>

              {/* Quick Contact & WhatsApp Actions */}
              <div className="pt-4 border-t border-cream/10 space-y-2.5">
                <div className="text-xs text-cream/50 uppercase tracking-widest font-body font-semibold">
                  Quick Connect
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={`tel:+91${site.contact.phone}`}
                    className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-sm bg-navy/60 border border-cream/15 text-cream/90 hover:text-peach hover:border-peach text-[11px] font-body font-medium transition-colors text-center"
                  >
                    <Phone size={15} className="text-peach" />
                    <span>Call Us</span>
                  </a>

                  <a
                    href={`https://wa.me/${site.contact.whatsapp}?text=Hello%20Taal%20Chakra`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-sm bg-emerald-900/40 border border-emerald-500/30 text-emerald-300 hover:text-emerald-200 text-[11px] font-body font-medium transition-colors text-center"
                  >
                    <MessageCircle size={15} className="text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-sm bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:text-rose-200 text-[11px] font-body font-medium transition-colors text-center"
                  >
                    <Instagram size={15} className="text-rose-400" />
                    <span>Instagram</span>
                  </a>
                </div>

                <div className="text-[11px] text-cream/40 pt-2 space-y-0.5 font-body">
                  <p>📍 {site.contact.address}</p>
                  <p>✉️ {site.contact.email}</p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
