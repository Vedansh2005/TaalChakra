import { Reveal, SectionHeading, SafeImage } from '@/components/ui'
import { guruji } from '@/content/guruji'

export default function Guruji() {
  return (
    <div className="bg-cream">
      {/* Page Header */}
      <section className="bg-navy-dark text-cream pt-28 sm:pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <img
            src="/images/logo/logo-transparent.png"
            alt=""
            className="w-[500px] h-[500px] object-contain animate-spin-slow"
          />
        </div>
        <div className="container-narrow relative z-10">
          <div className="heading-line mb-4 bg-peach" />
          <h1 className="text-display font-heading font-medium tracking-tight mb-4">
            Our Guruji
          </h1>
          <p className="text-peach font-devanagari text-xl md:text-2xl">
            गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः
          </p>
          <p className="mt-4 text-cream/70 text-lg max-w-2xl font-body">
            Mentoring generations of vocalists and tabla exponents in Goa with selfless devotion.
          </p>
        </div>
      </section>

      {/* Portrait & Biography */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Guruji Portrait */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative p-3 bg-blue-grey border border-navy/10 shadow-md">
                  <div className="relative overflow-hidden aspect-[3/4] bg-navy-dark/10">
                    <SafeImage
                      src={guruji.photo}
                      alt={guruji.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-4 pb-2 text-center">
                    <h3 className="text-xl font-heading font-semibold text-navy">
                      {guruji.name}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-gold font-medium mt-1">
                      {guruji.title}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Bio Content */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal delay={0.1}>
                <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                  A Life in Music
                </span>
                <h2 className="text-h2 font-heading font-semibold text-navy mt-1 leading-tight">
                  {guruji.name}
                </h2>
                <div className="heading-line my-6" />
                <div className="space-y-5 text-ink/85 text-lg leading-relaxed font-body">
                  {guruji.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="text-navy font-medium italic pt-2">
                    Teaches students free of charge, with the singular goal of nurturing devotion to Indian classical music.
                  </p>
                </div>
              </Reveal>

              {/* Stats typography */}
              <Reveal delay={0.2}>
                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-navy/10 mt-8">
                  {guruji.stats.map((stat, i) => (
                    <div key={i}>
                      <span className="block text-4xl sm:text-5xl font-heading font-bold text-navy">
                        {stat.value}
                      </span>
                      <span className="text-sm font-medium text-ink/65 uppercase tracking-wider block mt-1">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-navy text-cream relative overflow-hidden">
        <div className="container-narrow text-center max-w-3xl mx-auto relative z-10">
          <Reveal>
            <div className="text-peach font-heading text-6xl leading-none mb-2">“</div>
            <blockquote className="text-2xl sm:text-3xl font-heading font-normal italic text-cream leading-relaxed mb-6">
              {guruji.quote.text}
            </blockquote>
            <cite className="not-italic text-sm uppercase tracking-widest text-peach font-medium">
              {guruji.quote.attribution}
            </cite>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
