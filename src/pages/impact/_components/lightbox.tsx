import { AnimatePresence, motion } from 'framer-motion'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { enlargeFaces, isFace, photos } from '../content'

type LightboxContextValue = { open: (index: number) => void }

const LightboxContext = createContext<LightboxContextValue | null>(null)

// Photos the viewer is allowed to open and step through
const viewable = photos
  .map((_, i) => i)
  .filter((i) => enlargeFaces || !isFace(i))

function useLightbox() {
  const ctx = useContext(LightboxContext)
  if (!ctx) throw new Error('useLightbox must be used inside LightboxProvider')
  return ctx
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<number | null>(null)

  const open = useCallback((index: number) => setCurrent(index), [])
  const close = useCallback(() => setCurrent(null), [])
  const step = useCallback(
    (direction: 1 | -1) =>
      setCurrent((c) => {
        if (c === null) return c
        const position = viewable.indexOf(c)
        const next = (position + direction + viewable.length) % viewable.length
        return viewable[next]
      }),
    [],
  )

  useEffect(() => {
    if (current === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [current, close, step])

  const value = useMemo(() => ({ open }), [open])
  const photo = current === null ? null : photos[current]

  const buttonClass =
    'absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur transition hover:bg-white/25 cursor-pointer'

  return (
    <LightboxContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {photo && current !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <div className="relative h-full w-full max-w-6xl">
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-contain"
              />
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation()
                close()
              }}
              className={`${buttonClass} right-4 top-4`}
            >
              ✕
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              className={`${buttonClass} left-3 top-1/2 -translate-y-1/2`}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              className={`${buttonClass} right-3 top-1/2 -translate-y-1/2`}
            >
              ›
            </button>
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
              {viewable.indexOf(current) + 1} / {viewable.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}

export function PhotoTile({
  index,
  className = '',
  priority = false,
}: {
  index: number
  sizes?: string
  className?: string
  priority?: boolean
}) {
  const { open } = useLightbox()
  const photo = photos[index]
  const locked = isFace(index) && !enlargeFaces

  if (locked) {
    return (
      <div
        className={`relative block overflow-hidden rounded-2xl bg-[#F3F3F0] ${className}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          style={{ objectPosition: photo.position }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={`Open photo: ${photo.alt}`}
      className={`group relative block overflow-hidden rounded-2xl bg-[#F3F3F0] cursor-pointer ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        style={{ objectPosition: photo.position }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </button>
  )
}
