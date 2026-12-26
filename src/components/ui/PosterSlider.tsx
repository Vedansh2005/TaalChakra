import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PosterSliderProps {
  posters: readonly { src: string; alt: string }[]
}

export default function PosterSlider({ posters }: PosterSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  const goTo = (i: number) => {
    const track = trackRef.current
    if (track) track.scrollTo({ left: i * track.clientWidth })
  }

  const arrow =
    'w-11 h-11 rounded-full bg-navy text-peach shadow-md flex items-center justify-center hover:bg-navy-dark transition-opacity disabled:opacity-30 disabled:cursor-not-allowed'

  return (
    <div className="max-w-md mx-auto" role="group" aria-roledescription="carousel" aria-label="Event posters">
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Posters, scroll sideways to see more"
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto scrollbar-hide rounded-sm border border-navy/10 shadow-md"
      >
        {posters.map((p) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={1546}
            height={2000}
            loading="lazy"
            decoding="async"
            className="w-full h-auto flex-shrink-0 snap-center"
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 mt-4">
        <button type="button" onClick={() => goTo(current - 1)} disabled={current === 0} aria-label="Previous poster" className={arrow}>
          <ChevronLeft size={22} />
        </button>
        <div className="flex">
          {posters.map((p, i) => (
            <button key={p.src} type="button" onClick={() => goTo(i)} aria-label={`Show poster ${i + 1}`} aria-current={i === current} className="p-2">
              <span className={`block h-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-gold' : 'w-2.5 bg-navy/25'}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(current + 1)} disabled={current === posters.length - 1} aria-label="Next poster" className={arrow}>
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  )
}
