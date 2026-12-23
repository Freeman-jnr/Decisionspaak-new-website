import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  CircuitBoard,
  Cpu,
  Fingerprint,
  GraduationCap,
  Play,
  User,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Motion'
import { CorporateTrainingForm } from './ai/CorporateTrainingForm'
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
    icon: Users,
    label: 'For Teams',
    title: 'Group Training',
    tagline: 'Train your team, community, and ecosystem on AI.',
    body: 'Virtual & on-site delivery designed to supercharge how your organization makes decisions with AI.',
    points: [
      'Custom curriculum tailored to your team',
      'Hands-on, decision-first workshops',
      'Virtual and physical delivery options',
    ],
    image: '/assets/ai/Tutoring.jpg',
    href: '#apply',
  },
  {
    icon: User,
    label: 'For Individuals',
    title: 'Individual Training',
    tagline: 'Grow your expertise and create more value with AI skills.',
    body: 'Self-paced, expert-led modules that turn curiosity into capabilities — and capabilities into career acceleration.',
    points: [
      'Self-paced, expert-led modules',
      'Build real-world AI projects',
      'Earn a recognized certification',
    ],
    image: '/assets/ai/individual-training.jpg',
    href: '#apply',
  },
]

const COURSES = [
  {
    icon: Cpu,
    tag: 'Beginner',
    title: 'AI 101: Prompt Engineering',
    description:
      'Master the fundamentals of Artificial Intelligence and learn to craft powerful prompts that unlock the full potential of AI tools — no technical background required.',
    href: 'https://goverticul.io/courses/artificial-intelligence-101-prompt-engineering-beginners-0645',
  },
  {
    icon: Bot,
    tag: 'Intermediate',
    title: 'AI for Sales & Marketing',
    description:
      'Supercharge your revenue pipeline with AI-driven strategies. Learn how to use AI tools to generate leads, personalise outreach, and close deals faster.',
    href: 'https://goverticul.io/courses/ai-sales-marketing-b000',
  },
  {
    icon: CircuitBoard,
    tag: 'Professional',
    title: 'AI for Product & Project Managers',
    description:
      'Equip yourself with the AI skills to lead smarter product roadmaps, streamline project delivery, and make data-driven decisions that move the needle.',
    href: 'https://goverticul.io/courses/artificial-intelligence-product-project-managers-1d40',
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
  return (
    <div className="bg-[#FAFAF8] text-[#0D0A02]">
      <HeroSection />

      {/* Training Programs */}
      <section id="training" className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 py-24 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="text-center max-w-2xl mx-auto mb-20">
            <span className="inline-flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#B5922A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#E8C96D]" />
              Our Programs
              <span aria-hidden="true" className="h-px w-8 bg-[#E8C96D]" />
            </span>
            <h2 className="mt-4 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] text-[#0D0A02]">
              Two paths. <span className="text-[#E8C96D]">One mission.</span>
            </h2>
            <p className="mt-4 text-base text-[#5C5952]">
              Whether you're building a team or building yourself, our programs meet you where you are.
            </p>
          </Reveal>

          <div className="flex flex-col gap-16 md:gap-24">
            {PROGRAMS.map(({ icon: Icon, label, title, tagline, body, points, image, href }, i) => {
              const flip = i % 2 === 1
              return (
                <Reveal key={title} delay={i * 100}>
                  <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                    <div className={flip ? 'md:order-2' : 'md:order-1'}>
                      <div className="group relative overflow-hidden rounded-3xl border border-[#E8E8E4] bg-[#FEFDFB] shadow-[0_12px_36px_rgba(13,10,2,0.06)]">
                        <img
                          src={image}
                          alt={`${title} — students learning digital AI skills`}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className={flip ? 'md:order-1' : 'md:order-2'}>
                      <div className="mb-5 inline-flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F1] border border-[#E8E8E4] text-[#B5922A]">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B5922A]">
                          {label}
                        </span>
                      </div>

                      <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] mb-3 text-[#0D0A02]">
                        {title}
                      </h3>
                      <p className="text-lg text-[#0D0A02] mb-3 font-medium leading-snug">{tagline}</p>
                      <p className="text-[#5C5952] mb-6 leading-relaxed">{body}</p>

                      <ul className="space-y-3 mb-8">
                        {points.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-sm text-[#0D0A02]">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8C96D]/25 text-[#B5922A]">
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={href}
                        className="btn-eccentric inline-flex items-center gap-2 rounded-full bg-[#E8C96D] hover:bg-[#DFBA51] px-6 py-3 text-sm font-bold text-[#0D0A02]"
                      >
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Online Courses */}
      <section id="courses" className="bg-[#FAF8F1] px-6 sm:px-10 lg:px-20 py-24 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B5922A]">
              <GraduationCap className="h-4 w-4" />
              Online Courses
            </span>
            <h2 className="mt-4 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] text-[#0D0A02]">
              Learn at Your <span className="text-[#E8C96D]">Own Pace</span>
            </h2>
            <p className="mt-4 text-[#5C5952]">
              Self-paced AI courses built for professionals — enrol today on the Verticul platform and start your AI journey.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {COURSES.map(({ icon: Icon, tag, title, description, href }, i) => (
              <Reveal key={title} delay={i * 90}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col rounded-3xl border border-[#E8E8E4] bg-[#FEFDFB] overflow-hidden hover:border-[#E8C96D] hover:-translate-y-1.5 hover:shadow-[0_14px_36px_rgba(13,10,2,0.06)] transition-all duration-300"
                >
                  <div aria-hidden="true" className="h-1.5 w-full bg-[#E8C96D]" />

                  <div className="flex flex-col flex-1 p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF8F1] border border-[#E8E8E4] text-[#B5922A] group-hover:bg-[#E8C96D]/20 transition-colors">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#F3F3F0] text-[#5C5952]">
                        {tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.02em] mb-3 text-[#0D0A02] group-hover:text-[#B5922A] transition-colors leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-[#5C5952] leading-relaxed flex-1">{description}</p>

                    <span className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-[#0D0A02] group-hover:text-[#B5922A] transition-colors">
                      Enrol Now
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Section */}
      <section className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 py-24 md:py-32">
        <div className="mx-auto max-w-[1000px] text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B5922A] inline-flex items-center justify-center gap-2">
              <Play className="h-4 w-4" /> Watch
            </span>
            <h2 className="mt-4 mb-10 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] text-[#0D0A02]">
              See Our <span className="text-[#E8C96D]">Impact</span> in Action
            </h2>

            <div className="relative w-full aspect-[9/16] md:aspect-video max-h-[720px] mx-auto rounded-3xl overflow-hidden border border-[#E8E8E4] bg-[#0D0A02] shadow-[0_14px_40px_rgba(13,10,2,0.08)]">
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
      <CorporateTrainingForm />

      {/* Featured News Coverage */}
      <section id="news" className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 py-24 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B5922A]">
              In the News
            </span>
            <h2 className="mt-3 text-[34px] sm:text-[42px] md:text-[48px] font-bold leading-[1.1] tracking-[-0.04em] text-[#0D0A02]">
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
                  className="group block relative rounded-3xl overflow-hidden border border-[#E8E8E4] bg-[#FEFDFB] hover:border-[#E8C96D] hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,10,2,0.06)] transition-all duration-300"
                >
                  <div className="grid md:grid-cols-2">
                    <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden bg-[#F3F3F0]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-sm text-[#5C5952] mb-4">
                        <span className="px-3 py-1 rounded-full bg-[#FAF8F1] border border-[#E8E8E4] text-[#B5922A] text-xs font-semibold">
                          {item.outlet}
                        </span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.03em] leading-tight mb-4 text-[#0D0A02] group-hover:text-[#B5922A] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[#5C5952] mb-6 leading-relaxed">{item.summary}</p>
                      <span className="inline-flex items-center text-[#0D0A02] group-hover:text-[#B5922A] font-bold text-sm transition-colors">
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
