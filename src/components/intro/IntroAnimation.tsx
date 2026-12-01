import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks'
import { site } from '@/content/site'
import {
  TablaIcon,
  TanpuraIcon,
  HarmoniumIcon,
  GhungrooIcon,
} from '@/components/ui/InstrumentIcons'

interface IntroAnimationProps {
  onComplete: () => void
}

// 16 Matras of Teental in Marathi / Devanagari
const teentalBeats = [
  { beat: 1, bol: 'धा', isSam: true },
  { beat: 2, bol: 'धिं' },
  { beat: 3, bol: 'धिं' },
  { beat: 4, bol: 'धा' },
  { beat: 5, bol: 'धा', isTali: true },
  { beat: 6, bol: 'धिं' },
  { beat: 7, bol: 'धिं' },
  { beat: 8, bol: 'धा' },
  { beat: 9, bol: 'धा', isKhali: true },
  { beat: 10, bol: 'तिं' },
  { beat: 11, bol: 'तिं' },
  { beat: 12, bol: 'ता' },
  { beat: 13, bol: 'ता', isTali: true },
  { beat: 14, bol: 'धिं' },
  { beat: 15, bol: 'धिं' },
  { beat: 16, bol: 'धा' },
]

// The 4 Classical Disciplines of Taal Chakra
const artForms = [
  { name: 'गायन', label: 'Vocal', icon: TanpuraIcon },
  { name: 'वादन', label: 'Tabla', icon: TablaIcon },
  { name: 'संवादिनी', label: 'Harmonium', icon: HarmoniumIcon },
  { name: 'नृत्य', label: 'Dance', icon: GhungrooIcon },
]

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<'beats' | 'reveal' | 'fading' | 'done'>('beats')
  const [activeBeat, setActiveBeat] = useState<number>(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    // Step through the 16 beats of Teental in steady rhythm
    const beatInterval = setInterval(() => {
      setActiveBeat((prev) => {
        if (prev >= 15) {
          clearInterval(beatInterval)
          return 15
        }
        return prev + 1
      })
    }, 75) // ~1.2s total for 16 beats

    // Reveal classical details
    const t1 = setTimeout(() => setPhase('reveal'), 1200)
    // Seamless gentle dissolve into the website (no curtain, no clapping split)
    const t2 = setTimeout(() => setPhase('fading'), 2500)
    // Clean finish once the fade completes
    const t3 = setTimeout(() => {
      setPhase('done')
      onComplete()
    }, 3400)

    return () => {
      clearInterval(beatInterval)
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete, reducedMotion])

  // Calculate circular layout for the 16 Marathi bols
  const radius = 108 // px from center

  const isExiting = phase === 'fading' || phase === 'done'

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0d1c2f] overflow-hidden select-none ${
            isExiting ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          aria-hidden="true"
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: isExiting ? 0 : 1,
            scale: isExiting ? 1.02 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
        >
          {/* Subtle warm radial aura */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(235,187,146,0.12)_0%,transparent_70%)] pointer-events-none" />

          {/* ── Central Chakra: Logo + 16 Marathi Bols ── */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Circular rhythm ring track */}
            <div className="absolute inset-6 rounded-full border border-gold/20" />
            <div className="absolute inset-12 rounded-full border border-peach/10" />

            {/* 16 Teental beats positioned circularly */}
            {teentalBeats.map((b, i) => {
              const angle = (i * 360) / 16 - 90
              const rad = (angle * Math.PI) / 180
              const x = Math.cos(rad) * radius
              const y = Math.sin(rad) * radius
              const isLit = i <= activeBeat

              return (
                <motion.div
                  key={b.beat}
                  className="absolute flex flex-col items-center justify-center"
                  style={{
                    left: '50%',
                    top: '50%',
                    x,
                    y,
                    transform: 'translate(-50%, -50%)',
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: isLit ? 1 : 0.25,
                    scale: isLit ? (i === activeBeat ? 1.35 : 1) : 0.8,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Marker dot */}
                  <div
                    className={`w-1.5 h-1.5 rounded-full mb-0.5 transition-colors duration-200 ${
                      b.isSam
                        ? 'bg-peach w-2.5 h-2.5 shadow-[0_0_8px_#EBBB92]'
                        : b.isKhali
                        ? 'bg-cream/90'
                        : 'bg-gold'
                    }`}
                  />
                  {/* Marathi Bol (धा, धिं, ता, तिं) */}
                  <span
                    className={`font-devanagari text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isLit
                        ? b.isSam
                          ? 'text-peach font-bold drop-shadow-[0_0_6px_rgba(235,187,146,0.8)]'
                          : 'text-cream drop-shadow-[0_0_4px_rgba(251,246,239,0.5)]'
                        : 'text-cream/20'
                    }`}
                  >
                    {b.bol}
                  </span>
                </motion.div>
              )
            })}

            {/* Official Logo at center */}
            <motion.div
              className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-navy-dark/80 shadow-[0_0_25px_rgba(235,187,146,0.25)] border border-peach/30"
              initial={{ scale: 0.85, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <img
                src="/images/logo/logo-transparent.png"
                alt="ताल चक्र बोधचिन्ह"
                className="w-full h-full object-contain"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = '/images/logo/logo.png'
                }}
              />
            </motion.div>
          </div>

          {/* ── Main Typography Reveal: ताल चक्र ── */}
          <motion.div
            className="text-center mt-3 z-10 px-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: phase === 'beats' ? (activeBeat >= 12 ? 0.8 : 0) : 1,
              y: 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Main Devanagari Title */}
            <h1 className="font-devanagari text-4xl sm:text-5xl md:text-6xl text-peach tracking-wide font-bold drop-shadow-[0_2px_12px_rgba(235,187,146,0.3)]">
              {site.nameDevanagari}
            </h1>

            {/* Sanskrit / Marathi Classical Tagline */}
            <p className="font-devanagari text-cream/90 text-base sm:text-lg mt-1 tracking-wider">
              नाद, ताल आणि लयीचे अविरत चक्र
            </p>

            <p className="text-gold text-xs sm:text-sm tracking-[0.25em] uppercase font-body mt-2 font-medium">
              {site.name} · Siolim, Goa
            </p>
          </motion.div>

          {/* ── 4 Classical Instruments / Art Forms Motifs ── */}
          <motion.div
            className="flex items-center justify-center gap-4 sm:gap-8 md:gap-10 mt-6 z-10 px-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: phase === 'reveal' || phase === 'fading' ? 1 : 0,
              y: phase === 'reveal' || phase === 'fading' ? 0 : 15,
            }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {artForms.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5 text-center group"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-navy/60 border border-peach/25 flex items-center justify-center shadow-xs">
                    <Icon size={20} className="text-peach" />
                  </div>
                  <span className="font-devanagari text-xs text-cream/90 font-medium">
                    {item.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gold/80 font-body">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
