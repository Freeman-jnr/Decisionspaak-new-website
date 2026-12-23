import { stats } from '../content'
import { CONTAINER, CountUp, Reveal } from './reveal'

export function Stats() {
  return (
    <section className="bg-[#FAF8F1] py-16 text-[#0D0A02] lg:py-20">
      <div className={`${CONTAINER} grid grid-cols-2 gap-y-10 lg:grid-cols-4`}>
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.08}
            className={`px-2 sm:px-6 ${i > 0 ? 'lg:border-l lg:border-[#E8E8E4]' : ''}`}
          >
            <p className="font-sans font-bold tracking-[-0.04em] text-[clamp(1.8rem,3.6vw,3rem)] leading-none">
              <CountUp
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#5C5952] sm:text-sm">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
