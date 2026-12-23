import { Link } from 'react-router-dom'
import { closing } from '../content'
import { CONTAINER, Reveal } from './reveal'

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-[#0D0A02] py-24 text-[#FEFCF6] lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-115 w-115 -translate-x-1/2 rounded-full bg-[#E8C96D]/10 blur-[140px]"
      />

      <div className={`${CONTAINER} relative text-center`}>
        <Reveal>
          <h2 className="font-sans font-bold tracking-[-0.04em] text-[clamp(2rem,5vw,4.2rem)] leading-[1.1]">
            {closing.lines.map((line, i) => (
              <span
                key={line}
                className={`block ${i === 2 ? 'text-[#E8C96D]' : ''}`}
              >
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={closing.primary.href}
              className="btn-eccentric rounded-full bg-[#E8C96D] px-7 py-3.5 text-sm font-bold text-[#0D0A02] hover:bg-[#DFBA51]"
            >
              {closing.primary.label}
            </Link>
            <a
              href={closing.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-[#FEFCF6] transition hover:border-[#E8C96D] hover:text-[#E8C96D]"
            >
              {closing.secondary.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
