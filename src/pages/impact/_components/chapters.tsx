import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import { chapterPhotos, osipUrl, pillars } from '../content'
import { PhotoTile } from './lightbox'
import { CONTAINER, Parallax, Reveal } from './reveal'

type Pillar = (typeof pillars)[number]

function ChapterIntro({ pillar }: { pillar: Pillar }) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <span className="font-sans font-bold tracking-[-0.04em] text-5xl text-[#E8C96D]">
          {pillar.number}
        </span>
        <span className="h-px flex-1 bg-current opacity-20" />
      </div>
      <h2 className="mt-6 font-sans font-bold tracking-[-0.04em] text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.1]">
        {pillar.title}
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed opacity-80">
        {pillar.body}
      </p>
      {pillar.highlight && (
        <p className="mt-6 border-l-4 border-[#E8C96D] pl-4 text-lg font-semibold">
          {pillar.highlight}
        </p>
      )}
    </Reveal>
  )
}

const BENTO = [
  'col-span-2 row-span-2',
  'col-start-3 row-start-1',
  'col-start-3 row-start-2',
  'col-start-1 row-start-3',
  'col-start-2 row-start-3',
  'col-start-3 row-start-3',
]

function Education() {
  return (
    <section className="bg-[#FAF8F1] py-20 text-[#0D0A02] lg:py-28">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <ChapterIntro pillar={pillars[0]} />
        </div>

        <div className="grid auto-rows-[110px] grid-cols-3 gap-3 sm:auto-rows-[150px] lg:col-span-8 lg:auto-rows-[170px]">
          {chapterPhotos.education.map((photoIndex, i) => (
            <Reveal
              key={photoIndex}
              delay={i * 0.08}
              y={24}
              className={BENTO[i]}
            >
              <PhotoTile
                index={photoIndex}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="h-full w-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Scholarships() {
  return (
    <section className="bg-[#FAFAF8] py-20 text-[#0D0A02] lg:py-28">
      <div
        className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}
      >
        <div className="grid grid-cols-2 gap-3 lg:col-span-6">
          {chapterPhotos.scholarships.map((photoIndex, i) => (
            <Reveal
              key={photoIndex}
              delay={i * 0.15}
              className={i === 1 ? 'mt-10' : ''}
            >
              <PhotoTile
                index={photoIndex}
                sizes="(min-width: 1024px) 25vw, 45vw"
                className="aspect-4/5 w-full"
              />
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-6">
          <ChapterIntro pillar={pillars[1]} />
        </div>
      </div>
    </section>
  )
}

const CARD = 'h-[50svh] w-[78vw] shrink-0 sm:w-[46vw] lg:h-[58svh] lg:w-[34vw]'

function StaticStrip({ indexes }: { indexes: number[] }) {
  return (
    <div className="mt-12 flex snap-x gap-4 overflow-x-auto px-6 pb-4 sm:px-8 md:px-12 lg:px-16">
      {indexes.map((photoIndex) => (
        <div key={photoIndex} className={`snap-center ${CARD}`}>
          <PhotoTile
            index={photoIndex}
            sizes="(min-width: 1024px) 34vw, 78vw"
            className="h-full w-full"
          />
        </div>
      ))}
    </div>
  )
}

function PinnedGallery({ indexes }: { indexes: number[] }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const maxX = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(
    [scrollYProgress, maxX],
    ([progress, max]: number[]) => -progress * max,
  )

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (track) maxX.set(Math.max(track.scrollWidth - window.innerWidth, 0))
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [maxX])

  return (
    <div
      ref={outerRef}
      style={{ height: `${100 + indexes.length * 30}vh` }}
      className="relative mt-12"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-8 overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max items-center gap-4 px-6 sm:gap-6 sm:px-8 md:px-12 lg:px-16"
        >
          {indexes.map((photoIndex) => (
            <div key={photoIndex} className={CARD}>
              <PhotoTile
                index={photoIndex}
                sizes="(min-width: 1024px) 34vw, 78vw"
                className="h-full w-full"
              />
            </div>
          ))}
        </motion.div>

        <div className="mx-6 h-0.5 bg-white/20 sm:mx-8 md:mx-12 lg:mx-16">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full origin-left bg-[#E8C96D]"
          />
        </div>
      </div>
    </div>
  )
}

function Partnerships() {
  const reduce = useReducedMotion()

  return (
    <section className="bg-[#174F89] pt-20 text-[#FEFCF6] lg:pt-28">
      <div className={CONTAINER}>
        <div className="max-w-2xl">
          <ChapterIntro pillar={pillars[2]} />
        </div>
      </div>

      {reduce ? (
        <StaticStrip indexes={chapterPhotos.partnerships} />
      ) : (
        <PinnedGallery indexes={chapterPhotos.partnerships} />
      )}
    </section>
  )
}

function Innovation() {
  const [first, second] = chapterPhotos.innovation

  return (
    <section className="bg-[#FAF8F1] py-20 text-[#0D0A02] lg:py-28">
      <div
        className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-12 lg:gap-16`}
      >
        <div className="relative lg:col-span-6">
          <Parallax offset={30}>
            <PhotoTile
              index={first}
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="aspect-4/3 w-[78%]"
            />
          </Parallax>
          <Parallax offset={-30} className="-mt-16 ml-auto w-[62%]">
            <PhotoTile
              index={second}
              sizes="(min-width: 1024px) 25vw, 60vw"
              className="aspect-4/3 w-full"
            />
          </Parallax>
        </div>

        <div className="lg:col-span-6">
          <ChapterIntro pillar={pillars[3]} />
          <Reveal delay={0.2}>
            <a
              href={osipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0D0A02] px-6 py-3 text-sm font-semibold text-[#FEFCF6] transition hover:bg-[#174F89]"
            >
              Visit OSIP <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Training() {
  const offsets = [24, -24]

  return (
    <section className="bg-[#0D0A02] py-20 text-[#FEFCF6] lg:py-28">
      <div className={CONTAINER}>
        <div className="max-w-2xl">
          <ChapterIntro pillar={pillars[4]} />
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {chapterPhotos.training.map((photoIndex, i) => (
            <Parallax key={photoIndex} offset={offsets[i]}>
              <PhotoTile
                index={photoIndex}
                sizes="(min-width: 768px) 45vw, 90vw"
                className="aspect-4/3 w-full"
              />
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Chapters() {
  return (
    <>
      <Education />
      <Scholarships />
      <Partnerships />
      <Innovation />
      <Training />
    </>
  )
}
