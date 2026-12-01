import { useState } from 'react'

interface PlaceholderImageProps {
  alt: string
  className?: string
  aspectRatio?: string
}

export default function PlaceholderImage({
  alt,
  className = '',
  aspectRatio = '4/3',
}: PlaceholderImageProps) {
  return (
    <div
      className={`bg-navy/10 flex items-center justify-center ${className}`}
      style={{ aspectRatio }}
      role="img"
      aria-label={alt}
    >
      <div className="text-center px-6 py-8">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gold/20 flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-gold"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
        <p className="text-sm text-navy/40 font-body">{alt}</p>
      </div>
    </div>
  )
}

// ── SafeImage: shows a real image or falls back to PlaceholderImage ──
interface SafeImageProps {
  src: string
  alt: string
  className?: string
  aspectRatio?: string
  loading?: 'lazy' | 'eager'
  onClick?: () => void
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectRatio,
  loading = 'lazy',
  onClick,
}: SafeImageProps) {
  const [error, setError] = useState(false)

  if (error || !src) {
    return <PlaceholderImage alt={alt} className={className} aspectRatio={aspectRatio} />
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      style={aspectRatio ? { aspectRatio } : undefined}
      onError={() => setError(true)}
      onClick={onClick}
      decoding="async"
    />
  )
}
