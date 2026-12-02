import { Reveal, SectionHeading, SafeImage, Button } from '@/components/ui'
import {
  TablaIcon,
  TanpuraIcon,
  HarmoniumIcon,
  GhungrooIcon,
} from '@/components/ui/InstrumentIcons'
import { baithakDetails, sammelansOrganized } from '@/content/programs'
import { MapPin, CheckCircle2 } from 'lucide-react'

export default function Programs() {
  return (
    <div className="bg-cream">
      {/* ── Page Header ── */}
      <section className="bg-navy-dark text-cream pt-28 sm:pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <img
            src="/images/logo/logo-transparent.png"
            alt=""
            className="w-[500px] h-[500px] object-contain rounded-full animate-spin-slow"
          />
        </div>
        <div className="container-narrow relative z-10 text-center max-w-3xl mx-auto">
          <div className="heading-line mb-4 bg-peach mx-auto" />
          <h1 className="text-display font-heading font-medium tracking-tight mb-2">
            Programs & Activities
          </h1>
          <p className="font-devanagari text-peach text-2xl md:text-3xl font-medium mb-4">
            बैठका, संमेलने आणि गुरुपरंपरा
          </p>
          <p className="text-cream/70 text-base sm:text-lg font-body max-w-2xl mx-auto">
            From acoustic living-room baithaks to landmark state festivals and masterclasses with stalwarts of Indian Classical rhythm.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <a
              href="#baithaks"
              className="px-4 py-2 text-xs uppercase tracking-wider font-semibold bg-peach/15 text-peach border border-peach/30 rounded-full hover:bg-peach hover:text-navy transition-all"
            >
              मासिक बैठका (Baithaks)
            </a>
            <a
              href="#sammelans"
              className="px-4 py-2 text-xs uppercase tracking-wider font-semibold bg-peach/15 text-peach border border-peach/30 rounded-full hover:bg-peach hover:text-navy transition-all"
            >
              आयोजित संमेलने (Sammelans)
            </a>
          </div>
        </div>
      </section>

      {/* ── 1. DEDICATED BAITHAKS SECTION ── */}
      <section id="baithaks" className="section-padding bg-cream scroll-mt-20">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-gold font-bold font-body">
              Heritage of Intimate Riyaz
            </span>
            <h2 className="text-h2 font-heading font-semibold text-navy mt-1">
              {baithakDetails.titleMarathi}
            </h2>
            <p className="text-gold font-devanagari text-lg font-medium mt-1">
              {baithakDetails.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-10">
            {/* Left Photo & Badges */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="p-3 bg-white border border-navy/10 rounded-sm shadow-md">
                  <div className="aspect-[16/10] overflow-hidden rounded-xs bg-navy/5 relative">
                    <SafeImage
                      src={baithakDetails.image}
                      alt="Taal Chakra Baithak"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-navy-dark/90 text-peach text-xs font-semibold px-3 py-1 rounded-xs backdrop-blur-xs">
                      Natural Acoustic Performance
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {baithakDetails.photos.map((src) => (
                      <div key={src} className="aspect-square overflow-hidden rounded-xs bg-navy/5">
                        <SafeImage
                          src={src}
                          alt="Taal Chakra Masik Sabha"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 p-2.5 sm:p-3 bg-blue-grey/50 rounded-xs flex items-center justify-around text-center">
                    <div className="px-1">
                      <span className="font-heading text-lg sm:text-xl font-bold text-navy block">३५+</span>
                      <span className="text-[10px] sm:text-[11px] text-ink/70 uppercase leading-tight block">बैठका संपन्न</span>
                    </div>
                    <div className="w-px h-8 bg-navy/10 flex-shrink-0" />
                    <div className="px-1">
                      <span className="font-heading text-lg sm:text-xl font-bold text-navy block">४-५</span>
                      <span className="text-[10px] sm:text-[11px] text-ink/70 uppercase leading-tight block">कलाकार प्रति बैठक</span>
                    </div>
                    <div className="w-px h-8 bg-navy/10 flex-shrink-0" />
                    <div className="px-1">
                      <span className="font-heading text-lg sm:text-xl font-bold text-navy block">१००%</span>
                      <span className="text-[10px] sm:text-[11px] text-ink/70 uppercase leading-tight block">अकौस्टिक रियाझ</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Detailed Story & Highlights */}
            <div className="lg:col-span-6 space-y-5">
              <Reveal delay={0.1}>
                <p className="text-ink/80 text-base sm:text-lg leading-relaxed font-body">
                  {baithakDetails.intro}
                </p>
                <p className="text-ink/75 text-sm sm:text-base leading-relaxed font-body">
                  In the traditional guru-shishya parampara, stage fear is dissolved not in grand auditoriums, but in the intimate circle of rasikas sitting inches away. Disciples learn the subtle art of responding to the vocalist's nuance and keeping the rhythm cycle (Theka) rock-solid.
                </p>

                <div className="space-y-3 pt-2">
                  {baithakDetails.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-sm bg-white border border-navy/10"
                    >
                      <CheckCircle2 size={18} className="text-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-devanagari text-sm font-semibold text-navy">
                          {item.titleMarathi}
                        </h4>
                        <p className="text-xs text-ink/70 font-body mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. DEDICATED SAMMELANS & PROGRAMS ORGANIZED SECTION ── */}
      <section
        id="sammelans"
        className="section-padding bg-blue-grey/40 border-t border-navy/5 scroll-mt-20"
      >
        <div className="container-narrow">
          <SectionHeading
            title="Sammelans & Programs Organized"
            subtitle="Major classical assemblies, annual memorial festivals, and intensive masterclasses hosted by Taal Chakra."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {sammelansOrganized.map((evt, idx) => (
              <Reveal key={evt.id} delay={idx * 0.1}>
                <div className="bg-white border border-navy/10 rounded-sm overflow-hidden shadow-sm hover:shadow-md hover:border-gold/50 transition-all flex flex-col h-full group">
                  {/* Photo with Badge */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy/5">
                    <SafeImage
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-navy text-peach px-2.5 py-1 text-xs font-semibold rounded-xs">
                      {evt.badge}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-cream/95 text-navy font-devanagari px-3 py-1 text-xs font-bold rounded-xs shadow-xs">
                      {evt.yearOrFrequency}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="font-devanagari text-sm text-gold font-bold block mb-1">
                        {evt.titleMarathi}
                      </span>
                      <h3 className="font-heading font-semibold text-2xl text-navy group-hover:text-gold transition-colors">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-ink/65 font-body flex items-center gap-1.5 mt-1.5 mb-3">
                        <MapPin size={13} className="text-gold" /> {evt.venue}
                      </p>

                      <div className="space-y-2 text-ink/80 text-sm font-body leading-relaxed">
                        {evt.description.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>

                      {/* Event highlights */}
                      <div className="mt-4 pt-3 border-t border-navy/5 space-y-1.5">
                        {evt.highlights.map((hl, hlIdx) => (
                          <div
                            key={hlIdx}
                            className="flex items-center gap-2 text-xs text-ink/75 font-body"
                          >
                            <span className="text-gold font-bold">•</span>
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                      {/* Stats pills */}
                      {evt.stats && (
                        <div className="flex flex-wrap gap-4 mt-5 pt-3 border-t border-navy/10">
                          {evt.stats.map((st, stIdx) => (
                            <div key={stIdx} className="bg-blue-grey/60 px-3 py-1.5 rounded-xs">
                              <span className="text-base font-heading font-bold text-navy block leading-none">
                                {st.value}
                              </span>
                              <span className="text-[10px] uppercase tracking-wider text-ink/60 font-medium">
                                {st.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-navy/10 flex items-center justify-between">
                      {evt.id === 'sammelan-2027' ? (
                        <Button to="/sammelan" variant="primary" size="sm">
                          View Sammelan 2027 →
                        </Button>
                      ) : (
                        <Button to="/contact" variant="outline" size="sm">
                          Inquire to Attend
                        </Button>
                      )}
                      <span className="text-[11px] text-gold font-devanagari font-semibold">
                        ताल चक्र सादरीकरण
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Classical Instrument Disciplines Strip ── */}
      <section className="py-16 bg-navy text-cream">
        <div className="container-narrow text-center">
          <SectionHeading
            title="The Four Pillars of Classical Training"
            subtitle="Preserving the complete synthesis of Indian performing arts."
            dark
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            <div className="p-6 rounded-sm bg-navy-dark/50 border border-cream/10 flex flex-col items-center">
              <TanpuraIcon size={34} className="text-peach mb-3" />
              <h4 className="font-devanagari text-xl font-bold text-cream">गायन</h4>
              <p className="text-xs uppercase tracking-wider text-peach mt-1">Hindustani Vocal</p>
              <p className="text-xs text-cream/60 mt-2 font-body">Khayal, Tarana, Bhaktigeet & Natyasangeet</p>
            </div>
            <div className="p-6 rounded-sm bg-navy-dark/50 border border-cream/10 flex flex-col items-center">
              <TablaIcon size={34} className="text-peach mb-3" />
              <h4 className="font-devanagari text-xl font-bold text-cream">वादन</h4>
              <p className="text-xs uppercase tracking-wider text-peach mt-1">Tabla Solo & Saath</p>
              <p className="text-xs text-cream/60 mt-2 font-body">Farrukhabad, Delhi & Punjab Gharana</p>
            </div>
            <div className="p-6 rounded-sm bg-navy-dark/50 border border-cream/10 flex flex-col items-center">
              <HarmoniumIcon size={34} className="text-peach mb-3" />
              <h4 className="font-devanagari text-xl font-bold text-cream">संवादिनी</h4>
              <p className="text-xs uppercase tracking-wider text-peach mt-1">Harmonium Lehra</p>
              <p className="text-xs text-cream/60 mt-2 font-body">Raga improvisation & intricate fingering</p>
            </div>
            <div className="p-6 rounded-sm bg-navy-dark/50 border border-cream/10 flex flex-col items-center">
              <GhungrooIcon size={34} className="text-peach mb-3" />
              <h4 className="font-devanagari text-xl font-bold text-cream">नृत्य</h4>
              <p className="text-xs uppercase tracking-wider text-peach mt-1">Kathak Classical</p>
              <p className="text-xs text-cream/60 mt-2 font-body">Tatkār, Chakkars, and expressive Abhinaya</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
