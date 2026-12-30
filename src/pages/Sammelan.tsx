import { Calendar, Download, MapPin, Clock } from 'lucide-react'
import { Reveal, SectionHeading, SafeImage, Button, PosterSlider } from '@/components/ui'
import NaadparvaIntro from '@/components/intro/NaadparvaIntro'
import naadparvaLogo from '@/assets/naadparva/logo.png'
import { sammelan } from '@/content/sammelan'
import { artists } from '@/content/artists'
import { getCalendarUrl } from '@/utils/seo'

export default function Sammelan() {
  return (
    <div className="bg-cream">
      <NaadparvaIntro />
      {/* Page Header */}
      <section className="bg-navy-dark text-cream pt-28 sm:pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <img
            src="/images/logo/logo-transparent.png"
            alt=""
            className="w-[500px] h-[500px] object-contain animate-spin-slow"
          />
        </div>
        <div className="container-narrow relative z-10 text-center max-w-4xl mx-auto">
          <span className="inline-block px-3 py-1 bg-peach/15 text-peach border border-peach/30 rounded-sm text-xs font-semibold uppercase tracking-widest mb-4">
            Grand Musical Gathering
          </span>
          <h1 className="mb-8">
            <img src={naadparvaLogo} alt={sammelan.title} width={830} height={280} className="w-full max-w-[560px] h-auto mx-auto" />
          </h1>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm sm:text-base text-cream/90 font-body mb-8">
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-peach flex-shrink-0" /> {sammelan.date}
            </span>
            <span className="hidden sm:inline text-cream/40">•</span>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-peach flex-shrink-0" /> {sammelan.time}
            </span>
            <span className="hidden sm:inline text-cream/40">•</span>
            <span className="flex items-center gap-2 text-center">
              <MapPin size={16} className="text-peach flex-shrink-0" /> {sammelan.venue}
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              href={getCalendarUrl()}
              variant="primary"
              size="md"
              className="flex items-center gap-2"
            >
              <Calendar size={16} /> Add to Calendar
            </Button>
            <Button to="#sponsors" variant="outline" size="md">
              Become a Sponsor
            </Button>
          </div>
        </div>
      </section>

      {/* Purpose & Who Benefits */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <SectionHeading
                title="Aims of NAADPARVA"
                subtitle="A day-long festival bringing together youth and maestros."
                align="left"
              />
              <div className="space-y-4 mt-6">
                {sammelan.purpose.map((p, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <div className="p-4 bg-white border border-navy/10 rounded-sm flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-navy text-peach flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-ink/80 text-base leading-relaxed font-body">
                        {p}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                title="Who Benefits"
                subtitle="The cultural impact on students, rasikas, and the community."
                align="left"
              />
              <div className="space-y-4 mt-6">
                {sammelan.whoBenefits.map((item, idx) => (
                  <Reveal key={idx} delay={idx * 0.1}>
                    <div className="p-4 bg-blue-grey/60 border border-navy/10 rounded-sm flex items-start gap-3">
                      <span className="text-gold font-bold text-lg leading-none mt-1">✦</span>
                      <p className="text-ink/80 text-base leading-relaxed font-body">
                        {item}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Posters */}
      <section className="pb-16 sm:pb-20">
        <div className="container-narrow">
          <SectionHeading title="Event Posters" />
          <div className="mt-8">
            <PosterSlider posters={sammelan.posters} />
          </div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="py-20 bg-blue-grey/40 border-y border-navy/5">
        <div className="container-narrow">
          <SectionHeading
            title="Performing Artists"
            subtitle="Featuring 23 senior maestros, invited artists, and rising student performers."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 mt-12">
            {artists.map((artist, idx) => (
              <Reveal key={artist.id} delay={(idx % 5) * 0.05}>
                <div className="bg-white border border-navy/10 rounded-sm p-2 sm:p-3 text-center shadow-xs hover:border-gold transition-colors">
                  <div className="aspect-square rounded-sm overflow-hidden bg-navy-dark/5 mb-2 sm:mb-3">
                    <SafeImage
                      src={artist.photo}
                      alt={artist.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h4 className="font-heading font-semibold text-xs sm:text-sm text-navy line-clamp-2 leading-snug">
                    {artist.name}
                  </h4>
                  {artist.bio && (
                    <p className="text-[11px] text-ink/60 font-body mt-1">
                      {artist.bio}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Venue Map */}
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="The Venue"
            subtitle="Black Box, Kala Academy, Panaji — Goa's premier cultural center."
          />
          <div className="mt-8 rounded-sm overflow-hidden border border-navy/15 shadow-sm aspect-[16/9] max-h-[420px]">
            <iframe
              src={sammelan.venueMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kala Academy Goa Map"
            />
          </div>
        </div>
      </section>

      {/* Sponsorship Section */}
      <section id="sponsors" className="section-padding bg-navy text-cream relative">
        <div className="container-narrow">
          <SectionHeading
            title="Become a Sponsor"
            subtitle={sammelan.sponsorship.intro}
            dark
          />

          {/* Tiered Sponsorship Cards */}
          <div className="mt-12 space-y-6 max-w-4xl mx-auto">
            {/* Title Sponsor - Highlighted */}
            {sammelan.sponsorship.categories.slice(0, 1).map((cat, i) => (
              <Reveal key={i}>
                <div className="p-8 bg-navy-dark border-2 border-peach rounded-sm relative shadow-lg">
                  <div className="absolute top-4 right-4 bg-peach text-navy font-bold text-xs uppercase px-3 py-1 rounded-sm">
                    Premier Partner
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-peach">
                    {cat.title}
                  </h3>
                  {sammelan.showSponsorshipAmounts && (
                    <div className="text-3xl sm:text-4xl font-heading font-bold text-cream mt-2">
                      {cat.amount}
                    </div>
                  )}
                  <p className="text-cream/80 text-sm mt-3 font-body">
                    {cat.benefits}
                  </p>
                  {cat.example && (
                    <p className="text-peach/80 text-sm mt-2 font-heading italic">
                      Example: {cat.example}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}

            {/* Other Sponsors Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sammelan.sponsorship.categories.slice(1).map((cat, i, all) => (
                // odd count: let the last card span both columns
                <Reveal key={i} delay={i * 0.1} className={all.length % 2 === 1 && i === all.length - 1 ? 'sm:col-span-2' : ''}>
                  <div className="p-6 bg-navy-dark/60 border border-cream/15 rounded-sm hover:border-peach/50 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-heading font-semibold text-peach">
                        {cat.title}
                      </h4>
                      {sammelan.showSponsorshipAmounts && (
                        <div className="text-2xl font-heading font-bold text-cream mt-1">
                          {cat.amount}
                        </div>
                      )}
                      <p className="text-cream/70 text-xs sm:text-sm mt-2 font-body">
                        {cat.benefits}
                      </p>
                      {cat.example && (
                        <p className="text-peach/80 text-xs sm:text-sm mt-2 font-heading italic">
                          Example: {cat.example}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Custom Support Note */}
            <div className="p-6 bg-navy-dark/40 border border-cream/10 rounded-sm text-center">
              <p className="text-sm text-cream/80 font-body">
                {sammelan.sponsorship.customNote}
              </p>
            </div>

            {/* Action buttons */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              {sammelan.sponsorship.proposalPdf && (
                <Button
                  href={sammelan.sponsorship.proposalPdf}
                  download="NAADPARVA_2027_Proposal.pdf"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  <Download size={16} /> Download Proposal (PDF)
                </Button>
              )}
              <Button to="/contact" variant="outline" size="md" className="w-full sm:w-auto text-center">
                Contact for Sponsorship
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
