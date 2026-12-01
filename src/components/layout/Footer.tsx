import { Link } from 'react-router-dom'
import { Instagram, MessageCircle, ArrowUp, Globe } from 'lucide-react'
import { site } from '@/content/site'
import { social } from '@/content/social'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Guruji', to: '/guruji' },
  { label: 'What We Do', to: '/programs' },
  { label: 'Students', to: '/students' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Sammelan 2027', to: '/sammelan' },
  { label: 'Contact', to: '/contact' },
]

const socialLinks = [
  { icon: Instagram, href: social.instagram, label: 'Instagram' },
  { icon: MessageCircle, href: social.whatsapp, label: 'WhatsApp' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy-dark text-cream/80 relative overflow-hidden">
      {/* Faint mandala */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/images/logo/logo-transparent.png"
          alt=""
          className="w-[600px] h-[600px] object-contain opacity-[0.03] animate-spin-slow"
          aria-hidden="true"
        />
      </div>

      <div className="container-narrow relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Logo & description */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3.5 mb-4">
              <img
                src="/images/logo/logo-transparent.png"
                alt="Taal Chakra logo"
                className="w-14 h-14 rounded-full border border-peach/30 object-cover shadow-sm"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = 'none'
                }}
              />
              <div>
                <span className="font-devanagari text-peach text-2xl font-bold block">
                  {site.nameDevanagari}
                </span>
                <span className="text-cream/60 text-xs tracking-widest uppercase font-body block mt-0.5">
                  संगीत संस्था · Siolim, Goa
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-md text-cream/60">
              {site.footerLine}
            </p>
            <p className="mt-3 text-xs text-cream/40">{site.registrationLine}</p>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h3 className="text-peach font-heading text-lg mb-4">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-cream/60 hover:text-peach transition-colors link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Col 3: Contact & social */}
          <div>
            <h3 className="text-peach font-heading text-lg mb-4">Get in Touch</h3>
            <address className="not-italic text-sm space-y-2 text-cream/60">
              <p>{site.contact.address}</p>
              <p>
                <a
                  href={`tel:+91${site.contact.phone}`}
                  className="hover:text-peach transition-colors"
                >
                  +91 {site.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-peach transition-colors"
                >
                  {site.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-peach transition-colors inline-flex items-center gap-1.5 text-xs text-peach/90 font-medium pt-1"
                >
                  <Instagram size={14} className="text-peach" />
                  <span>@taalchakragoa</span>
                </a>
              </p>
            </address>

            <div className="flex gap-3 mt-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-cream/50 hover:text-peach hover:border-peach transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar: Committee info & copyright */}
        <div className="mt-10 sm:mt-14 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-cream/40 text-center sm:text-left space-y-1">
            <p className="break-words leading-relaxed">
              Committee:{' '}
              {site.committee
                .filter((m) => Boolean(m.name))
                .slice(0, 3)
                .map((m) => `${m.name} (${m.role})`)
                .join(' · ')}
            </p>
            <p className="mt-1">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-cream/40 hover:text-peach transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>

        {/* Developer Watermark / Credits */}
        <div className="mt-6 pt-5 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/45">
          <p className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <span>Designed &amp; Developed by</span>
            <a
              href="https://www.vedanshdhargalkar.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-peach/90 hover:text-peach font-semibold underline underline-offset-4 decoration-peach/40 hover:decoration-peach transition-colors"
            >
              Vedansh Dhargalkar
            </a>
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.vedanshdhargalkar.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-peach transition-colors flex items-center gap-1.5 font-medium"
              aria-label="Vedansh Dhargalkar Portfolio"
            >
              <Globe size={13} className="text-peach/80" />
              <span>Portfolio</span>
            </a>
            <span className="text-cream/20">•</span>
            <a
              href="https://www.instagram.com/_vedxnsh.05_/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-peach transition-colors flex items-center gap-1.5 font-medium"
              aria-label="Vedansh Dhargalkar Instagram"
            >
              <Instagram size={13} className="text-peach/80" />
              <span>@_vedxnsh.05_</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
