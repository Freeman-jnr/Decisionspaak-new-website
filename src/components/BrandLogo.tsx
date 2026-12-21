import { Link } from 'react-router-dom'

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center shrink-0 hover:opacity-85 transition-opacity ${className}`}
      aria-label="DecisionSpaak Group Home"
    >
      <img
        src="/assets/logo.png"
        alt="DecisionSpaak Group"
        className="h-[34px] sm:h-[38px] w-[160px] sm:w-[193px] object-contain"
      />
    </Link>
  )
}
