import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '../content'
import { PhotoTile } from './lightbox'

const EASE = [0.22, 1, 0.36, 1] as const

const TILES = [
  { column: '1 / span 4', row: '1 / span 3' },
  { column: '5 / span 2', row: '1 / span 2' },
  { column: '5 / span 2', row: '3 / span 4' },
  { column: '1 / span 2', row: '4 / span 3' },
  { column: '3 / span 2', row: '4 / span 3' },
]

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#0D0A02] text-[#FEFCF6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-130 w-130 rounded-full bg-[#E8C96D]/10 blur-[140px]"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-20 pt-32 sm:px-8 sm:pt-36 md:px-12 lg:flex-row lg:items-center lg:gap-14 lg:px-16 lg:pb-28 lg:pt-40">
        <div className="min-w-0 lg:flex-1">
          <h1 className="font-sans font-bold tracking-[-0.04em] text-[clamp(2rem,5vw,4rem)] leading-[1.1]">
            {hero.lines.map((line, i) => (
              <motion.span
                key={line}
                className={`block ${i === 2 ? 'text-[#E8C96D]' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + i * 0.18,
                  ease: EASE,
                }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-lg text-base leading-relaxed text-[#FEFCF6]/75"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
          >
            {hero.intro}
          </motion.p>
        </div>

        <div
          className="grid h-105 w-full min-w-0 gap-2.5 sm:h-130 lg:h-150 lg:flex-1"
          style={{
            gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
            gridTemplateRows: 'repeat(6, minmax(0, 1fr))',
          }}
        >
          {hero.mosaic.map((photoIndex, i) => (
            <motion.div
              key={photoIndex}
              className="min-h-0 min-w-0"
              style={{ gridColumn: TILES[i].column, gridRow: TILES[i].row }}
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE }}
            >
              <PhotoTile
                index={photoIndex}
                priority={i < 2}
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="h-full w-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
