import { ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Reveal, StaggerWords, TypewriterText } from '../components/Motion'
import { ABOUT_COPY, TEAM_MEMBERS } from '../data/siteData'

interface AboutPageProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

function GeometricClusterGraphic({ label }: { label: string }) {
  return (
    <div
      className="group flex items-center justify-center py-4"
      aria-label={`${label} illustration`}
    >
      <div className="relative h-64 w-72">
        <div className="animate-float-slow absolute left-4 top-2 h-[140px] w-[140px] rounded-[8px] bg-[#D9D9D9] transition-colors duration-300 group-hover:bg-[#E8C96D]/45" />
        <div className="animate-float-alt absolute right-2 top-8 h-[140px] w-[140px] rounded-[8px] bg-[#D9D9D9] transition-colors duration-300 group-hover:bg-[#174F89]/20" />
        <div className="animate-float-tilt absolute left-8 bottom-2 h-[140px] w-[140px] rounded-[8px] bg-[#D9D9D9] transition-colors duration-300 group-hover:bg-[#E8C96D]/70" />
      </div>
    </div>
  )
}

export function AboutPage({ onOpenGetInTouch }: AboutPageProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null)
  const [spaaklersOpen, setSpaaklersOpen] = useState(false)
  const [solgentOpen, setSolgentOpen] = useState(false)

  const scrollTeam = (direction: 'left' | 'right') => {
    const container = carouselRef.current
    if (!container) return
    const offset = direction === 'left' ? -330 : 330
    container.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero (102:6) */}
      <section className="px-6 sm:px-10 lg:px-20 pt-36 sm:pt-44 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[846px] text-center">
          <Reveal direction="up">
            <h1 className="text-[36px] sm:text-[46px] lg:text-[50px] font-bold leading-[1.08] lg:leading-[52px] tracking-[-0.05em] text-[#0D0A02]">
              We Are The{' '}
              <TypewriterText
                words={['Innovator’s Innovators', 'Decision Builders', 'Future Makers']}
                typingSpeed={75}
                pauseMs={2000}
                className="text-[#0D0A02]"
              />
            </h1>
          </Reveal>
          <Reveal direction="up" delay={150}>
            <p className="mt-6 text-[16px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#161103]/70">
              {ABOUT_COPY.heroSubtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Mission (82:10 + 184:2) */}
      <section className="px-6 sm:px-10 lg:px-20 py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <Reveal direction="right" className="md:col-span-6">
            <h2 className="text-[30px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-[#0D0A02]">
              Our Mission
            </h2>
            <StaggerWords
              text={ABOUT_COPY.mission}
              className="mt-6 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]"
              staggerMs={20}
            />
          </Reveal>
          <Reveal
            direction="scale"
            delay={120}
            className="md:col-span-6 flex justify-center md:justify-end"
          >
            <GeometricClusterGraphic label="Our Mission" />
          </Reveal>
        </div>
      </section>

      {/* Our Vision (82:11 + 184:3) */}
      <section className="px-6 sm:px-10 lg:px-20 py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <Reveal
            direction="scale"
            delay={120}
            className="md:col-span-6 order-2 md:order-1 flex justify-center md:justify-start"
          >
            <GeometricClusterGraphic label="Our Vision" />
          </Reveal>
          <Reveal direction="left" className="md:col-span-6 order-1 md:order-2">
            <h2 className="text-[30px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-[#0D0A02]">
              Our Vision
            </h2>
            <StaggerWords
              text={ABOUT_COPY.vision}
              className="mt-6 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]"
              staggerMs={20}
            />
          </Reveal>
        </div>
      </section>

      {/* Our Values (121:26) */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24">
        <div className="mx-auto max-w-[1191px]">
          <Reveal direction="up">
            <h2 className="text-center text-[30px] sm:text-[34px] font-medium leading-[40.8px] tracking-[-0.04em] text-[#0D0A02]">
              Our Values
            </h2>
          </Reveal>

          <Reveal direction="scale" delay={100}>
            <div className="mt-8 rounded-[32px] bg-[#E5F0FF] px-6 py-12 sm:px-14 sm:py-16">
              <p className="mx-auto max-w-[940px] text-[22px] sm:text-[30px] lg:text-[34px] leading-[1.65] font-normal tracking-[-0.04em] text-[#0D0A02]">
                Our{' '}
                <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#174F89] px-4 py-1.5 font-medium text-[#FEFCF6] align-middle mx-1 transition-transform duration-300 hover:-rotate-2 hover:scale-105 cursor-default">
                  <img
                    src="/assets/icons/people.svg"
                    alt=""
                    className="h-[19px] w-[24px] shrink-0"
                  />
                  <span>People</span>
                </span>{' '}
                at DecisionSpaak deliver solutions that enable better living
                with an entrepreneurial mindset. With the right People, we power
                the right{' '}
                <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#FEFCF6] px-4 py-1.5 font-medium text-[#174F89] align-middle mx-1 transition-transform duration-300 hover:rotate-1 hover:scale-105 cursor-default shadow-2xs">
                  <img
                    src="/assets/icons/product-innovation.svg"
                    alt=""
                    className="h-[26px] w-[24px] shrink-0"
                  />
                  <span>Products &amp; Systems</span>
                </span>{' '}
                in{' '}
                <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#E8C96D] px-4 py-1.5 font-medium text-[#174F89] align-middle mx-1 transition-transform duration-300 hover:-rotate-2 hover:scale-105 cursor-default">
                  <img
                    src="/assets/icons/partnership.svg"
                    alt=""
                    className="h-[15px] w-[24px] shrink-0"
                  />
                  <span>Partnership</span>
                </span>{' '}
                with enablers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Meet the Innovators’ Innovators Supercharging Human Decisions */}
      <section className="px-6 sm:px-10 lg:px-20 pt-10 pb-24">
        <div className="mx-auto max-w-[1280px]">
          <Reveal direction="up">
            <h2 className="mx-auto max-w-[780px] text-center text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
              Meet the Innovators’ Innovators Supercharging Human Decisions
            </h2>
          </Reveal>

          <div className="mt-10 space-y-5">
            {/* Collapsible 1: SPAAKLERS (Core Team) */}
            <div className="rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] overflow-hidden">
              <button
                type="button"
                onClick={() => setSpaaklersOpen((prev) => !prev)}
                aria-expanded={spaaklersOpen}
                className="flex w-full items-center justify-between px-6 sm:px-8 py-5 text-left hover:bg-[#FAF8F1] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <ChevronRight
                    size={22}
                    className={`text-[#0D0A02] transition-transform duration-300 ${
                      spaaklersOpen ? 'rotate-90 text-[#B5922A]' : ''
                    }`}
                  />
                  <span className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#0D0A02]">
                    SPAAKLERS
                  </span>
                </div>
                <span className="rounded-full bg-[#F3F3F0] px-3.5 py-1 text-xs font-medium text-[#706F6A]">
                  {spaaklersOpen ? 'Hide core team' : 'Click to view team'}
                </span>
              </button>

              {spaaklersOpen && (
                <div className="animate-tab-in px-6 sm:px-8 pb-8 pt-2 border-t border-[#E8E8E4]">
                  <div
                    ref={carouselRef}
                    className="no-scrollbar mt-4 flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory"
                  >
                    {TEAM_MEMBERS.map((member) => (
                      <article
                        key={member.id}
                        className="group relative h-[400px] w-[280px] sm:w-[302px] shrink-0 snap-start overflow-hidden rounded-tl-[16px] rounded-br-[16px] bg-[#17140D] transition-transform duration-300 hover:-translate-y-1.5"
                      >
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B2516] to-[#0D0A02] p-6 text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E8C96D]/20 border border-[#E8C96D]/50 text-3xl font-bold text-[#E8C96D]">
                              {member.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)}
                            </div>
                            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#E8C96D]/80">
                              Spaakler
                            </p>
                          </div>
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0A02]/90 via-[#0D0A02]/60 to-transparent p-5 pt-14 text-[#FEFCF6]">
                          <h3 className="text-[22px] font-medium leading-tight tracking-[-0.03em]">
                            {member.name}
                          </h3>
                          <p className="mt-1 text-[14.5px] text-[#E8C96D]">
                            {member.role}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenGetInTouch('Others')}
                      className="btn-eccentric rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[15px] font-bold text-[#0D0A02] cursor-pointer"
                    >
                      Work with our team
                    </button>

                    <div className="flex items-center gap-4 sm:gap-6">
                      <button
                        type="button"
                        onClick={() => scrollTeam('left')}
                        aria-label="Scroll team left"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F3F0] border border-[#A6A69F]/50 hover:bg-[#E8E8E4] hover:scale-110 active:scale-95 transition-all cursor-pointer"
                      >
                        <img
                          src="/assets/icons/angle-left.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollTeam('right')}
                        aria-label="Scroll team right"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8C96D] hover:bg-[#DFBA51] hover:scale-110 active:scale-95 transition-all cursor-pointer"
                      >
                        <img
                          src="/assets/icons/angle-right.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Collapsible 2: SOLGENT Advisory Network (under Core Team) */}
            <div className="rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] overflow-hidden">
              <button
                type="button"
                onClick={() => setSolgentOpen((prev) => !prev)}
                aria-expanded={solgentOpen}
                className="flex w-full items-center justify-between px-6 sm:px-8 py-5 text-left hover:bg-[#FAF8F1] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <ChevronRight
                    size={22}
                    className={`text-[#0D0A02] transition-transform duration-300 ${
                      solgentOpen ? 'rotate-90 text-[#B5922A]' : ''
                    }`}
                  />
                  <span className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#0D0A02]">
                    SOLGENT Advisory Network
                  </span>
                </div>
                <span className="rounded-full bg-[#F3F3F0] px-3.5 py-1 text-xs font-medium text-[#706F6A]">
                  {solgentOpen ? 'Hide' : 'TBA'}
                </span>
              </button>

              {solgentOpen && (
                <div className="animate-tab-in px-6 sm:px-8 pb-8 pt-6 border-t border-[#E8E8E4] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5">
                    <span className="inline-block rounded-full bg-[#E8C96D] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D0A02]">
                      TBA
                    </span>
                    <h3 className="mt-4 text-[24px] font-medium tracking-[-0.03em] text-[#0D0A02]">
                      SOLGENT Advisory Network
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#706F6A]">
                      Our global network of strategic advisors, domain leaders,
                      and ecosystem enablers supporting DecisionSpaak ventures
                      and research initiatives will be unveiled soon.
                    </p>
                  </div>
                  <div className="md:col-span-7">
                    <div className="overflow-hidden rounded-[20px] border border-[#E8E8E4]">
                      <img
                        src="/assets/solgent-advisory.png"
                        alt="SOLGENT Advisory Network"
                        className="w-full h-[260px] sm:h-[320px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
