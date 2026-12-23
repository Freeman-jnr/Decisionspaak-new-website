import { Link } from 'react-router-dom'
import { CONTACT_DETAILS } from '../data/siteData'

interface FooterProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

export function Footer({ onOpenGetInTouch }: FooterProps) {
  return (
    <footer className="bg-[#FAFAF8] border-t border-[#E8E8E4] px-6 sm:px-10 lg:px-20 pt-16 pb-12">
      <div className="mx-auto max-w-[1280px]">
        {/* Links Grid matching Figma 487:1129 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-14">
          <div className="lg:col-span-4">
            <h3 className="text-[24px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-black">
              Our <span className="text-[#E8C96D]">Ecosystem</span>
            </h3>
            <ul className="mt-5 space-y-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-black">
              <li>
                <a
                  href="https://myspaak.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  My Spaak
                </a>
              </li>
              <li>
                <a
                  href="https://spaakintelligence.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Spaak Intelligence
                </a>
              </li>
              <li>
                <Link
                  to="/ai"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Spaak Training
                </Link>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.ventureStudioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Spaak Labs Venture Studio
                </a>
              </li>
              <li>
                <a
                  href="https://osip.decisionspaak.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  One Shot Innovation Program
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[24px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-black">
              Company
            </h3>
            <ul className="mt-5 space-y-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-black">
              <li>
                <Link
                  to="/impact"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Our Impact
                </Link>
              </li>
              <li>
                <Link
                  to="/our-spaak"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Our Spaak
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#B5922A] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-between">
            <div>
              <p className="text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02] max-w-md lg:ml-auto">
                Have a project, research partnership, or team training in mind?
              </p>
              <button
                type="button"
                onClick={() => onOpenGetInTouch()}
                className="btn-eccentric mt-4 rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[16px] font-bold text-[#0D0A02] cursor-pointer"
              >
                Get in touch
              </button>
            </div>
            <p className="mt-6 text-sm text-[#A6A69F]">
              {CONTACT_DETAILS.email} · WhatsApp: {CONTACT_DETAILS.whatsappDisplay}
            </p>
          </div>
        </div>

        {/* Large centered DecisionSpaak logo */}
        <div className="pt-8 pb-6 flex items-center justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center hover:opacity-85 transition-opacity"
            aria-label="DecisionSpaak Group Home"
          >
            <img
              src="/assets/logo.png"
              alt="DecisionSpaak Group"
              className="w-[340px] sm:w-[520px] md:w-[680px] lg:w-[780px] h-auto object-contain"
            />
          </Link>
        </div>
      </div>
    </footer>
  )
}
