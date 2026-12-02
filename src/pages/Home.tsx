import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Music, Sparkles, ArrowRight } from 'lucide-react'
import { Reveal, Button, SectionHeading, SafeImage } from '@/components/ui'
import {
  TablaIcon,
  TanpuraIcon,
  HarmoniumIcon,
  GhungrooIcon,
} from '@/components/ui/InstrumentIcons'
import { useInView, useCounter } from '@/hooks'
import { site } from '@/content/site'
import { guruji } from '@/content/guruji'
import { sammelan } from '@/content/sammelan'
import { baithakDetails, sammelansOrganized } from '@/content/programs'
import { getCalendarUrl } from '@/utils/seo'

// ── Gallery images for the photo strip ───────────────────────
import gv1 from '@/assets/gallery/guru-vandana-01.jpg'
import baithak1 from '@/assets/gallery/baithak-01.jpg'
import event1 from '@/assets/gallery/event-01.jpg'
import gv2 from '@/assets/gallery/guru-vandana-02.jpg'
import perf1 from '@/assets/gallery/performance-01.jpg'
import perf2 from '@/assets/gallery/performance-02.webp'
import event2 from '@/assets/gallery/event-02.webp'

const galleryImages = [
  { src: gv1, alt: 'Guru Vandana celebration' },
  { src: baithak1, alt: 'Monthly baithak performance' },
  { src: event1, alt: 'Taal Chakra event' },
  { src: gv2, alt: 'Guru Vandana group performance' },
  { src: perf1, alt: 'Student performance' },
  { src: perf2, alt: 'All Goa Tabla Solo Competition grand finale' },
  { src: event2, alt: 'Guruvarya Shri Tukaram Bitye Govekar shishya parivar' },
  ...baithakDetails.photos.map((src) => ({ src, alt: 'Taal Chakra masik sabha' })),
]

// ── Stat counter sub-component ───────────────────────────────
function StatItem({
  value,
  suffix,
  label,
  labelMarathi,
  inView,
}: {
  value: number
  suffix: string
  label: string
  labelMarathi?: string
  inView: boolean
}) {
  const count = useCounter(value, 2000, inView)

  return (
    <div className="text-center px-3 sm:px-4 py-4 sm:py-6 border-r border-cream/10 even:border-r-0 md:even:border-r md:last:border-r-0">
      <p className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-peach">
        {count}
        {suffix}
      </p>
      {labelMarathi && (
        <p className="font-devanagari text-xs text-gold mt-1 font-medium">
          {labelMarathi}
        </p>
      )}
      <p className="mt-1 text-xs md:text-sm font-body text-cream/70 tracking-wider uppercase font-medium">
        {label}
      </p>
    </div>
  )
}

// ── Hero headline words animation ────────────────────────────
const heroWords = 'Carrying Indian classical music to the next generation'.split(' ')

const wordContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const wordChild = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const statsView = useInView({ threshold: 0.3 })

  return (
    <div>
      {/* ─────────────────────────────────────────────────────────
          1. HERO SECTION
      ───────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[560px] max-h-[900px] flex items-center justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Parallax background image */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroImageY }}>
          <SafeImage
            src="/images/hero/inauguration.jpg"
            alt="Taal Chakra Sangeet Saunstha inauguration"
            className="w-full h-[125%] object-cover"
            loading="eager"
          />
        </motion.div>

        {/* Navy Overlay */}
        <div className="absolute inset-0 z-[1] bg-[#0c1a2b]/80" />

        {/* Slowly rotating official circular logo motif in background - transparent PNG */}
        <motion.div
          className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
        >
          <img
            src="/images/logo/logo-transparent.png"
            alt=""
            aria-hidden="true"
            className="w-[85vw] max-w-[660px] opacity-[0.06] object-contain filter drop-shadow-[0_0_15px_rgba(235,187,146,0.15)]"
          />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-center px-5 max-w-4xl pt-20 sm:pt-24"
          style={{ opacity: heroOpacity }}
        >
          {/* Devanagari Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-peach/10 border border-peach/30 backdrop-blur-xs mb-4 sm:mb-6 shadow-sm max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-peach animate-ping flex-shrink-0" />
            <span className="font-devanagari text-peach text-xs sm:text-sm font-semibold tracking-wide truncate">
              ताल चक्र संगीत संस्था · शिवोली, गोवा
            </span>
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-cream leading-[1.12]"
            variants={wordContainer}
            initial="hidden"
            animate="visible"
          >
            {heroWords.map((word, i) => (
              <motion.span
                key={i}
                variants={wordChild}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Marathi classical quote below title */}
          <motion.p
            className="mt-3 sm:mt-4 font-devanagari text-peach/90 text-lg sm:text-xl md:text-2xl tracking-wide font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            "नाद, ताल आणि लयीचे अविरत चक्र"
          </motion.p>

          <motion.p
            className="mt-4 text-base sm:text-lg text-cream/75 font-body max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {site.shortDescription}
          </motion.p>

          {/* CTA Buttons: Scrolling directly leads to About / Our Story */}
          <motion.div
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <Button to="/sammelan" variant="primary" size="lg">
              Sammelan 2027
            </Button>
            <Button to="#about" variant="outline" size="lg">
              Our Story · संस्था परिचय
            </Button>
            <Button to="/about" variant="ghost" size="lg" className="text-cream hover:text-peach">
              Learn More →
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator pointing down into About section */}
        <a
          href="#about"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer"
          aria-label="Scroll to About Section"
        >
          <span className="text-[10px] tracking-widest uppercase text-cream/50 mb-1 font-body group-hover:text-peach transition-colors">
            Our Story ↓
          </span>
          <div className="w-5 h-8 rounded-full border border-cream/30 group-hover:border-peach flex items-start justify-center p-1 transition-colors">
            <motion.div
              className="w-1 h-2 rounded-full bg-peach"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </a>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. ABOUT / THE STORY SO FAR (FIRST SECTION ON SCROLL)
      ───────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="bg-navy-dark section-padding relative overflow-hidden scroll-mt-14"
        aria-label="About Taal Chakra"
      >
        <div className="container-narrow relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <div className="heading-line mx-auto mb-4 bg-peach" />
              <span className="text-xs uppercase tracking-widest text-peach font-bold block mb-2 font-body">
                संस्था परिचय · The Story So Far
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-cream leading-tight">
                Roots in Siolim, Devoted to Classical Music
              </h2>
              <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl font-heading text-cream/90 leading-relaxed italic">
                "{site.about.paragraphs[0]}"
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 text-base sm:text-lg font-body text-cream/75 leading-relaxed">
                {site.about.paragraphs[1]}
              </p>
              <p className="mt-4 text-base sm:text-lg font-body text-cream/75 leading-relaxed">
                {site.about.paragraphs[2]}
              </p>
            </Reveal>

            {/* 4 Pillars with Indian Classical Instrument icons */}
            <Reveal delay={0.25}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-10 border-t border-cream/10">
                <div className="flex flex-col items-center p-3 rounded-sm bg-navy/50 border border-cream/10">
                  <TanpuraIcon size={26} className="text-peach mb-2" />
                  <span className="font-devanagari text-cream font-medium text-base">गायन</span>
                  <span className="text-[11px] text-gold/80 font-body uppercase tracking-wider">Vocal</span>
                </div>
                <div className="flex flex-col items-center p-3 rounded-sm bg-navy/50 border border-cream/10">
                  <TablaIcon size={26} className="text-peach mb-2" />
                  <span className="font-devanagari text-cream font-medium text-base">वादन</span>
                  <span className="text-[11px] text-gold/80 font-body uppercase tracking-wider">Tabla Solo</span>
                </div>
                <div className="flex flex-col items-center p-3 rounded-sm bg-navy/50 border border-cream/10">
                  <HarmoniumIcon size={26} className="text-peach mb-2" />
                  <span className="font-devanagari text-cream font-medium text-base">संवादिनी</span>
                  <span className="text-[11px] text-gold/80 font-body uppercase tracking-wider">Harmonium</span>
                </div>
                <div className="flex flex-col items-center p-3 rounded-sm bg-navy/50 border border-cream/10">
                  <GhungrooIcon size={26} className="text-peach mb-2" />
                  <span className="font-devanagari text-cream font-medium text-base">नृत्य</span>
                  <span className="text-[11px] text-gold/80 font-body uppercase tracking-wider">Kathak</span>
                </div>
              </div>
            </Reveal>

            {/* Core Objectives Overview */}
            <Reveal delay={0.35}>
              <div className="mt-12 text-left bg-navy/60 border border-cream/15 p-6 sm:p-8 rounded-sm">
                <h3 className="font-devanagari text-lg text-peach font-bold mb-4 flex items-center gap-2">
                  <Sparkles size={18} className="text-peach" /> मुख्य उद्दिष्टे (Core Objectives)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {site.about.objectives.map((obj, oIdx) => (
                    <div key={oIdx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-peach/20 text-peach flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {oIdx + 1}
                      </span>
                      <p className="text-sm text-cream/80 font-body">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-cream/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-cream/50 font-body">
                    {site.registrationLine}
                  </span>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-peach hover:text-cream font-semibold transition-colors"
                  >
                    View Timeline & Committee <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. GURUJI PROFILE (20+ YEARS EXPERIENCE IN MENTORING)
      ───────────────────────────────────────────────────────── */}
      <section className="bg-cream section-padding border-t border-navy/5" aria-label="About Guruji">
        <div className="container-narrow">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            {/* Guruji Photo */}
            <div className="md:col-span-5">
              <Reveal direction="left">
                <div className="relative overflow-hidden rounded-sm p-3 bg-white border border-navy/10 shadow-md">
                  <div className="aspect-[3/4] overflow-hidden rounded-xs bg-navy/5">
                    <SafeImage
                      src={guruji.photo}
                      alt={guruji.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-3 text-center bg-blue-grey/40 mt-2 rounded-xs">
                    <p className="font-devanagari text-navy text-base font-bold">
                      श्री. तुकाराम बितये गोवेकर
                    </p>
                    <p className="text-xs text-gold uppercase tracking-widest font-semibold mt-0.5 font-body">
                      Guru & Founder · गुरुवर्य
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Guruji Biography with 20+ Years Mentoring Update */}
            <div className="md:col-span-7 space-y-6">
              <Reveal direction="right" delay={0.1}>
                <span className="text-xs font-body text-gold uppercase tracking-widest font-semibold block mb-1">
                  Master Vocalist & Tabla Exponent
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-semibold text-navy leading-snug">
                  {guruji.name}
                </h2>
                <div className="inline-block px-3 py-1 bg-peach/15 border border-gold/30 rounded-xs text-navy font-devanagari font-bold text-sm mt-1">
                  २०+ वर्षांचा अध्यापन व रियाझ अनुभव · 20+ Years Mentoring Experience
                </div>

                <div className="space-y-4 text-base sm:text-lg font-body text-ink/80 leading-relaxed pt-2">
                  <p>{guruji.bio[0]}</p>
                  <p>{guruji.bio[1]}</p>
                  <p className="text-navy font-medium italic border-l-2 border-gold pl-4 py-1 bg-blue-grey/30">
                    "{guruji.bio[2]}"
                  </p>
                </div>

                {/* Key Numbers */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-navy/10">
                  <div>
                    <span className="text-3xl sm:text-4xl font-heading font-bold text-navy block">
                      20+
                    </span>
                    <span className="text-xs font-body text-ink/65 uppercase tracking-wider block mt-0.5">
                      Years Mentoring
                    </span>
                  </div>
                  <div>
                    <span className="text-3xl sm:text-4xl font-heading font-bold text-navy block">
                      200+
                    </span>
                    <span className="text-xs font-body text-ink/65 uppercase tracking-wider block mt-0.5">
                      Students Guided
                    </span>
                  </div>
                  <div>
                    <span className="text-3xl sm:text-4xl font-heading font-bold text-navy block">
                      100%
                    </span>
                    <span className="text-xs font-body text-ink/65 uppercase tracking-wider block mt-0.5">
                      Free Teaching
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/guruji"
                    className="inline-flex items-center gap-1.5 text-base font-body font-semibold text-navy hover:text-gold transition-colors underline underline-offset-4 decoration-gold/60 group"
                  >
                    Read Guruji's full profile & musical journey{' '}
                    <span className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. BAITHAKS SHOWCASE (मासिक संगीत बैठका)
      ───────────────────────────────────────────────────────── */}
      <section
        id="baithaks"
        className="section-padding bg-blue-grey/30 relative scroll-mt-16 border-t border-navy/5"
        aria-label="Monthly Baithaks"
      >
        <div className="container-narrow">
          <SectionHeading
            title="Monthly Baithaks"
            subtitle="The living heartbeat of Taal Chakra: intimate acoustic riyaz at disciples' homes across Goa."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-12">
            {/* Visual showcase */}
            <div className="lg:col-span-6">
              <Reveal direction="left">
                <div className="relative p-2.5 bg-white border border-navy/15 rounded-sm shadow-md">
                  <div className="overflow-hidden aspect-[4/3] rounded-xs bg-navy/5 relative">
                    <SafeImage
                      src={baithakDetails.image}
                      alt="Taal Chakra Baithak"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-navy/90 text-peach px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-xs backdrop-blur-xs">
                      मासिक बैठक #३५+
                    </div>
                  </div>
                  <div className="p-3 bg-blue-grey/40 mt-2 rounded-xs flex items-center justify-between text-xs text-ink/75 font-body">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Music size={14} className="text-gold" />
                      Vocal · Tabla · Harmonium
                    </span>
                    <span className="font-devanagari text-navy font-semibold">
                      अखंड परंपरा
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Description & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal direction="right">
                <span className="text-xs uppercase tracking-widest text-gold font-semibold font-body">
                  Acoustic Sanctum
                </span>
                <h3 className="text-3xl font-heading font-semibold text-navy mt-1">
                  {baithakDetails.titleMarathi}
                </h3>
                <p className="mt-3 text-ink/80 text-base sm:text-lg leading-relaxed font-body">
                  {baithakDetails.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {baithakDetails.highlights.map((h, i) => (
                    <div key={i} className="p-4 bg-white border border-navy/10 rounded-sm">
                      <h4 className="font-devanagari font-semibold text-navy text-sm">
                        {h.titleMarathi}
                      </h4>
                      <p className="font-body text-xs text-ink/70 mt-1 leading-normal">
                        {h.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Baithak Stats */}
                <div className="flex flex-wrap gap-6 pt-6 border-t border-navy/10 mt-6">
                  {baithakDetails.stats.map((s, idx) => (
                    <div key={idx}>
                      <span className="text-2xl sm:text-3xl font-heading font-bold text-navy block">
                        {s.value}
                      </span>
                      <span className="text-xs font-body text-ink/65 uppercase tracking-wider block">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/programs#baithaks"
                    className="inline-flex items-center gap-2 text-sm font-body font-semibold text-navy hover:text-gold transition-colors underline underline-offset-4 decoration-gold/60"
                  >
                    Explore our baithak format & disciples →
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. SAMMELANS & PROGRAMS ORGANIZED
      ───────────────────────────────────────────────────────── */}
      <section
        id="sammelans"
        className="section-padding bg-cream relative scroll-mt-16 border-t border-navy/5"
        aria-label="Sammelans and Programs"
      >
        <div className="container-narrow">
          <SectionHeading
            title="Sammelans & Programs Organized"
            subtitle="Landmark classical music festivals, annual Guru Vandana gatherings, and masterclasses."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {sammelansOrganized.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <div className="bg-white border border-navy/10 rounded-sm overflow-hidden shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col h-full group">
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy/5">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-navy text-peach px-2.5 py-1 text-xs font-semibold rounded-xs">
                      {item.badge}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-cream/95 text-navy font-devanagari px-2.5 py-0.5 text-xs font-semibold rounded-xs shadow-xs">
                      {item.yearOrFrequency}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="font-devanagari text-xs text-gold font-bold block mb-1">
                        {item.titleMarathi}
                      </span>
                      <h3 className="font-heading font-semibold text-2xl text-navy group-hover:text-gold transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ink/60 font-body flex items-center gap-1.5 mt-1.5 mb-3">
                        <MapPin size={13} className="text-gold" /> {item.venue}
                      </p>
                      <p className="text-sm text-ink/80 font-body leading-relaxed">
                        {item.description[0]}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-navy/5 pt-3">
                        {item.highlights.map((h, hIdx) => (
                          <li
                            key={hIdx}
                            className="text-xs text-ink/70 font-body flex items-center gap-2"
                          >
                            <span className="text-gold font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-navy/10 flex items-center justify-between">
                      {item.id === 'sammelan-2027' ? (
                        <Button to="/sammelan" variant="secondary" size="sm">
                          Explore Sammelan 2027 →
                        </Button>
                      ) : (
                        <Link
                          to="/programs"
                          className="text-xs font-body font-semibold text-navy hover:text-gold transition-colors underline underline-offset-4 decoration-gold/60"
                        >
                          View Program Details →
                        </Link>
                      )}
                      <span className="text-[11px] uppercase tracking-wider text-ink/50 font-medium">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. STATS STRIP
      ───────────────────────────────────────────────────────── */}
      <section
        className="bg-navy py-16 md:py-20 border-t-4 border-peach/30"
        aria-label="Statistics"
        ref={statsView.ref}
      >
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
            {site.stats.map((stat, i) => {
              const marathiLabels = ['शिष्य संख्या', 'अखंड बैठका', 'गुरुवंदना वर्ष', 'दीक्षित शिष्य']
              return (
                <StatItem
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  labelMarathi={marathiLabels[i]}
                  inView={statsView.inView}
                />
              )
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. SAMMELAN 2027 BANNER
      ───────────────────────────────────────────────────────── */}
      <section
        className="relative bg-navy-dark section-padding overflow-hidden"
        aria-label="Sammelan 2027"
      >
        <div className="container-narrow relative z-10 text-center max-w-3xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-peach/15 text-peach border border-peach/30 rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles size={14} /> Grand Gathering · महासंगीत सोहळा
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream leading-tight">
              {sammelan.title}
            </h2>
            <p className="font-devanagari text-peach text-2xl mt-2 font-medium">
              ३ जानेवारी २०२७ · कला अकादमी, गोवा
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-6 space-y-2">
              <p className="text-base sm:text-lg font-body text-cream/80">
                {sammelan.date} · {sammelan.time}
              </p>
              <p className="text-sm sm:text-base font-body text-cream/60">
                {sammelan.venue}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/sammelan" variant="primary" size="lg">
                View Sammelan 2027 Details
              </Button>
              <Button href={getCalendarUrl()} variant="outline" size="lg">
                <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
                Add to Calendar
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. PHOTO STRIP
      ───────────────────────────────────────────────────────── */}
      <section className="bg-cream py-12 md:py-16" aria-label="Photo gallery">
        <Reveal>
          <div className="px-4 md:px-8">
            <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-72 md:w-80 lg:w-96 snap-center"
                >
                  <div className="overflow-hidden rounded-sm border border-navy/10 shadow-sm bg-white p-1.5">
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-56 md:h-64 object-cover hover:scale-[1.03] transition-transform duration-700 rounded-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─────────────────────────────────────────────────────────
          9. CONTACT CTA
      ───────────────────────────────────────────────────────── */}
      <section className="bg-navy-dark section-padding" aria-label="Contact us">
        <div className="container-narrow max-w-2xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-cream">
              Let's talk · संपर्क साधा
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base sm:text-lg font-body text-cream/70 leading-relaxed">
              Whether you want to learn, attend our monthly baithaks, collaborate, sponsor the 2027 Sammelan, or simply connect — we would love to hear from you.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary" size="lg">
                Get in Touch
              </Button>
              <Button
                href={`https://wa.me/${site.contact.whatsapp}`}
                variant="outline"
                size="lg"
              >
                WhatsApp Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
