import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

/**
 * Top viewport scroll progress bar in DecisionSpaak gold.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      setProgress(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#E8C96D] transition-[width] duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

/**
 * Cycles through words/phrases with a typewriter typing + deleting effect.
 */
export function TypewriterText({
  words,
  typingSpeed = 85,
  deletingSpeed = 48,
  pauseMs = 1700,
  className = '',
  showCaret = true,
}: {
  words: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
  className?: string
  showCaret?: boolean
}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(words[0] ?? '')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0) return
    const currentWord = words[wordIndex % words.length]

    let timeout: number

    if (!isDeleting && text === currentWord) {
      if (words.length === 1) return
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && text === '') {
      timeout = window.setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, 220)
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, Math.max(0, text.length - 1))
        : currentWord.slice(0, text.length + 1)

      timeout = window.setTimeout(
        () => setText(nextText),
        isDeleting ? deletingSpeed : typingSpeed,
      )
    }

    return () => window.clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs])

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span>{text}</span>
      {showCaret && (
        <span
          className="animate-caret ml-0.5 inline-block h-[0.88em] w-[3px] rounded-full bg-[#E8C96D] align-baseline"
          aria-hidden="true"
        />
      )}
    </span>
  )
}

/**
 * Scroll-triggered reveal with springy cubic-bezier easing.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'skew'
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform: Record<typeof direction, string> = {
    up: 'translate-y-7 opacity-0',
    down: '-translate-y-7 opacity-0',
    left: 'translate-x-8 opacity-0',
    right: '-translate-x-8 opacity-0',
    scale: 'scale-95 opacity-0',
    skew: 'translate-y-6 skew-y-2 opacity-0',
  }

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? 'translate-y-0 translate-x-0 scale-100 skew-y-0 opacity-100'
          : hiddenTransform[direction]
      } ${className}`}
    >
      {children}
    </div>
  )
}

/**
 * Word-by-word kinetic stagger reveal for editorial statements and headings.
 */
export function StaggerWords({
  text,
  className = '',
  staggerMs = 28,
}: {
  text: string
  className?: string
  staggerMs?: number
}) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          style={{ transitionDelay: `${Math.min(i * staggerMs, 900)}ms` }}
          className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] mr-[0.26em] ${
            visible
              ? 'translate-y-0 opacity-100 blur-0'
              : 'translate-y-4 opacity-0 blur-[2px]'
          }`}
        >
          {word}
        </span>
      ))}
    </p>
  )
}

/**
 * Interactive 3D perspective tilt wrapper for cards and feature showcases.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
  )

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    const rotateY = x * maxTilt * 2
    const rotateX = -y * maxTilt * 2
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`,
    )
  }

  const handleMouseLeave = () => {
    setTransform(
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    )
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
