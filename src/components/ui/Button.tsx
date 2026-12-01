import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

interface ButtonProps {
  children: React.ReactNode
  to?: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  download?: string | boolean
}

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  download,
}: ButtonProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const base =
    'inline-flex items-center justify-center font-body font-medium tracking-wide transition-all duration-300 rounded-sm cursor-pointer select-none'

  const variants = {
    primary: 'bg-peach text-navy-dark hover:bg-peach/90 active:scale-[0.98] shadow-sm',
    secondary: 'bg-navy text-cream hover:bg-navy-dark active:scale-[0.98] shadow-sm',
    outline: 'border border-peach text-peach hover:bg-peach/15 hover:border-peach',
    ghost: 'text-peach hover:text-peach/80 underline-offset-4 hover:underline',
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs sm:text-sm',
    md: 'px-6 py-2.5 sm:py-3 text-sm sm:text-base',
    lg: 'px-8 py-3.5 sm:py-4 text-base sm:text-lg',
  }

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className} ${
    disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
  }`

  // Handler for internal hash links like '#baithaks' or '/#baithaks'
  const handleHashClick = (e: React.MouseEvent) => {
    if (onClick) onClick(e)

    const targetUrl = to || href || ''
    if (targetUrl.includes('#')) {
      const [path, hash] = targetUrl.split('#')
      const isCurrentPage =
        !path || path === '' || path === location.pathname || (path === '/' && location.pathname === '/')

      if (isCurrentPage && hash) {
        e.preventDefault()
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
          window.history.pushState(null, '', `#${hash}`)
        }
      } else if (path && hash) {
        // Navigate to new page and let Layout scroll to hash; stop the default <a>/<Link> nav from firing too
        e.preventDefault()
        navigate(`${path}#${hash}`)
      }
    }
  }

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
    return (
      <a
        href={href}
        className={cls}
        target={isExternal && !href.startsWith('mailto:') && !href.startsWith('tel:') ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        onClick={handleHashClick}
        download={download}
      >
        {children}
      </a>
    )
  }

  if (to) {
    return (
      <Link to={to} className={cls} onClick={handleHashClick}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={cls} type={type} disabled={disabled}>
      {children}
    </button>
  )
}
