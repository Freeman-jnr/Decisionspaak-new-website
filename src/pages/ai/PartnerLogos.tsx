const ROW_1 = [
  { name: 'Paystack', src: '/assets/ai/partners/paystack.png', heightClass: 'h-9 sm:h-[40px]', invertDark: true },
  { name: 'Barclays', src: '/assets/ai/partners/barclays.png', heightClass: 'h-8 sm:h-[35px]', invertDark: false },
  { name: 'NHS', src: '/assets/ai/partners/nhs.png', heightClass: 'h-6 sm:h-[28px]', invertDark: false },
  { name: 'MTN', src: '/assets/ai/partners/mtn.png', heightClass: 'h-7 sm:h-[32px]', invertDark: false },
  { name: 'Access Bank', src: '/assets/ai/partners/access.png', heightClass: 'h-11 sm:h-[50px]', invertDark: false },
  { name: 'Interswitch', src: '/assets/ai/partners/interswitch.png', heightClass: 'h-8 sm:h-[35px]', invertDark: false },
  { name: 'Zenith Bank', src: '/assets/ai/partners/zenith.png', heightClass: 'h-7 sm:h-[32px]', invertDark: false },
  { name: 'Booking.com', src: '/assets/ai/partners/booking.png', heightClass: 'h-6 sm:h-[28px]', invertDark: true },
  { name: 'UBA', src: '/assets/ai/partners/uba.png', heightClass: 'h-8 sm:h-[36px]', invertDark: false },
  { name: 'Wema Bank', src: '/assets/ai/partners/wema.png', heightClass: 'h-11 sm:h-[48px]', invertDark: false },
  { name: 'Lloyds Bank', src: '/assets/ai/partners/lloyds.png', heightClass: 'h-8 sm:h-[35px]', invertDark: true },
  { name: 'FCMB', src: '/assets/ai/partners/fcmb.png', heightClass: 'h-7 sm:h-[32px]', invertDark: false },
]

const ROW_2 = [
  { name: 'Sterling Bank', src: '/assets/ai/partners/sterling.png', heightClass: 'h-8 sm:h-[36px]', invertDark: false },
  { name: 'Bet9ja', src: '/assets/ai/partners/bet9ja.png', heightClass: 'h-8 sm:h-[35px]', invertDark: false },
  { name: 'Bumpa', src: '/assets/ai/partners/bumpa.png', heightClass: 'h-9 sm:h-[38px]', invertDark: false },
  { name: 'Leadway Assurance', src: '/assets/ai/partners/leadway.png', heightClass: 'h-8 sm:h-[34px]', invertDark: false },
  { name: 'Coronation', src: '/assets/ai/partners/coronation.png', heightClass: 'h-7 sm:h-[29px]', invertDark: true },
  { name: 'Verticul', src: '/assets/ai/partners/verticul.png', heightClass: 'h-9 sm:h-[38px]', invertDark: true },
  { name: 'Enoverlab', src: '/assets/ai/partners/enoverlab.png', heightClass: 'h-10 sm:h-[44px]', invertDark: false },
  { name: 'NITDA', src: '/assets/ai/partners/nitda.png', heightClass: 'h-7 sm:h-[30px]', invertDark: false },
  { name: 'Seedar Group', src: '/assets/ai/partners/seedar.png', heightClass: 'h-11 sm:h-[50px]', invertDark: false },
  { name: 'ALAT by Wema', src: '/assets/ai/partners/alat.png', heightClass: 'h-7 sm:h-[32px]', invertDark: false },
  { name: 'PremiumTrust Bank', src: '/assets/ai/partners/premium.png', heightClass: 'h-8 sm:h-[35px]', invertDark: true },
  { name: 'CardinalStone', src: '/assets/ai/partners/cardinal.png', heightClass: 'h-8 sm:h-[34px]', invertDark: true },
]

export function PartnerLogos({ isDark = false }: { isDark?: boolean }) {
  return (
    <section
      className={`relative py-12 md:py-16 border-y overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-[#0D0A02] border-[#2C2618]'
          : 'bg-[#FAFAF8] border-[#E8E8E4]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 mb-8 text-center">
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${
            isDark ? 'text-[#A6A69F]' : 'text-[#5C5952]'
          }`}
        >
          Trusted by talent &amp; leaders from world-class organisations
        </p>
      </div>

      <div className="marquee-track relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r to-transparent z-10 ${
            isDark ? 'from-[#0D0A02]' : 'from-[#FAFAF8]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l to-transparent z-10 ${
            isDark ? 'from-[#0D0A02]' : 'from-[#FAFAF8]'
          }`}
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
                className={`${partner.heightClass} w-auto object-contain ${
                  isDark && partner.invertDark ? 'brightness-0 invert' : ''
                }`}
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
                className={`${partner.heightClass} w-auto object-contain ${
                  isDark && partner.invertDark ? 'brightness-0 invert' : ''
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
