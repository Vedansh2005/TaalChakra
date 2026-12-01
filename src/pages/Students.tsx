import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Award } from 'lucide-react'
import { Reveal, SectionHeading, SafeImage } from '@/components/ui'
import { students, Student } from '@/content/students'

export default function Students() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)

  useEffect(() => {
    if (!selectedStudent) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedStudent(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedStudent])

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
            Our Students
          </h1>
          <p className="text-peach font-devanagari text-xl md:text-2xl">
            शिष्य परंपरा आणि यश
          </p>
          <p className="mt-4 text-cream/70 text-lg max-w-2xl font-body">
            Meritorious disciples representing Goa at prestigious drama and music competitions across Goa and Maharashtra.
          </p>
        </div>
      </section>

      {/* Student Grid */}
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="Meritorious Disciples"
            subtitle="Click on any student card to view their achievements and musical profile."
          />

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-12">
            {students.map((student, idx) => (
              <Reveal key={student.id} delay={(idx % 4) * 0.1}>
                <div
                  onClick={() => setSelectedStudent(student)}
                  className="group cursor-pointer bg-white border border-navy/10 rounded-sm overflow-hidden shadow-sm hover:shadow-md hover:border-gold transition-all duration-300 flex flex-col h-full"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedStudent(student)
                    }
                  }}
                  aria-label={`View profile of ${student.name}`}
                >
                  <div className="relative aspect-square overflow-hidden bg-navy-dark/5">
                    <SafeImage
                      src={student.photo}
                      alt={student.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-cream/90 text-navy text-xs font-semibold px-3 py-1.5 rounded-sm shadow">
                        View Profile
                      </span>
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-base sm:text-lg text-navy group-hover:text-gold transition-colors leading-snug">
                        {student.name}
                      </h3>
                      {student.achievements[0] && (
                        <p className="mt-1.5 text-xs text-ink/70 font-body line-clamp-2">
                          {student.achievements[0]}
                        </p>
                      )}
                    </div>
                    <div className="mt-3 pt-2 border-t border-navy/5 flex items-center gap-1.5 text-gold text-xs font-medium">
                      <Award size={13} />
                      <span>Meritorious Student</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Detail View */}
      <AnimatePresence>
        {selectedStudent && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy-dark/80 backdrop-blur-sm"
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-lg bg-cream border border-gold/30 rounded-t-lg sm:rounded-sm shadow-2xl p-5 sm:p-6 md:p-8 overflow-hidden max-h-[85vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label={selectedStudent.name}
            >
              <button
                onClick={() => setSelectedStudent(null)}
                autoFocus
                className="absolute top-4 right-4 text-navy/60 hover:text-navy p-1 transition-colors"
                aria-label="Close dialog"
              >
                <X size={22} />
              </button>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start">
                <div className="w-24 h-24 sm:w-36 sm:h-36 flex-shrink-0 rounded-sm overflow-hidden border border-navy/10 bg-navy/5">
                  <SafeImage
                    src={selectedStudent.photo}
                    alt={selectedStudent.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-navy">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-gold font-semibold mt-1">
                    Meritorious Disciple
                  </p>
                  <p className="mt-3 text-sm text-ink/80 font-body leading-relaxed">
                    {selectedStudent.bio}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-navy/10">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-navy mb-3 flex items-center gap-2">
                  <Award size={15} className="text-gold" /> Achievements & Honors
                </h4>
                <ul className="space-y-2">
                  {selectedStudent.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="text-sm text-ink/85 font-body flex items-start gap-2 bg-blue-grey/50 p-2.5 rounded-sm"
                    >
                      <span className="text-gold font-bold">•</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
