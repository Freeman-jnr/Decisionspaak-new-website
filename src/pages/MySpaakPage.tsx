import { ArrowUpRight, Layers } from 'lucide-react'
import { useState } from 'react'
import { Reveal, TiltCard, TypewriterText } from '../components/Motion'
import { MYSKAAK_PRODUCTS, type MySpaakProduct } from '../data/siteData'

interface MySpaakPageProps {
  onOpenGetInTouch: (defaultCategory?: string) => void
}

const CATEGORIES: Array<'All' | MySpaakProduct['category']> = [
  'All',
  'AI Tools',
  'Intelligence',
  'Partner Products',
]

export function MySpaakPage({ onOpenGetInTouch }: MySpaakPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All')

  const filteredProducts =
    selectedCategory === 'All'
      ? MYSKAAK_PRODUCTS
      : MYSKAAK_PRODUCTS.filter((p) => p.category === selectedCategory)

  return (
    <div className="bg-[#FAFAF8] px-6 sm:px-10 lg:px-20 pt-36 sm:pt-44 pb-24">
      <div className="mx-auto max-w-[1280px]">
        <Reveal direction="up" className="mx-auto max-w-[720px] text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F1] border border-[#E8C96D] px-4 py-1 text-xs font-bold text-[#0D0A02]">
            <Layers size={13} />
            MySpaak Ecosystem
          </span>
          <h1 className="mt-4 text-[36px] sm:text-[46px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0D0A02]">
            Everything We&apos;ve Built, In{' '}
            <TypewriterText
              words={['One Spaak.', 'One Place.']}
              typingSpeed={80}
              pauseMs={2000}
              className="text-[#E8C96D]"
            />
          </h1>
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[27px] tracking-[-0.02em] text-[#0D0A02]/75">
            MySpaak brings together products for the different decisions in
            everyday life—from tools we created ourselves to platforms we built
            with our partners and clients.
          </p>

          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-[64px] bg-[#F3F3F0] border border-[#E8E8E4] p-1.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-[64px] px-5 py-2 text-[14px] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E8C96D] text-[#0D0A02] font-bold scale-[1.03]'
                      : 'text-[#0D0A02] hover:bg-black/[0.04]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          key={selectedCategory}
          className="animate-tab-in mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product) => (
            <TiltCard key={product.id} maxTilt={5}>
              <article className="h-full flex flex-col justify-between rounded-[20px] bg-[#FEFDFB] border border-[#E8E8E4] p-7 shadow-2xs hover:shadow-md transition-shadow">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3F3F0] px-3 py-1 text-xs font-medium text-[#0D0A02]">
                      {product.category}
                    </span>
                    <span className="text-xs font-bold text-[#B5922A]">
                      {product.status}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#0D0A02]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#55534E]">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E8E4] flex items-center justify-between">
                  <span className="text-xs text-[#A6A69F]">
                    For {product.audience}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenGetInTouch(
                        product.category === 'Intelligence'
                          ? 'Insights & Report'
                          : 'Building',
                      )
                    }
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0D0A02] hover:text-[#B5922A] transition-colors cursor-pointer"
                  >
                    Request access
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  )
}
