import {
  ArrowRight,
  ChevronDown,
  Fingerprint,
  Moon,
  Play,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Motion'
import { CorporateTrainingForm } from './ai/CorporateTrainingForm'
import { PartnerLogos } from './ai/PartnerLogos'
import { ShaderBackground } from './ai/ShaderBackground'

function useCountUp(target: number, duration = 1200, start = true) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf = 0
    const startTime = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, start])
  return value
}

const PROGRAMS = [
  {
    label: 'For Teams',
    title: 'Group Training',
    body: 'Virtual & on-site AI delivery designed to supercharge how your organization, community, and ecosystem make decisions.',
    image: '/assets/ai/Tutoring.jpg',
    href: '#apply',
  },
  {
    label: 'For Individuals',
    title: 'Individual Training',
    body: 'Self-paced, expert-led modules that turn curiosity into real-world capabilities and accelerate your career in AI.',
    image: '/assets/ai/individual-training.jpg',
    href: '#apply',
  },
  {
    label: 'Scholarship',
    title: 'AI Scholarship Fund',
    tag: 'Closed',
    body: 'Our ₦50M scholarship initiative preparing African professionals and students with certified AI skills for future jobs.',
    image: '/assets/ai/scholarship.jpg',
    href: 'https://businessday.ng/technology/article/decisionspaak-unveils-n50m-ai-scholarship-drive-to-prepare-africans-for-future-jobs/',
    isExternal: true,
    id: 'scholarship',
  },
  {
    label: 'Online Courses',
    title: 'Executive & Online Courses',
    body: 'Practical, industry-aligned AI courses spanning prompt engineering, sales, marketing, and product leadership.',
    image: '/assets/ai/hero-bulb.jpg',
    href: '#courses',
  },
]

const COURSES = [
  {
    title: 'AI 101: Prompt Engineering',
    description:
      'Master the fundamentals of Artificial Intelligence and learn to craft powerful prompts that unlock the full potential of AI tools — no technical background required.',
    href: 'https://goverticul.io/courses/artificial-intelligence-101-prompt-engineering-beginners-0645',
    youtubeId: '1t72054rFi4',
  },
  {
    title: 'AI for Sales & Marketing',
    description:
      'Supercharge your revenue pipeline with AI-driven strategies. Learn how to use AI tools to generate leads, personalise outreach, and close deals faster.',
    href: 'https://goverticul.io/courses/ai-sales-marketing-b000',
    youtubeId: 'l7Kex_71htY',
  },
  {
    title: 'AI for Product & Project Managers',
    description:
      'Equip yourself with the AI skills to lead smarter product roadmaps, streamline project delivery, and make data-driven decisions that move the needle.',
    href: 'https://goverticul.io/courses/artificial-intelligence-product-project-managers-1d40',
    youtubeId: 'z8mD1ExmMHM',
  },
]

const NEWS_ITEMS = [
  {
    href: 'https://businessday.ng/technology/article/decisionspaak-unveils-n50m-ai-scholarship-drive-to-prepare-africans-for-future-jobs/',
    image: '/assets/ai/news-event.jpg',
    alt: 'DecisionSpaak AI scholarship event',
    outlet: 'BUSINESS DAY',
    category: 'Technology',
    title:
      'DecisionSpaak unveils N50m AI scholarship drive to prepare Africans for future jobs',
    summary:
      'DecisionSpaak has announced a new AI scholarship initiative aimed at equipping African students with the skills needed for the future job market.',
  },
  {
    href: 'https://punchng.com/decisionspaak-to-train-10m-africans-in-ai-skills/',
    image: '/assets/ai/news-ceo.jpg',
    alt: 'Philip Ade-Akanbi, CEO DecisionSpaak Technologies, on stage',
    outlet: 'PUNCH',
    category: 'Newspapers',
    title: 'DecisionSpaak to train 10M Africans in AI skills',
    summary:
      'The Founder and Chief Executive Officer of DecisionSpaak, Philip Ade-Akanbi, has unveiled plans to train 10 million Africans on artificial intelligence by December 2026.',
  },
]

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const count = useCountUp(1056000, 1200, inView)

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D0A02] pt-36 pb-24 md:pt-40 md:pb-32 px-6 sm:px-10"
    >
      <ShaderBackground />

      <div className="relative z-10 mx-auto max-w-[960px] text-center">
        <h1 className="text-[40px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.08] tracking-[-0.04em] text-[#FEFCF6] mb-10">
          Training the{' '}
          <span className="inline-flex items-center gap-2">
            <Fingerprint
              className="inline-block h-8 w-8 md:h-12 md:w-12 text-[#E8C96D]"
              strokeWidth={1.5}
            />
            <span className="text-[#E8C96D]">Future</span>
          </span>
          <span className="block">Today</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#FEFCF6]/80 mb-12 leading-relaxed">
          DecisionSpaak Group is on a mission to train{' '}
          <span className="text-[#FEFCF6] font-semibold">10M professionals on AI</span>. Through
          programs developed by Spaak Trainings, we have reached:
        </p>

        <div className="inline-flex flex-col items-center gap-3 mb-6">
          <div className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#FEFCF6]">
            <span className="text-[#E8C96D] tabular-nums">{count.toLocaleString()}</span>
            <span className="text-[#FEFCF6]/50 mx-2">/</span>
            <span>10,000,000</span>
          </div>
          <div className="text-sm text-[#FEFCF6]/75">learners trained</div>
          <div className="w-72 md:w-96 h-2.5 rounded-full bg-[#FEFCF6]/15 overflow-hidden mt-2">
            <div
              className="h-full bg-[#E8C96D] rounded-full transition-[width] duration-[1600ms] ease-out"
              style={{ width: inView ? '10.56%' : '0%' }}
            />
          </div>
        </div>
      </div>

      <a
        href="#training"
        aria-label="Scroll to training programs"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#FEFCF6]/80 hover:text-[#E8C96D] animate-bounce transition-colors"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  )
}

export function AiPage() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ai-theme') === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('ai-theme', isDark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [isDark])

  return (
    <div
      className={`transition-colors duration-300 ${
        isDark ? 'bg-[#0D0A02] text-[#FEFCF6]' : 'bg-[#FAFAF8] text-[#0D0A02]'
      }`}
    >
      {/* Floating Dark / Light Mode Switch */}
      <button
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        className={`fixed top-24 right-4 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md shadow-[0_6px_20px_rgba(13,10,2,0.12)] transition-colors duration-300 cursor-pointer ${
          isDark
            ? 'border-[#E8C96D]/40 bg-[#1A160D]/90 text-[#E8C96D] hover:bg-[#241E12]'
            : 'border-[#E8E8E4] bg-[#FEFDFB]/95 text-[#0D0A02] hover:border-[#E8C96D]'
        }`}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
      </button>

      <HeroSection />
      <PartnerLogos isDark={isDark} />

      {/* Our Programs */}
      <section
        id="training"
        className={`px-6 sm:px-10 lg:px-20 py-20 md:py-28 transition-colors duration-300 ${
          isDark ? 'bg-[#0D0A02]' : 'bg-[#FAFAF8]'
        }`}
      >
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <h2
              className={`text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] ${
                isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
              }`}
            >
              Our Programs
            </h2>
            <p className={`mt-4 text-base md:text-lg ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
              Whether you're building a team or building yourself, our programs meet you where you are.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
            {PROGRAMS.map(({ label, title, tag, body, image, href, isExternal, id }, i) => (
              <Reveal key={title} delay={i * 80}>
                <a
                  id={id}
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border hover:border-[#E8C96D] hover:-translate-y-1.5 transition-all duration-300 scroll-mt-28 ${
                    isDark
                      ? 'border-[#2C2618] bg-[#1A160D] shadow-[0_4px_20px_rgba(0,0,0,0.35)] hover:shadow-[0_14px_36px_rgba(232,201,109,0.12)]'
                      : 'border-[#E8E8E4] bg-[#FEFDFB] shadow-[0_4px_20px_rgba(13,10,2,0.04)] hover:shadow-[0_14px_36px_rgba(13,10,2,0.08)]'
                  }`}
                >
                  <div className={`relative aspect-[16/10] w-full overflow-hidden ${isDark ? 'bg-[#14110A]' : 'bg-[#F3F3F0]'}`}>
                    <img
                      src={image}
                      alt={`${title} — Spaak Trainings`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {tag && (
                      <span className="absolute top-3 right-3 z-10 inline-flex items-center rounded-full bg-[#0D0A02]/90 text-[#FEFCF6] backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        {tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                          isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'
                        }`}
                      >
                        {label}
                      </span>
                      {tag && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isDark
                              ? 'bg-[#241E12] text-[#E8C96D] border-[#2C2618]'
                              : 'bg-[#FAF8F1] text-[#B5922A] border-[#E8E8E4]'
                          }`}
                        >
                          {tag}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-xl font-bold tracking-[-0.02em] mt-3 mb-3 leading-snug transition-colors ${
                        isDark
                          ? 'text-[#FEFCF6] group-hover:text-[#E8C96D]'
                          : 'text-[#0D0A02] group-hover:text-[#B5922A]'
                      }`}
                    >
                      {title}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
                      {body}
                    </p>

                    <div className="mt-auto pt-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-bold group-hover:gap-2.5 transition-all ${
                          isDark ? 'text-[#E8C96D]' : 'text-[#B5922A]'
                        }`}
                      >
                        Learn more
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Online Courses with In-Page Video Previews */}
      <section
        id="courses"
        className={`px-6 sm:px-10 lg:px-20 py-24 md:py-32 transition-colors duration-300 ${
          isDark ? 'bg-[#14110A]' : 'bg-[#FAF8F1]'
        }`}
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <h2
              className={`text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] ${
                isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
              }`}
            >
              Learn at Your <span className="text-[#E8C96D]">Own Pace</span>
            </h2>
            <p className={`mt-4 ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
              Self-paced AI courses built for professionals — preview lessons below and enrol today on the Verticul platform.
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {COURSES.map(({ title, description, href, youtubeId }, i) => {
              const isPlaying = activeVideoId === youtubeId

              return (
                <Reveal key={title} delay={i * 90}>
                  <div
                    className={`group relative flex h-full flex-col rounded-2xl border overflow-hidden hover:border-[#E8C96D] hover:-translate-y-1 transition-all duration-300 ${
                      isDark
                        ? 'border-[#2C2618] bg-[#1A160D] hover:shadow-[0_14px_36px_rgba(232,201,109,0.12)]'
                        : 'border-[#E8E8E4] bg-[#FEFDFB] hover:shadow-[0_14px_36px_rgba(13,10,2,0.06)]'
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0D0A02]">
                      {isPlaying ? (
                        <div className="relative w-full h-full">
                          <iframe
                            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                            title={`${title} preview video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0 absolute inset-0"
                          />
                          <button
                            type="button"
                            onClick={() => setActiveVideoId(null)}
                            aria-label="Close video preview"
                            className="absolute top-2 right-2 z-20 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0D0A02]/80 text-[#FEFCF6] hover:bg-[#0D0A02] backdrop-blur-md transition-all shadow-md cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div
                          className="group/thumb relative w-full h-full cursor-pointer overflow-hidden"
                          onClick={() => setActiveVideoId(youtubeId)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              setActiveVideoId(youtubeId)
                            }
                          }}
                          aria-label={`Play preview for ${title}`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                            alt={`${title} course video thumbnail`}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
                            }}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                          />
                          <div className="absolute inset-0 bg-[#0D0A02]/30 group-hover/thumb:bg-[#0D0A02]/15 transition-colors" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0D0A02]/75 text-[#E8C96D] backdrop-blur-sm transition-transform duration-300 group-hover/thumb:scale-110 group-hover/thumb:bg-[#0D0A02] shadow-lg">
                              <Play className="h-5 w-5 fill-current ml-0.5" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col flex-1 p-6 sm:p-7">
                      <h3
                        className={`text-xl font-bold tracking-[-0.02em] mb-3 transition-colors leading-snug ${
                          isDark
                            ? 'text-[#FEFCF6] group-hover:text-[#E8C96D]'
                            : 'text-[#0D0A02] group-hover:text-[#B5922A]'
                        }`}
                      >
                        {title}
                      </h3>
                      <p className={`text-sm leading-relaxed flex-1 mb-6 ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
                        {description}
                      </p>

                      <div
                        className={`mt-auto pt-4 border-t flex items-center justify-end ${
                          isDark ? 'border-[#2C2618]' : 'border-[#E8E8E4]'
                        }`}
                      >
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${
                            isDark
                              ? 'text-[#E8C96D] hover:text-[#FEFCF6]'
                              : 'text-[#B5922A] hover:text-[#0D0A02]'
                          }`}
                        >
                          Enrol Now
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* YouTube Section */}
      <section
        className={`px-6 sm:px-10 lg:px-20 py-24 md:py-32 transition-colors duration-300 ${
          isDark ? 'bg-[#0D0A02]' : 'bg-[#FAFAF8]'
        }`}
      >
        <div className="mx-auto max-w-[1000px] text-center">
          <Reveal>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2 ${
                isDark ? 'text-[#E8C96D]' : 'text-[#B5922A]'
              }`}
            >
              <Play className="h-4 w-4" /> Watch
            </span>
            <h2
              className={`mt-4 mb-10 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] ${
                isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
              }`}
            >
              See Our <span className="text-[#E8C96D]">Impact</span> in Action
            </h2>

            <div
              className={`relative w-full aspect-[9/16] md:aspect-video max-h-[720px] mx-auto rounded-3xl overflow-hidden border bg-[#0D0A02] shadow-[0_14px_40px_rgba(13,10,2,0.08)] ${
                isDark ? 'border-[#2C2618]' : 'border-[#E8E8E4]'
              }`}
            >
              <iframe
                src="https://www.youtube.com/embed/YxScDmPLsz0?autoplay=1&mute=1&loop=1&playlist=YxScDmPLsz0&rel=0&modestbranding=1"
                title="DecisionSpaak AI Training"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>

            <a
              href="https://youtube.com/shorts/YxScDmPLsz0?si=qCphnZ8VJ4Byyslk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-eccentric inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full text-sm font-bold bg-[#E8C96D] hover:bg-[#DFBA51] text-[#0D0A02]"
            >
              Watch on YouTube <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Corporate Training Enquiry Form */}
      <CorporateTrainingForm isDark={isDark} />

      {/* Featured News Coverage */}
      <section
        id="news"
        className={`px-6 sm:px-10 lg:px-20 py-24 md:py-32 transition-colors duration-300 ${
          isDark ? 'bg-[#0D0A02]' : 'bg-[#FAFAF8]'
        }`}
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="mb-12">
            <span
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                isDark ? 'text-[#E8C96D]' : 'text-[#B5922A]'
              }`}
            >
              In the News
            </span>
            <h2
              className={`mt-3 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] ${
                isDark ? 'text-[#FEFCF6]' : 'text-[#0D0A02]'
              }`}
            >
              Featured Coverage
            </h2>
          </Reveal>

          <div className="space-y-12">
            {NEWS_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block relative rounded-3xl overflow-hidden border hover:border-[#E8C96D] hover:-translate-y-1 transition-all duration-300 ${
                    isDark
                      ? 'border-[#2C2618] bg-[#1A160D] hover:shadow-[0_14px_36px_rgba(232,201,109,0.12)]'
                      : 'border-[#E8E8E4] bg-[#FEFDFB] hover:shadow-[0_14px_36px_rgba(13,10,2,0.06)]'
                  }`}
                >
                  <div className="grid md:grid-cols-2">
                    <div
                      className={`relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden ${
                        isDark ? 'bg-[#14110A]' : 'bg-[#F3F3F0]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div
                        className={`flex items-center gap-2 text-sm mb-4 ${
                          isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'
                        }`}
                      >
                        <span
                          className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                            isDark
                              ? 'bg-[#241E12] border-[#2C2618] text-[#E8C96D]'
                              : 'bg-[#FAF8F1] border-[#E8E8E4] text-[#B5922A]'
                          }`}
                        >
                          {item.outlet}
                        </span>
                        <span>{item.category}</span>
                      </div>
                      <h3
                        className={`text-2xl md:text-3xl font-bold tracking-[-0.03em] leading-tight mb-4 transition-colors ${
                          isDark
                            ? 'text-[#FEFCF6] group-hover:text-[#E8C96D]'
                            : 'text-[#0D0A02] group-hover:text-[#B5922A]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className={`mb-6 leading-relaxed ${isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'}`}>
                        {item.summary}
                      </p>
                      <span
                        className={`inline-flex items-center font-bold text-sm transition-colors ${
                          isDark
                            ? 'text-[#FEFCF6] group-hover:text-[#E8C96D]'
                            : 'text-[#0D0A02] group-hover:text-[#B5922A]'
                        }`}
                      >
                        Read the article
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
