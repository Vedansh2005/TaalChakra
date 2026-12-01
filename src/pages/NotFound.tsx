import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-dark text-cream flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <img
          src="/images/logo/logo-transparent.png"
          alt=""
          className="w-[600px] h-[600px] object-contain animate-spin-slow"
        />
      </div>

      <div className="relative z-10 text-center max-w-md">
        <div className="heading-line mx-auto mb-4 bg-peach" />
        <h1 className="text-8xl sm:text-9xl font-heading font-bold text-peach mb-2">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-cream mb-4">
          Page Not Found
        </h2>
        <p className="text-cream/70 text-base font-body mb-8">
          The page you are looking for doesn't exist or has been moved. Let's return to the rhythm.
        </p>
        <Button to="/" variant="primary" size="md">
          Return Home
        </Button>
      </div>
    </div>
  )
}
