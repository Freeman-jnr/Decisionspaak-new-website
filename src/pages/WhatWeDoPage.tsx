import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Reveal, TiltCard, TypewriterText } from '../components/Motion'

interface WhatWeDoPageProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

export function WhatWeDoPage({ onOpenGetInTouch }: WhatWeDoPageProps) {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [hash])

  return (
    <div className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 pt-36 sm:pt-44 pb-24">
      <div className="mx-auto max-w-[1280px]">
        <Reveal direction="up" className="max-w-[792px]">
          <h1 className="text-[36px] sm:text-[46px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0D0A02]">
            How we{' '}
            <TypewriterText
              words={['Spaak The World', 'Build AI', 'Unlock Insights']}
              typingSpeed={80}
              pauseMs={1800}
              className="text-[#E8C96D]"
            />
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
            Three arms sit at the core of DecisionSpaak: Spaak Labs, Spaak
            Intelligence and Spaak Trainings. Each one helps people and
            organizations in a different way.
          </p>
        </Reveal>

        <div className="mt-14 space-y-12">
          {/* 1. Spaak Labs */}
          <Reveal direction="up">
            <section
              id="labs"
              className="scroll-mt-28 rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] p-7 sm:p-10 lg:p-12"
            >
              <span className="inline-block rounded-full bg-[#E8C96D] px-4 py-1 text-sm font-bold text-[#0D0A02]">
                Spaak Labs
              </span>
              <h2 className="mt-5 text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                Spaak Labs - Innovation and AI Labs
              </h2>
              <p className="mt-3 max-w-[737px] text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                Spaak Labs is our Innovation and AI ecosystem that builds
                technology solutions to supercharge human decisions. We design,
                prototype, and scale AI-powered products through rapid
                prototyping, applied AI engineering, and venture building,
                turning complex challenges into working products from first idea
                to launch.
              </p>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TiltCard>
                  <div className="group relative h-[340px] overflow-hidden rounded-[24px] p-7 flex flex-col justify-end shadow-md">
                    <img
                      src="/assets/spaak/venture-studio.png"
                      alt="Spaak Labs Venture Studio"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#FEFCF6]">
                          Spaak Labs Venture Studio
                        </h3>
                        <p className="mt-1 text-sm text-[#FEFCF6]/90">
                          Supercharging innovators and founding teams.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenGetInTouch('Building')}
                        className="btn-eccentric shrink-0 rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-4 py-2 text-sm font-bold text-[#0D0A02] cursor-pointer"
                      >
                        See venture studio
                      </button>
                    </div>
                  </div>
                </TiltCard>

                <TiltCard>
                  <div className="group relative h-[340px] overflow-hidden rounded-[24px] p-7 flex flex-col justify-end shadow-md">
                    <img
                      src="/assets/spaak/one-shot.png"
                      alt="One-Shot Innovation Program"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#FEFCF6]">
                          One - Shot Innovation Program
                        </h3>
                        <p className="mt-1 text-sm text-[#FEFCF6]/90">
                          We help early founders and innovators bring their ideas
                          to life.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenGetInTouch('Building')}
                        className="btn-eccentric shrink-0 rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-4 py-2 text-sm font-bold text-[#0D0A02] cursor-pointer"
                      >
                        Explore the program
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </section>
          </Reveal>

          {/* 2. Spaak Intelligence */}
          <Reveal direction="up">
            <section
              id="intelligence"
              className="scroll-mt-28 rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#E8C96D] px-4 py-1 text-sm font-bold text-[#0D0A02]">
                  Spaak Intelligence
                </span>
                <h2 className="mt-5 text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                  Spaak Intelligence - Research and Intelligence
                </h2>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                  Supercharge your decisions with our intelligence reports. We
                  research markets, track trends, analyze competitors and turn
                  complex information into insights you or your business needs.
                  The goal is to make information useful for better decisions.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenGetInTouch('Insights & Report')}
                  className="btn-eccentric mt-8 rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[16px] font-bold text-[#0D0A02] cursor-pointer"
                >
                  Explore Spaak Intelligence
                </button>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative h-[400px] sm:h-[460px] w-full max-w-[440px]">
                  <img
                    src="/assets/spaak/report-qse.png"
                    alt="QSE Top Price Gainers in Q2 2026 Report"
                    className="animate-float-gentle absolute left-0 top-0 h-[280px] sm:h-[340px] w-[210px] sm:w-[260px] rounded-[16px] object-cover shadow-lg border border-black/5"
                  />
                  <img
                    src="/assets/spaak/report-hawkers.png"
                    alt="Hawkers Ecosystem in Nigeria Report"
                    style={{ animationDelay: '1.2s' }}
                    className="animate-float-gentle absolute right-0 bottom-0 h-[280px] sm:h-[340px] w-[210px] sm:w-[260px] rounded-[16px] object-cover shadow-xl border border-black/5"
                  />
                </div>
              </div>
            </section>
          </Reveal>

          {/* 3. Spaak Trainings */}
          <Reveal direction="up">
            <section
              id="trainings"
              className="scroll-mt-28 rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#E8C96D] px-4 py-1 text-sm font-bold text-[#0D0A02]">
                  Spaak Trainings
                </span>
                <h2 className="mt-5 text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.04em] text-[#0D0A02]">
                  Spaak Training- Innovation and AI Training
                </h2>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]">
                  Supercharge your team and career with Innovation and AI
                  training. We provide innovation, AI analytics and business
                  intelligence training for individuals, teams and
                  organizations. We offer live training programs and a library
                  of existing materials your team can use to learn faster.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenGetInTouch('Training & Workshops')}
                  className="btn-eccentric mt-8 rounded-[32px] bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-2.5 text-[16px] font-bold text-[#0D0A02] cursor-pointer"
                >
                  Visit our training website
                </button>
              </div>

              <div className="lg:col-span-5">
                <TiltCard maxTilt={4}>
                  <div className="rounded-[24px] bg-[#FAF8F1] border border-[#E8E8E4] p-7 space-y-4">
                    <h3 className="text-xl font-bold text-[#0D0A02]">
                      Training Programs
                    </h3>
                    <ul className="space-y-3 text-[15px] text-[#3A3832]">
                      <li>• Innovation &amp; Structured Problem Solving</li>
                      <li>• Applied AI &amp; Analytics Workflows</li>
                      <li>• Business Intelligence for Teams &amp; Leaders</li>
                      <li>• On-demand Learning Library &amp; Toolkits</li>
                    </ul>
                  </div>
                </TiltCard>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
