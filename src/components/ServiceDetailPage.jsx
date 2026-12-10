import { useLayoutEffect } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { SERVICES_DATA, getServiceBySlug } from '../data/servicesData'

const BAND_POSTERS = [
  '/service-posters/band-1.png',
  '/service-posters/band-2.png',
  '/service-posters/band-3.png',
]

export default function ServiceDetailPage({
  slug,
  onNavigate,
  onOpenEnquiry,
}) {
  const service = getServiceBySlug(slug)

  // Immediate scroll reset on route mount — zero fade/opacity delay
  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    window.scrollTo(0, 0)
  }, [slug])

  if (!service) {
    return (
      <section className="w-full bg-[#FAF8F5] text-[#162B49]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.('/')
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#162B49]/75 hover:text-[#162B49] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] mt-6">
            Service not found
          </h1>
          <p className="text-base sm:text-lg text-[#3E2212]/80 mt-5 max-w-[46ch] leading-relaxed">
            Pick one of our 6 engineering services below or return to the SCALE
            homepage.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES_DATA.map((item) => (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.(`/services/${item.slug}`)
                }}
                className="rounded-xl border border-[#E5DFD3] bg-white hover:border-[#162B49] p-5 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="text-xs tabular-nums text-[#B91C1C] font-bold">
                    {item.num}
                  </div>
                  <div className="text-base font-bold text-[#162B49] mt-1">
                    {item.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#162B49]" />
              </a>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <article className="w-full bg-[#FAF8F5]">
      {/* 1. FULL-WIDTH ARCHITECTURAL SPLIT HERO (#FAF8F5 Warm Ivory) */}
      <header className="w-full bg-[#FAF8F5] text-[#162B49] border-b border-[#3E2212]/10">
        <div className="w-full max-w-[1440px] mx-auto px-5 pt-6 pb-12 sm:px-10 sm:pt-10 sm:pb-16 lg:px-16 lg:pt-10 lg:pb-24">
          <div className="mb-6 sm:mb-8 lg:mb-10">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/')
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#162B49]/70 hover:text-[#162B49] transition-colors min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-16">
            {/* Left Text Column (5 cols, calm uncrowded max-w-lg) */}
            <div className="lg:col-span-5 max-w-lg">
              <p className="text-sm font-medium tracking-wide text-[#162B49]/75 mb-4">
                {service.title}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.08] text-[#162B49]">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#3E2212]/80 leading-relaxed mt-5">
                {service.heroSubheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry?.({ service: service.enquiryValue })
                  }
                  className="cursor-pointer min-h-[48px] inline-flex items-center justify-center bg-[#162B49] text-white px-7 py-4 rounded-md text-sm sm:text-[15px] font-semibold hover:bg-[#0F1E36] transition-colors"
                >
                  Start Your Project
                </button>

                <a
                  href="/#portfolio"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate?.('/', { hash: '#portfolio' })
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-[#162B49] hover:text-[#B91C1C] transition-colors"
                >
                  <span>See what we have built</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Service Studio Photograph (7 cols, clean architectural frame) */}
            <div className="lg:col-span-7">
              <div className="w-full aspect-[4/3] sm:aspect-auto sm:h-[420px] lg:h-[620px] rounded-xl overflow-hidden border border-[#3E2212]/10 shadow-sm bg-[#F2EFE9]">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. ALTERNATING FULL-WIDTH BANDS (What we build, 1 of 3 .. 3 of 3) */}
      {service.bands.map((band, index) => {
        const isDarkNavyBand = index % 2 === 0
        const bandBgClass = isDarkNavyBand
          ? 'bg-[#163B5C] text-white border-b border-white/10'
          : 'bg-[#FAF8F5] text-[#162B49] border-b border-[#3E2212]/10'
        const posterSrc = BAND_POSTERS[index] || BAND_POSTERS[0]

        return (
          <section key={band.heading} className={`w-full ${bandBgClass}`}>
            <div className="w-full max-w-[1440px] mx-auto px-5 py-10 sm:px-10 sm:py-16 lg:px-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-16">
              {/* Left Text Column (5 cols) */}
              <div className="lg:col-span-5 max-w-lg">
                <p
                  className={
                    isDarkNavyBand
                      ? 'text-sm font-medium tracking-wide tabular-nums text-white/75 mb-4'
                      : 'text-sm font-medium tracking-wide tabular-nums text-[#162B49]/75 mb-4'
                  }
                >
                  What we build, {index + 1} of 3
                </p>

                <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] leading-[1.08]">
                  {band.heading}
                </h2>

                <p
                  className={
                    isDarkNavyBand
                      ? 'text-white/85 text-base sm:text-lg leading-relaxed mt-5'
                      : 'text-[#3E2212]/80 text-base sm:text-lg leading-relaxed mt-5'
                  }
                >
                  {band.description}
                </p>

                <ul
                  className={
                    isDarkNavyBand
                      ? 'mt-7 space-y-3.5 text-[15px] sm:text-base text-white/90'
                      : 'mt-7 space-y-3.5 text-[15px] sm:text-base text-[#162B49]/90'
                  }
                >
                  {band.bullets.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        className="w-5 h-5 shrink-0 text-[#D99B38] mt-0.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry?.({ service: service.enquiryValue })
                  }
                  className={
                    isDarkNavyBand
                      ? 'cursor-pointer min-h-[48px] mt-9 inline-flex items-center justify-center bg-[#FAF8F5] text-[#162B49] px-7 py-4 rounded-md text-sm sm:text-[15px] font-semibold hover:bg-white transition-colors'
                      : 'cursor-pointer min-h-[48px] mt-9 inline-flex items-center justify-center bg-[#162B49] text-white px-7 py-4 rounded-md text-sm sm:text-[15px] font-semibold hover:bg-[#0F1E36] transition-colors'
                  }
                >
                  Start Your Project
                </button>
              </div>

              {/* Right Full-Size Studio Poster Frame (7 cols) */}
              <div className="lg:col-span-7">
                <div
                  className={`w-full aspect-[4/3] sm:aspect-auto sm:h-[420px] lg:h-[620px] rounded-xl overflow-hidden shadow-sm border ${
                    isDarkNavyBand
                      ? 'bg-[#0F2A42] border-white/15'
                      : 'bg-[#F2EFE9] border-[#3E2212]/10'
                  }`}
                >
                  <img
                    src={posterSrc}
                    alt={`${band.heading} — ${service.title}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </article>
  )
}
