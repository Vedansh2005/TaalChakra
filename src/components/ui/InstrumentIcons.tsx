// Handcrafted, elegant SVG motifs for Indian classical music art forms

interface IconProps {
  className?: string
  size?: number
}

// 🪘 Tabla Pair (Dayan & Bayan) with concentric Syahi
export function TablaIcon({ className = 'text-peach', size = 28 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Tabla"
    >
      {/* Bayan (Left bass drum - rounder) */}
      <ellipse cx="23" cy="28" rx="15" ry="11" />
      <ellipse cx="21" cy="27" rx="6" ry="4.5" fill="currentColor" fillOpacity="0.25" />
      <path d="M8 28c1 16 7 24 15 24s14-8 15-24" />
      {/* Gajra braiding */}
      <path d="M10 29l3 23M17 31l1 21M24 31l-1 21M30 30l-4 22M35 29l-7 22" strokeWidth="1" strokeOpacity="0.5" />

      {/* Dayan (Right treble drum - conical) */}
      <ellipse cx="46" cy="24" rx="12" ry="9" />
      <ellipse cx="46" cy="24" rx="4.5" ry="3.5" fill="currentColor" fillOpacity="0.35" />
      <path d="M34 24c1 18 3 26 12 26s11-8 12-26" />
      {/* Ghatta / Wood pegs */}
      <rect x="42" y="34" width="8" height="4" rx="1" fill="currentColor" fillOpacity="0.3" />
      <path d="M37 25l5 24M45 26v24M53 25l-4 24" strokeWidth="1" strokeOpacity="0.5" />
    </svg>
  )
}

// 🪕 Tanpura (Vocal drone & pitch)
export function TanpuraIcon({ className = 'text-peach', size = 28 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Tanpura"
    >
      {/* Tumba (Gourd resonator) */}
      <circle cx="32" cy="46" r="14" />
      <circle cx="32" cy="46" r="6" strokeDasharray="2 2" strokeOpacity="0.5" />
      {/* Dandi (Long neck) */}
      <line x1="32" y1="32" x2="32" y2="8" strokeWidth="3" />
      {/* Tabli / Bridge */}
      <path d="M26 38h12" strokeWidth="2.5" />
      {/* Khuntis (Tuning pegs) */}
      <circle cx="27" cy="11" r="2" fill="currentColor" />
      <circle cx="37" cy="11" r="2" fill="currentColor" />
      <circle cx="27" cy="17" r="2" fill="currentColor" />
      <circle cx="37" cy="17" r="2" fill="currentColor" />
      {/* Strings */}
      <line x1="30" y1="8" x2="30" y2="40" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="34" y1="8" x2="34" y2="40" strokeWidth="0.8" strokeOpacity="0.6" />
    </svg>
  )
}

// 🎹 Harmonium / Samvadini
export function HarmoniumIcon({ className = 'text-peach', size = 28 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Harmonium"
    >
      {/* Main wooden box */}
      <rect x="10" y="18" width="44" height="28" rx="2" />
      {/* Bellows lines on top */}
      <path d="M10 24h44M10 28h44" strokeWidth="1" strokeOpacity="0.4" />
      {/* Keyboard bed */}
      <rect x="14" y="32" width="36" height="12" rx="1" fill="currentColor" fillOpacity="0.1" />
      {/* White keys */}
      <line x1="20" y1="32" x2="20" y2="44" strokeWidth="1" />
      <line x1="26" y1="32" x2="26" y2="44" strokeWidth="1" />
      <line x1="32" y1="32" x2="32" y2="44" strokeWidth="1" />
      <line x1="38" y1="32" x2="38" y2="44" strokeWidth="1" />
      <line x1="44" y1="32" x2="44" y2="44" strokeWidth="1" />
      {/* Black keys */}
      <rect x="18" y="32" width="3" height="7" fill="currentColor" />
      <rect x="24" y="32" width="3" height="7" fill="currentColor" />
      <rect x="36" y="32" width="3" height="7" fill="currentColor" />
      <rect x="42" y="32" width="3" height="7" fill="currentColor" />
      {/* Brass knobs */}
      <circle cx="16" cy="22" r="1.5" fill="currentColor" />
      <circle cx="48" cy="22" r="1.5" fill="currentColor" />
    </svg>
  )
}

// 💃 Kathak Ghungroo & Classical Dance
export function GhungrooIcon({ className = 'text-peach', size = 28 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Ghungroo"
    >
      {/* Red velvet pad strap */}
      <path d="M12 20c8 6 32 6 40 0v8c-8 6-32 6-40 0z" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 36c8 6 32 6 40 0v8c-8 6-32 6-40 0z" fill="currentColor" fillOpacity="0.15" />
      {/* Brass ghungroo bells in row 1 */}
      <circle cx="18" cy="30" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="27" cy="32" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="37" cy="32" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="46" cy="30" r="3.5" fill="currentColor" fillOpacity="0.4" />
      {/* Slits on bells */}
      <path d="M16.5 30h3M25.5 32h3M35.5 32h3M44.5 30h3" strokeWidth="1" />
      {/* Row 2 bells */}
      <circle cx="22" cy="46" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="32" cy="48" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="42" cy="46" r="3.5" fill="currentColor" fillOpacity="0.4" />
      <path d="M20.5 46h3M30.5 48h3M40.5 46h3" strokeWidth="1" />
      {/* Tie dori string */}
      <path d="M12 24c-3 10-2 20-1 26M52 24c3 10 2 20 1 26" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  )
}

// 🎼 Saptaswara & Naad Emblem (नाद, सूर, लय)
export function ClassicalEmblem({ className = 'text-peach', size = 32 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-label="Classical Emblem"
    >
      <circle cx="32" cy="32" r="28" strokeOpacity="0.3" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="22" strokeOpacity="0.6" />
      <circle cx="32" cy="32" r="16" strokeOpacity="0.9" />
      <path d="M32 10v44M10 32h44" strokeOpacity="0.25" />
      <circle cx="32" cy="32" r="4" fill="currentColor" />
    </svg>
  )
}
