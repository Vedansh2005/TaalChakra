import { Reveal, SafeImage, SectionHeading } from '@/components/ui'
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
          <p className="text-peach font-heading italic text-xl md:text-2xl">
            The Guru is Brahma, the Guru is Vishnu, the Guru is Maheshwara
          </p>
          <p className="mt-4 text-cream/70 text-lg max-w-2xl font-body">
            Mentoring generations of tabla players in Goa with selfless devotion.
          </p>
        </div>
      </section>

      {/* Our Inspiration */}
      <section className="section-padding" aria-label="Our Inspiration">
        <div className="container-narrow">
          <SectionHeading
            title="Our Inspiration"
            subtitle="The gurus whose teaching guides our Guruji and Taal Chakra."
          />
          <div className="space-y-14 md:space-y-20">
            {guruji.inspiration.map((g, i) => (
              <Reveal key={g.name}>
                <article className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
                  <div className={`md:col-span-5 p-3 bg-blue-grey border border-navy/10 shadow-md ${i % 2 ? 'md:order-last' : ''}`}>
                    <div className="aspect-square overflow-hidden bg-navy-dark/10">
                      <SafeImage src={g.photo} alt={g.name} className={`w-full h-full object-cover ${g.photoPosition}`} />
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold">{g.role}</span>
                    <h3 className="text-2xl md:text-3xl font-heading font-semibold text-navy mt-1 leading-tight">{g.name}</h3>
                    <div className="mt-5 space-y-4 text-ink/85 text-lg leading-relaxed font-body">
                      {g.bio.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      <p className="text-navy font-medium italic border-l-2 border-gold pl-4">{g.inspires}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portrait & Biography */}
      <section className="section-padding border-t border-navy/10">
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
                    Imparts tabla education as selfless seva, nurturing young talent and contributing to the preservation and propagation of Indian classical music.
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

      {/* Biodata */}
      <section className="section-padding bg-blue-grey/40 border-t border-navy/5">
        <div className="container-narrow">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">Biodata</span>
            <h2 className="text-h2 font-heading font-semibold text-navy mt-1">
              Journey in Tabla
            </h2>
            <div className="heading-line my-6" />
          </Reveal>

          <Reveal delay={0.05}>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {guruji.facts.map((f) => (
                <div key={f.label} className="p-4 bg-white border border-navy/10 rounded-sm">
                  <dt className="text-xs uppercase tracking-wider text-gold font-semibold">{f.label}</dt>
                  <dd className="mt-1 text-navy font-medium font-body">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 text-ink/85 text-lg leading-relaxed font-body max-w-3xl">
              {guruji.summary}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-heading font-semibold text-navy mb-5">
                Gurus
              </h3>
              <ol className="space-y-5 border-l-2 border-gold/40 pl-5">
                {guruji.gurus.map((g) => (
                  <li key={g.name}>
                    <p className="font-semibold text-navy font-body">{g.name}</p>
                    <p className="text-ink/75 text-sm font-body mt-1">{g.detail}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="text-xl font-heading font-semibold text-navy mb-5">
                Teaching
              </h3>
              <ol className="space-y-5 border-l-2 border-gold/40 pl-5">
                {guruji.teaching.map((t) => (
                  <li key={t.period}>
                    <p className="font-semibold text-navy font-body">{t.period}</p>
                    <p className="text-ink/75 text-sm font-body mt-1">{t.place}</p>
                  </li>
                ))}
              </ol>

              <h3 className="text-xl font-heading font-semibold text-navy mt-10 mb-5">
                Highlights
              </h3>
              <ul className="space-y-3">
                {guruji.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-ink/80 font-body">
                    <span className="text-gold mt-1" aria-hidden="true">◆</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-navy text-cream relative overflow-hidden">
        <div className="container-narrow text-center max-w-3xl mx-auto relative z-10">
          <Reveal>
            <div className="text-peach font-heading text-6xl leading-none mb-2">“</div>
            <blockquote className="mb-6">
              <p className="text-2xl sm:text-3xl font-heading italic text-cream leading-relaxed">
                {guruji.quote.text}
              </p>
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
