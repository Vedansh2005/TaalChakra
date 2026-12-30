import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import tanpura from '@/assets/naadparva/tanpura.png'
import word from '@/assets/naadparva/word.png'
import devanagari from '@/assets/naadparva/devanagari.png'
import tabla from '@/assets/naadparva/tabla.png'

// The designer's logo cut into layers. All four share one 830x280 canvas, so stacking them rebuilds the logo.
const layers = [tanpura, word, devanagari, tabla]
const layerClass = 'absolute inset-0 w-full h-full'
const ease = [0.22, 1, 0.36, 1] as const

// Tabla strokes, in seconds after the artwork is ready
const strokes = [1.9, 2.2, 2.5]

export default function NaadparvaIntro() {
  const reducedMotion = useReducedMotion()
  // Links straight to a section (e.g. /sammelan#sponsors) skip the opening
  const [open, setOpen] = useState(() => !reducedMotion && !window.location.hash)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    const close = () => setOpen(false)
    Promise.all(
      layers.map((src) => {
        const img = new Image()
        img.src = src
        return img.decode()
      }),
    ).then(() => !cancelled && setReady(true), () => !cancelled && close())

    // Never hold the page back if the artwork is slow to load
    const timer = setTimeout(close, ready ? 4300 : 3000)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      cancelled = true
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, ready])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden select-none cursor-pointer bg-navy-dark"
          aria-hidden="true"
          onClick={() => setOpen(false)}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* The poster's arch, in the site's navy with a gold edge */}
          <motion.svg
            className="absolute inset-0 w-full h-full drop-shadow-[0_0_24px_rgba(0,0,0,0.55)]"
            viewBox="0 0 1546 2000"
            preserveAspectRatio="none"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <path
              className="fill-navy stroke-gold"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              d="M67 2010V970C125 935 160 870 145 775C85 640 100 430 287 425C270 250 400 130 583 165C610 110 660 70 735 70C755 65 768 50 773 28C778 50 791 65 811 70C886 70 936 110 963 165C1146 130 1276 250 1259 425C1446 430 1461 640 1401 775C1386 870 1421 935 1479 970V2010Z"
            />
          </motion.svg>

          {ready && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-[6vh]">
              <div className="relative w-[82vw] max-w-[680px] aspect-[83/28]">
                {/* Naad: sound rings leaving the tabla on each stroke */}
                {strokes.map((at) => (
                  <motion.span
                    key={at}
                    className="absolute left-[88%] top-[53%] w-[36%] aspect-square -ml-[18%] -mt-[18%] rounded-full border-2 border-peach"
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 4.5, opacity: [0, 0.45, 0] }}
                    transition={{ delay: at, duration: 1.7, ease: 'easeOut' }}
                  />
                ))}

                {/* Tanpura first, its drone swaying as it settles */}
                <motion.img
                  src={tanpura}
                  alt=""
                  className={layerClass}
                  style={{ transformOrigin: '10% 75%' }}
                  initial={{ opacity: 0, rotate: -14 }}
                  animate={{ opacity: 1, rotate: [-14, 3, -1.5, 0] }}
                  transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
                />
                {/* The name, written left to right */}
                <motion.img
                  src={word}
                  alt=""
                  className={layerClass}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ delay: 0.6, duration: 1.3, ease: [0.45, 0, 0.3, 1] }}
                />
                <motion.img
                  src={devanagari}
                  alt=""
                  className={layerClass}
                  initial={{ opacity: 0, y: -18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.6, ease }}
                />
                {/* Tabla lands on the first stroke and answers the other two */}
                <motion.img
                  src={tabla}
                  alt=""
                  className={layerClass}
                  style={{ transformOrigin: '88% 72%' }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: [0.6, 1.12, 1, 1.09, 1, 1.09, 1] }}
                  transition={{ delay: 1.7, duration: 1.1, opacity: { delay: 1.7, duration: 0.2 } }}
                />
              </div>

              <motion.p
                className="mt-3 sm:mt-5 px-6 text-center font-heading italic font-medium text-cream text-lg sm:text-2xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 0.7, ease }}
              >
                A Journey Through Sound, Spirit and Stillness!
              </motion.p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
