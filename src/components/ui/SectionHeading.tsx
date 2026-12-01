interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'
  const lineAlign = align === 'center' ? 'mx-auto' : ''

  return (
    <div className={`mb-10 md:mb-14 ${alignClass} ${className}`}>
      <div className={`heading-line mb-4 ${lineAlign}`} />
      <h2
        className={`text-h2 font-heading font-semibold ${
          dark ? 'text-cream' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-lg max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${dark ? 'text-cream/70' : 'text-ink/60'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
