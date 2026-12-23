import { Reveal, TiltCard, TypewriterText } from '../components/Motion'
import { CONTACT_DETAILS } from '../data/siteData'

interface ContactPageProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

const SOCIAL_LINKS = [
  { name: 'X', icon: '/assets/icons/x-logo.svg', href: 'https://x.com' },
  {
    name: 'LinkedIn',
    icon: '/assets/icons/linkedin-logo.svg',
    href: 'https://linkedin.com',
  },
  {
    name: 'YouTube',
    icon: '/assets/icons/youtube-logo.svg',
    href: 'https://youtube.com',
  },
  {
    name: 'GitHub',
    icon: '/assets/icons/github-logo.svg',
    href: 'https://github.com',
  },
  {
    name: 'Instagram',
    icon: '/assets/icons/instagram-logo.svg',
    href: 'https://instagram.com',
  },
]

export function ContactPage({ onOpenGetInTouch }: ContactPageProps) {
  return (
    <div className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 pt-36 sm:pt-44 pb-24">
      <div className="mx-auto max-w-[1280px]">
        {/* Header (474:1472) */}
        <Reveal direction="up" className="mx-auto max-w-[514px] text-center">
          <h1 className="text-[40px] sm:text-[50px] font-bold leading-[45px] tracking-[-0.05em] text-black">
            <TypewriterText
              words={['Get in touch', 'Say hello', 'Let’s build']}
              typingSpeed={85}
              pauseMs={1900}
            />
          </h1>
          <p className="mt-3 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-black">
            You can reach us anytime for project inquiries, partnerships, or
            training!
          </p>
        </Reveal>

        {/* Email & Phone Cards (474:1504) */}
        <div className="mx-auto mt-14 max-w-[1110px] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Email Card (Dark) */}
          <Reveal direction="right" delay={80}>
            <TiltCard maxTilt={5}>
              <a
                href="mailto:info@decisionspaak.com"
                className="group rounded-[16px] bg-[#0D0A02] px-6 py-8 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <img
                      src="/assets/icons/envelope.svg"
                      alt=""
                      className="h-[31px] w-[32px]"
                    />
                    <img
                      src="/assets/icons/arrow-up-right-gold.svg"
                      alt=""
                      className="h-[29px] w-[29px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <div className="mt-6">
                    <p className="text-[18px] leading-[27px] tracking-[-0.02em] text-[#FEFCF6]">
                      Email
                    </p>
                    <p className="mt-2 text-[22px] sm:text-[26px] leading-[31.2px] tracking-[-0.04em] text-[#E8C96D] break-all">
                      info@decisionspaak.com
                    </p>
                  </div>
                </div>

                <p className="mt-3 max-w-[278px] text-[14px] leading-normal tracking-[-0.02em] text-[#A6A69F]">
                  For project inquiries, partnerships, and general
                  correspondence.
                </p>
              </a>
            </TiltCard>
          </Reveal>

          {/* WhatsApp Card (Light) */}
          <Reveal direction="left" delay={140}>
            <TiltCard maxTilt={5}>
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[16px] bg-[#FEFCF6] border border-[#E8E8E4] px-6 py-8 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <img
                      src="/assets/icons/phone.svg"
                      alt=""
                      className="h-[32px] w-[32px]"
                    />
                    <img
                      src="/assets/icons/arrow-up-right-dark.svg"
                      alt=""
                      className="h-[29px] w-[29px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <div className="mt-6">
                    <p className="text-[18px] leading-[27px] tracking-[-0.02em] text-[#A6A69F]">
                      WhatsApp
                    </p>
                    <p className="mt-2 text-[22px] sm:text-[26px] leading-[31.2px] tracking-[-0.04em] text-[#0D0A02]">
                      {CONTACT_DETAILS.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <div className="mt-3 text-[14px] leading-normal tracking-[-0.02em] text-[#A6A69F]">
                  <p>Monday - Friday</p>
                  <p className="mt-1">9:00am - 6:00pm WAT</p>
                </div>
              </a>
            </TiltCard>
          </Reveal>
        </div>

        {/* Follow our socials (481:1039) */}
        <Reveal direction="up" delay={160}>
          <div
            className="mt-16 rounded-[16px] border border-[#E8C96D] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
            style={{
              backgroundImage:
                'linear-gradient(95.8deg, rgba(232, 201, 109, 0.04) 0%, rgba(130, 113, 61, 0.03) 100%)',
            }}
          >
            <h2 className="text-[28px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-black">
              Follow our socials
            </h2>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[8px] bg-[#FAFAF8] border border-[#E8E8E4] hover:border-[#E8C96D] hover:-translate-y-1 hover:shadow-sm transition-all duration-200 px-4 py-2"
                >
                  <img
                    src={social.icon}
                    alt=""
                    className="h-7 w-7 sm:h-8 sm:w-8"
                  />
                  <span className="font-[Poppins] text-[15px] sm:text-[16px] font-medium text-[#0D0A02]">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Quick 3-step brief launcher */}
        <Reveal direction="scale" delay={200} className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenGetInTouch()}
            className="btn-eccentric rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-7 py-3 text-[16px] font-bold text-[#0D0A02] cursor-pointer"
          >
            Start 3-step project brief
          </button>
        </Reveal>
      </div>
    </div>
  )
}
