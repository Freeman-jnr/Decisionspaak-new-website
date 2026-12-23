const ROW_1 = [
  { name: 'Paystack', src: '/assets/ai/partners/paystack.png', heightClass: 'h-9 sm:h-[40px]' },
  { name: 'Barclays', src: '/assets/ai/partners/barclays.png', heightClass: 'h-8 sm:h-[35px]' },
  { name: 'NHS', src: '/assets/ai/partners/nhs.png', heightClass: 'h-6 sm:h-[28px]' },
  { name: 'MTN', src: '/assets/ai/partners/mtn.png', heightClass: 'h-7 sm:h-[32px]' },
  { name: 'Access Bank', src: '/assets/ai/partners/access.png', heightClass: 'h-11 sm:h-[50px]' },
  { name: 'Interswitch', src: '/assets/ai/partners/interswitch.png', heightClass: 'h-8 sm:h-[35px]' },
  { name: 'Zenith Bank', src: '/assets/ai/partners/zenith.png', heightClass: 'h-7 sm:h-[32px]' },
  { name: 'Booking.com', src: '/assets/ai/partners/booking.png', heightClass: 'h-6 sm:h-[28px]' },
  { name: 'UBA', src: '/assets/ai/partners/uba.png', heightClass: 'h-8 sm:h-[36px]' },
  { name: 'Wema Bank', src: '/assets/ai/partners/wema.png', heightClass: 'h-11 sm:h-[48px]' },
  { name: 'Lloyds Bank', src: '/assets/ai/partners/lloyds.png', heightClass: 'h-8 sm:h-[35px]' },
  { name: 'FCMB', src: '/assets/ai/partners/fcmb.png', heightClass: 'h-7 sm:h-[32px]' },
]

const ROW_2 = [
  { name: 'Sterling Bank', src: '/assets/ai/partners/sterling.png', heightClass: 'h-8 sm:h-[36px]' },
  { name: 'Bet9ja', src: '/assets/ai/partners/bet9ja.png', heightClass: 'h-8 sm:h-[35px]' },
  { name: 'Bumpa', src: '/assets/ai/partners/bumpa.png', heightClass: 'h-9 sm:h-[38px]' },
  { name: 'Leadway Assurance', src: '/assets/ai/partners/leadway.png', heightClass: 'h-8 sm:h-[34px]' },
  { name: 'Coronation', src: '/assets/ai/partners/coronation.png', heightClass: 'h-7 sm:h-[29px]' },
  { name: 'Verticul', src: '/assets/ai/partners/verticul.png', heightClass: 'h-9 sm:h-[38px]' },
  { name: 'Enoverlab', src: '/assets/ai/partners/enoverlab.png', heightClass: 'h-10 sm:h-[44px]' },
  { name: 'NITDA', src: '/assets/ai/partners/nitda.png', heightClass: 'h-7 sm:h-[30px]' },
  { name: 'Seedar Group', src: '/assets/ai/partners/seedar.png', heightClass: 'h-11 sm:h-[50px]' },
  { name: 'ALAT by Wema', src: '/assets/ai/partners/alat.png', heightClass: 'h-7 sm:h-[32px]' },
  { name: 'PremiumTrust Bank', src: '/assets/ai/partners/premium.png', heightClass: 'h-8 sm:h-[35px]' },
  { name: 'CardinalStone', src: '/assets/ai/partners/cardinal.png', heightClass: 'h-8 sm:h-[34px]' },
]

export function PartnerLogos() {
  return (
    <section className="relative py-12 md:py-16 bg-[#FAFAF8] border-y border-[#E8E8E4] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C5952]">
          Trusted by talent &amp; leaders from world-class organisations
        </p>
      </div>

      <div className="marquee-track relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#FAFAF8] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#FAFAF8] to-transparent z-10"
        />

        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left gap-12 sm:gap-16 items-center py-4">
          {[...ROW_1, ...ROW_1].map((partner, index) => (
            <div
              key={`row1-${partner.name}-${index}`}
              className="flex items-center justify-center h-12 sm:h-14 opacity-80 hover:opacity-100 transition-opacity duration-300 select-none shrink-0"
              title={partner.name}
            >
              <img
                src={partner.src}
                alt={partner.name}
                loading="lazy"
                className={`${partner.heightClass} w-auto object-contain`}
              />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right gap-12 sm:gap-16 items-center py-4 mt-2">
          {[...ROW_2, ...ROW_2].map((partner, index) => (
            <div
              key={`row2-${partner.name}-${index}`}
              className="flex items-center justify-center h-12 sm:h-14 opacity-80 hover:opacity-100 transition-opacity duration-300 select-none shrink-0"
              title={partner.name}
            >
              <img
                src={partner.src}
                alt={partner.name}
                loading="lazy"
                className={`${partner.heightClass} w-auto object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
