import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'

interface NavbarProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Spaak', to: '/our-spaak' },
  { label: 'About', to: '/about' },
  { label: 'AI', to: '/ai' },
  { label: 'Contact us', to: '/contact' },
  { label: 'Impact', to: '/impact' },
]

export function Navbar({ onOpenGetInTouch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-6 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="animate-nav-drop mx-auto max-w-[1020px] pointer-events-auto">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-4 lg:gap-8 rounded-[64px] bg-[#FEFDFB]/95 backdrop-blur-md border border-[#E8E8E4] px-5 sm:px-6 py-3 shadow-[0_4px_24px_rgba(13,10,2,0.04)]"
        >
          <BrandLogo />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-1.5 py-1 text-[16px] lg:text-[17px] leading-[27px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'font-bold text-[#E8C96D] tracking-[-0.03em]'
                      : 'font-normal text-[#0D0A02] tracking-[-0.02em] hover:text-[#B5922A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenGetInTouch()}
              className="btn-eccentric rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-4 sm:px-5 py-2 text-[14px] sm:text-[15px] font-bold text-[#0D0A02] tracking-[-0.02em] cursor-pointer whitespace-nowrap"
            >
              Get in touch
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-[#0D0A02] hover:bg-black/5 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-[#FEFDFB] border border-[#E8E8E4] shadow-[0_12px_36px_rgba(0,0,0,0.08)] p-4 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2.5 text-base transition-colors ${
                    isActive
                      ? 'bg-[#FAF8F1] font-bold text-[#C59D2E]'
                      : 'text-[#0D0A02] hover:bg-black/[0.03]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
