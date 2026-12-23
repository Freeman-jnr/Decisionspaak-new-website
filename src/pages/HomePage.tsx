import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Reveal,
  StaggerWords,
  TiltCard,
  TypewriterText,
} from '../components/Motion'
import { ProjectInquiryWizard } from '../components/ProjectInquiryWizard'
import {
  CONTACT_DETAILS,
  HERO_SLIDES,
  PARTNER_ROW_1,
  PARTNER_ROW_2,
  PARTNER_ROW_3,
  TESTIMONIALS,
  type PartnerLogo,
} from '../data/siteData'

interface HomePageProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

type ArmTab = 'labs' | 'intelligence' | 'trainings'

function MarqueeRow({
  logos,
  direction,
}: {
  logos: PartnerLogo[]
  direction: 'left' | 'right'
}) {
  const repeated = [...logos, ...logos]
  return (
    <div className="marquee-track overflow-hidden w-full">
      <div
        className={`flex gap-6 sm:gap-10 w-max ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {repeated.map((logo, idx) => (
          <div
            key={`${logo.id}-${idx}`}
            className="flex h-[66px] w-[176px] sm:w-[192px] shrink-0 items-center justify-center rounded-[4px] bg-[#F3F3F0] px-5 py-2.5 transition-transform duration-300 hover:scale-105"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="max-h-[46px] max-w-[144px] w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function HomePage({ onOpenGetInTouch }: HomePageProps) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [activeArm, setActiveArm] = useState<ArmTab>('labs')
  const [testimonialIndex, setTestimonialIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  const currentSlide = HERO_SLIDES[slideIndex] ?? HERO_SLIDES[0]

  const orderedTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ]

  const handlePrevTestimonial = () => {
    setTestimonialIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    )
  }

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  return (
    <div>
      {/* 1. Full-Bleed Hero Slider (465:977) */}
      <section className="relative h-[680px] sm:h-[780px] lg:h-[900px] w-full overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              idx === slideIndex
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt="DecisionSpaak Hero"
              className="h-full w-full object-cover"
            />
            {slide.overlay && (
              <div className="absolute inset-0 bg-black/25 pointer-events-none" />
            )}
          </div>
        ))}

        {/* Hero Copy Overlay */}
        <div className="relative z-10 mx-auto h-full max-w-[1280px] px-6 sm:px-10 lg:px-20 flex flex-col justify-end pb-20 sm:pb-28">
          <div
            className={`max-w-[580px] ${
              currentSlide.align === 'center' ? 'text-center' : 'text-left'
            }`}
          >
            <h1
              className={`text-[38px] sm:text-[46px] lg:text-[50px] font-bold leading-[1.06] lg:leading-[52px] tracking-[-0.05em] ${
                currentSlide.theme === 'dark'
                  ? 'text-[#FEFCF6]'
                  : 'text-[#0D0A02]'
              }`}
            >
              We Supercharge Your{' '}
              <TypewriterText
                words={['Decisions', 'Ideas', 'Strategy', 'Ventures']}
                className="text-[#E8C96D]"
              />
            </h1>
            <p
              className={`mt-3 text-[16px] sm:text-[18px] leading-[27px] tracking-[-0.02em] ${
                currentSlide.theme === 'dark'
                  ? 'text-[#FEFCF6]/95'
                  : 'text-[#0D0A02]'
              }`}
            >
              We build interconnected ecosystems, business ventures and AI
              products, provide intelligence reports to decision-makers, and
              train teams and individuals, so humans can make smarter decisions.
            </p>
          </div>

          {/* Slide switcher dots */}
          <div className="mt-7 flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show hero slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === slideIndex
                    ? 'w-8 bg-[#E8C96D]'
                    : currentSlide.theme === 'dark'
                      ? 'w-2 bg-white/50 hover:bg-white/80'
                      : 'w-2 bg-black/25 hover:bg-black/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Intro + Everything We've Built, In One Spaak (471:1114) */}
      <section className="px-6 sm:px-10 lg:px-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <StaggerWords
            text="At DecisionSpaak, we move humanity forward. We supercharge everyday decisions for 1 in 100 humans. We make new ideas and existing businesses grow. We share what is possible through research and training, and we build tools that make hard problems easier to solve."
            className="max-w-[952px] text-[26px] sm:text-[34px] lg:text-[40px] font-normal leading-[1.4] lg:leading-[60px] tracking-[-0.04em] text-[#0D0A02]"
            staggerMs={26}
          />

          <div className="mt-16 lg:mt-24 flex justify-end">
            <Reveal direction="left" delay={120} className="w-full md:w-[647px]">
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-[-0.04em] text-[#030712]">
                Everything We&apos;ve Built, In One Spaak.
              </h2>
              <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                MySpaak is where all our work lives. MySpaak brings together
                solutions for the decisions in everyday human life. From
                software solutions to hardware products and services, it&apos;s
                one place for the Spaak to Supercharge your Decisions.
              </p>
              <div className="mt-8">
                <a
                  href="https://myspaak.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-eccentric inline-flex items-center justify-center rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-5 py-2.5 text-[17px] sm:text-[18px] font-bold leading-[27px] tracking-[-0.03em] text-[#0D0A02]"
                >
                  Explore MySpaak
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Trusted By Marquee Grid (87:318) */}
      <section className="px-6 sm:px-10 lg:px-20 py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <Reveal direction="up">
            <h2 className="text-center text-[30px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-[#0D0A02]">
              Trusted by
            </h2>
          </Reveal>

          <Reveal direction="scale" delay={100} className="mt-10 space-y-6">
            <MarqueeRow logos={PARTNER_ROW_1} direction="left" />
            <div className="mx-auto max-w-[1061px]">
              <MarqueeRow logos={PARTNER_ROW_2} direction="right" />
            </div>
            <MarqueeRow logos={PARTNER_ROW_3} direction="left" />
          </Reveal>
        </div>
      </section>

      {/* 4. How we Spaak The World (376:1274 + High-fi 9:5 / 31:67 / 31:81) */}
      <section className="bg-[#FAF8F1] border-y border-[#E8C96D] px-6 sm:px-10 lg:px-20 py-14 lg:py-20 mt-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal direction="up" className="max-w-[792px]">
            <h2 className="text-[30px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-[#0D0A02]">
              How we Spaak The World
            </h2>
            <p className="mt-2 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
              Three arms sit at the core of DecisionSpaak: Spaak Labs, Spaak
              Intelligence and Spaak Trainings. Each one helps humans and
              organizations in a different way.
            </p>
          </Reveal>

          {/* Pill Tabs */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-2 sm:gap-4 rounded-[64px] bg-[#F3F3F0] border border-[#E8E8E4] px-3 sm:px-4 py-2">
            {(
              [
                { id: 'labs', label: 'Spaak Labs' },
                { id: 'intelligence', label: 'Spaak Intelligence' },
                { id: 'trainings', label: 'Spaak Trainings' },
              ] as const
            ).map((tab) => {
              const isActive = activeArm === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveArm(tab.id)}
                  className={`rounded-[64px] px-5 sm:px-7 py-2 text-[16px] sm:text-[18px] leading-[27px] transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#E8C96D] font-bold tracking-[-0.04em] text-[#0D0A02] scale-[1.03] shadow-2xs'
                      : 'font-normal tracking-[-0.02em] text-[#0D0A02] hover:bg-black/[0.04]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Panel Card */}
          <div
            key={activeArm}
            className="animate-tab-in mt-8 rounded-[16px] bg-[#FEFDFB] border border-[#E8E8E4] px-6 py-8 sm:px-10 sm:py-12"
          >
            {activeArm === 'labs' && (
              <div>
                <div className="max-w-[737px]">
                  <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                    Spaak Labs - Innovation and AI Labs
                  </h3>
                  <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                    Spaak Labs is our Innovation and AI ecosystem that builds
                    technology solutions to supercharge human decisions. We
                    design, prototype, and scale AI-powered products through
                    rapid prototyping, applied AI engineering, and venture
                    building, turning complex challenges into working products
                    from first idea to launch. We help individuals, startups,
                    enterprises, and teams think faster, decide better, and
                    execute with confidence.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Spaak Labs Venture Studio */}
                  <div className="flex flex-col gap-5">
                    <h4 className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-[#0D0A02]">
                      Spaak Labs Venture Studio
                    </h4>
                    <TiltCard>
                      <div className="group relative h-[360px] sm:h-[400px] overflow-hidden rounded-[24px] p-6 sm:p-8 flex flex-col justify-end shadow-md">
                        <img
                          src="/assets/spaak/venture-studio.png"
                          alt="Spaak Labs Venture Studio"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/45 transition-opacity group-hover:bg-black/35" />
                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                          <p className="max-w-[289px] text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#FEFCF6]">
                            Supercharging innovators and founding teams.
                          </p>
                          <a
                            href={CONTACT_DETAILS.ventureStudioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-eccentric shrink-0 self-start sm:self-end rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-4 py-2 text-[16px] sm:text-[17px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02] cursor-pointer whitespace-nowrap"
                          >
                            See Venture Studio
                          </a>
                        </div>
                      </div>
                    </TiltCard>
                  </div>

                  {/* One-Shot Innovation Program */}
                  <div className="flex flex-col gap-5">
                    <h4 className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-[#0D0A02]">
                      One - Shot Innovation Program
                    </h4>
                    <TiltCard>
                      <div className="group relative h-[360px] sm:h-[400px] overflow-hidden rounded-[24px] p-6 sm:p-8 flex flex-col justify-end shadow-md">
                        <img
                          src="/assets/spaak/one-shot.png"
                          alt="One-Shot Innovation Program"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/45 transition-opacity group-hover:bg-black/35" />
                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                          <p className="max-w-[289px] text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#FEFCF6]">
                            We help early founders and innovators bring their
                            ideas to life.
                          </p>
                          <a
                            href="https://osip.decisionspaak.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-eccentric shrink-0 self-start sm:self-end rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-4 py-2 text-[16px] sm:text-[17px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02] cursor-pointer whitespace-nowrap"
                          >
                            Explore The Program
                          </a>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                </div>
              </div>
            )}

            {activeArm === 'intelligence' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                    Spaak Intelligence - Research and Intelligence
                  </h3>
                  <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                    Supercharge your decisions with our intelligence reports. We
                    research markets, track trends, analyze competitors and turn
                    complex information into insights you or your business
                    needs. The goal is to make information useful for better
                    decisions
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="https://spaakintelligence.com"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-eccentric inline-flex items-center justify-center rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[17px] sm:text-[18px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02]"
                    >
                      Explore Spaak Intelligence
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenGetInTouch('Insights & Report')}
                      className="inline-flex items-center justify-center rounded-[32px] border border-[#E8E8E4] hover:border-[#0D0A02] transition-colors px-5 py-2.5 text-[16px] font-medium text-[#0D0A02] cursor-pointer"
                    >
                      Commission a report
                    </button>
                  </div>
                </div>

                {/* Floating Overlapping Report Covers matching 31:67 */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="relative h-[430px] sm:h-[520px] w-full max-w-[490px]">
                    <img
                      src="/assets/spaak/report-qse.png"
                      alt="QSE Top Price Gainers in Q2 2026 Report"
                      className="animate-float-gentle absolute left-0 top-0 h-[310px] sm:h-[380px] w-[235px] sm:w-[290px] rounded-[16px] object-cover shadow-lg border border-black/5"
                    />
                    <img
                      src="/assets/spaak/report-hawkers.png"
                      alt="Hawkers Ecosystem in Nigeria Report"
                      style={{ animationDelay: '1.2s' }}
                      className="animate-float-gentle absolute right-0 bottom-0 h-[310px] sm:h-[380px] w-[235px] sm:w-[290px] rounded-[16px] object-cover shadow-xl border border-black/5"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeArm === 'trainings' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                    Spaak Training- Innovation and AI Training
                  </h3>
                  <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                    Supercharge your team and career with Innovation and AI
                    training. We provide innovation, AI analytics and business
                    intelligence training for individuals, teams and
                    organizations. We offer live training programs and a library
                    of existing materials your team can use to learn faster.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/ai"
                      className="btn-eccentric inline-flex items-center justify-center rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[17px] sm:text-[18px] font-bold leading-[27px] tracking-[-0.04em] text-[#0D0A02]"
                    >
                      Visit Our Training Website
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <TiltCard maxTilt={4}>
                    <div className="rounded-[24px] bg-[#FAF8F1] border border-[#E8E8E4] p-7 sm:p-9 space-y-5">
                      <div className="inline-block rounded-full bg-[#E8C96D] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D0A02]">
                        Live Cohorts &amp; Library
                      </div>
                      <h4 className="text-xl font-bold text-[#0D0A02]">
                        Built for immediate workplace application
                      </h4>
                      <ul className="space-y-3 text-[15px] text-[#3A3832]">
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#E8C96D] shrink-0" />
                          <span>
                            Innovation, AI analytics &amp; business intelligence
                            tracks
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#E8C96D] shrink-0" />
                          <span>
                            Live instructor-led corporate workshops &amp;
                            executive coaching
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#E8C96D] shrink-0" />
                          <span>
                            On-demand learning library for faster team
                            onboarding
                          </span>
                        </li>
                      </ul>
                    </div>
                  </TiltCard>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. What Our Partners Say (306:1157) */}
      <section className="px-6 sm:px-10 lg:px-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <Reveal direction="right" className="max-w-[330px]">
            <h2 className="text-[30px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
              What Our{' '}
              <span className="font-bold text-[40px] sm:text-[50px] leading-[45px] text-[#E8C96D]">
                Partners
              </span>{' '}
              Say
            </h2>
            <img
              src="/assets/icons/partners-underline.svg"
              alt=""
              className="mt-3 w-[193px]"
            />
          </Reveal>

          <div
            key={testimonialIndex}
            className="animate-tab-in mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {orderedTestimonials.map((item, idx) => {
              const isFeatured = idx === 0
              return (
                <article
                  key={item.id}
                  onClick={() => {
                    if (!isFeatured) {
                      setTestimonialIndex(
                        (testimonialIndex + idx) % TESTIMONIALS.length,
                      )
                    }
                  }}
                  className={`rounded-[16px] bg-[#FEFDFB] border border-[#F3F3F0] p-6 transition-all duration-300 ${
                    isFeatured
                      ? 'shadow-[0_24px_36px_-8px_rgba(0,0,0,0.09)] text-[#0D0A02] scale-[1.01]'
                      : 'text-[#B8B7B0] hover:text-[#5A5851] hover:-translate-y-1 cursor-pointer'
                  }`}
                >
                  <p className="text-[16.5px] sm:text-[18px] leading-[27px] tracking-[-0.02em]">
                    {item.quote}
                  </p>
                  <div className="mt-6">
                    <p
                      className={`text-[18px] font-bold leading-[27px] tracking-[-0.04em] ${
                        isFeatured ? 'text-[#161103]' : ''
                      }`}
                    >
                      {item.author}
                    </p>
                    <p className="text-[14px] tracking-[-0.02em] mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Prev / Next Controls matching Figma */}
          <div className="mt-12 flex items-center justify-center gap-8">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F0] border border-[#A6A69F]/50 hover:bg-[#E8E8E4] hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <img
                src="/assets/icons/angle-left.svg"
                alt=""
                className="h-5 w-5"
              />
            </button>
            <button
              type="button"
              onClick={handleNextTestimonial}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8C96D] hover:bg-[#DFBA51] hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <img
                src="/assets/icons/angle-right.svg"
                alt=""
                className="h-5 w-5"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Dark Lead-Capture Section with Inline 3-Step Form (401:1053) */}
      <section className="bg-[#0D0A02] px-6 sm:px-10 lg:px-20 py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="right" className="lg:col-span-5 space-y-8">
            <p className="text-[22px] sm:text-[26px] font-normal leading-[31.2px] tracking-[-0.04em] text-[#FEFCF6]">
              Ready to transform your business with data-driven solutions? Get
              in touch with our team today.
            </p>
            <h2 className="text-[38px] sm:text-[48px] lg:text-[50px] font-bold leading-[45px] tracking-[-0.04em] text-[#E8C96D] uppercase">
              LET&apos;S BRING YOUR{' '}
              <TypewriterText
                words={['IDEAS', 'VISION', 'GOALS', 'FUTURE']}
                typingSpeed={95}
                pauseMs={1600}
              />{' '}
              TO LIFE
            </h2>
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-7 lg:pl-6">
            <ProjectInquiryWizard />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
