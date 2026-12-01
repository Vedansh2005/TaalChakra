import { Reveal, SectionHeading } from '@/components/ui'
import { site } from '@/content/site'

export default function About() {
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
            {site.about.headline}
          </h1>
          <p className="text-peach font-devanagari text-xl md:text-2xl">
            नाद, ताल आणि लयीचे अविरत चक्र
          </p>
          <p className="mt-4 text-cream/70 text-lg max-w-2xl font-body">
            {site.shortDescription}
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">Our Origin</span>
              <h2 className="text-h2 font-heading font-semibold text-navy mt-2 leading-tight">
                Roots in Siolim, heart in classical tradition
              </h2>
              <div className="mt-6 p-6 bg-blue-grey/60 border-l-2 border-gold rounded-sm">
                <p className="text-sm italic text-ink/80 leading-relaxed font-body">
                  "Registered under the Department of Art and Culture, Government of Goa (Reg. No. 149/Goa/2025)."
                </p>
                <p className="mt-2 text-xs text-ink/60 font-medium">
                  Preserving & promoting Goan classical talent
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-ink/80 text-lg leading-relaxed font-body">
              {site.about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'first-letter:text-5xl first-letter:font-heading first-letter:text-navy first-letter:mr-3 first-letter:float-left first-letter:leading-none'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-blue-grey/50 border-y border-navy/5">
        <div className="container-narrow">
          <SectionHeading
            title="Our Objectives"
            subtitle="The principles that guide our music teaching and cultural efforts."
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {site.about.objectives.map((obj, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-8 bg-cream border border-navy/10 rounded-sm shadow-sm hover:border-gold transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center font-heading font-bold text-sm">
                      0{i + 1}
                    </span>
                    <p className="text-ink font-body text-lg font-medium leading-relaxed">
                      {obj}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="Milestones"
            subtitle="Key chapters in the journey of Taal Chakra."
          />
          <div className="max-w-2xl mx-auto mt-12 relative border-l-2 border-gold/40 pl-6 sm:pl-8 space-y-12">
            {site.about.timeline.map((item, idx) => (
              <Reveal key={idx} delay={idx * 0.15}>
                <div className="relative">
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-cream border-4 border-gold" />
                  <span className="inline-block px-3 py-1 bg-navy text-peach text-xs font-semibold uppercase tracking-wider rounded-sm mb-2">
                    {item.year}
                  </span>
                  <p className="text-xl font-heading text-navy font-semibold">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Managing Committee - Official 7 Members */}
      <section className="py-20 bg-navy text-cream">
        <div className="container-narrow">
          <SectionHeading
            title="Managing Committee"
            subtitle="The 7 office bearers and executive members guiding Taal Chakra Sangeet Saunstha (Reg. No. 149/Goa/2025)."
            dark
          />

          {/* Core Office Bearers (Top 3) */}
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-widest text-peach font-bold font-body">
              मुख्य पदाधिकारी · Executive Office Bearers
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {site.committee.slice(0, 3).map((member, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="p-7 border border-peach/30 rounded-sm bg-navy-dark/70 text-center shadow-md hover:border-peach transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-peach/20 border border-peach/40 flex items-center justify-center font-heading text-2xl font-bold text-peach">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-cream mb-1">
                      {member.name}
                    </h3>
                    <p className="font-devanagari text-peach text-sm font-semibold mt-1">
                      {member.roleMarathi}
                    </p>
                    <p className="text-xs uppercase tracking-widest text-cream/70 font-medium mt-0.5 font-body">
                      {member.role}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-cream/10 text-[11px] text-gold/80 font-body">
                    Official Executive
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Committee Members (Remaining 4) */}
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-widest text-gold font-bold font-body">
              कार्यकारिणी सदस्य · Executive Members
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {site.committee.slice(3).map((member, idx) => (
              <Reveal key={idx + 3} delay={(idx + 3) * 0.08}>
                <div className="p-6 border border-cream/15 rounded-sm bg-navy-dark/40 text-center hover:border-gold/60 transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gold/15 flex items-center justify-center font-heading text-lg font-bold text-gold">
                      {member.name.charAt(0)}
                    </div>
                    <h4 className="text-base font-heading font-semibold text-cream mb-1 leading-snug">
                      {member.name}
                    </h4>
                    <p className="font-devanagari text-peach text-xs font-medium mt-1">
                      {member.roleMarathi}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-cream/60 font-medium font-body">
                      {member.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
