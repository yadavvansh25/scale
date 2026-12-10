import { useLayoutEffect } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { SERVICES_DATA, getServiceBySlug } from '../data/servicesData'

const PLINTH_VARIANTS = {
  hero: {
    container:
      'bg-gradient-to-br from-[#DFC39D] via-[#C9A36B] to-[#9E7948]',
    glow: 'radial-gradient(circle at 22% 18%, rgba(255, 251, 240, 0.55) 0%, rgba(255, 251, 240, 0) 55%)',
    pedestalBase: 'from-[#8A6638] to-[#5B4020]',
    accentPill: 'bg-[#162B49] text-[#FFE047]',
  },
  band1: {
    container:
      'bg-gradient-to-br from-[#123A5C] via-[#1B527A] to-[#0C263D]',
    glow: 'radial-gradient(circle at 78% 18%, rgba(96, 165, 250, 0.25) 0%, rgba(12, 38, 61, 0) 58%)',
    pedestalBase: 'from-[#091C2E] to-[#05101A]',
    accentPill: 'bg-[#F2B705] text-[#162B49]',
  },
  band2: {
    container:
      'bg-gradient-to-br from-[#7A1C1C] via-[#992626] to-[#4A0E0E]',
    glow: 'radial-gradient(circle at 24% 20%, rgba(251, 191, 36, 0.2) 0%, rgba(74, 14, 14, 0) 58%)',
    pedestalBase: 'from-[#3D0A0A] to-[#240404]',
    accentPill: 'bg-[#FAF8F5] text-[#7A1C1C]',
  },
  band3: {
    container:
      'bg-gradient-to-br from-[#2C221E] via-[#4A372E] to-[#1A1310]',
    glow: 'radial-gradient(circle at 75% 18%, rgba(217, 155, 56, 0.26) 0%, rgba(26, 19, 16, 0) 58%)',
    pedestalBase: 'from-[#18110E] to-[#0E0907]',
    accentPill: 'bg-[#D99B38] text-[#1A1310]',
  },
}

function StudioPlinthShowcase({
  variant = 'hero',
  title,
  tag,
  urlLabel,
  rows = [],
}) {
  const style = PLINTH_VARIANTS[variant] || PLINTH_VARIANTS.hero

  return (
    <div
      className={`relative w-full aspect-[4/4.2] rounded-2xl overflow-hidden shadow-xl ${style.container} p-5 sm:p-8 flex flex-col justify-end select-none`}
    >
      {/* Warm Directional Sunlight / Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: style.glow }}
      />

      {/* Subtle Tiled Architectural Linework on Cobalt/Terracotta/Stone Plinths */}
      {variant !== 'hero' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
      )}

      {/* Grounded Sunlight Shadow on Pedestal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
      >
        <div
          className={`w-full h-full bg-gradient-to-b ${style.pedestalBase} opacity-55`}
        />
        <div className="absolute top-0 inset-x-0 h-[1px] bg-white/20" />
      </div>

      {/* Laptop + Mobile Companion Mockup Seated on Plinth */}
      <div className="relative z-10 w-full my-auto flex flex-col items-center">
        {/* Main Laptop Browser Window */}
        <div className="w-full max-w-[390px] rounded-xl bg-white border border-black/15 shadow-[0_26px_45px_-14px_rgba(10,10,14,0.65)] overflow-hidden">
          {/* Top Chrome */}
          <div className="bg-[#162B49] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#B91C1C]" />
              <span className="h-2 w-2 rounded-full bg-[#F2B705]" />
              <span className="h-2 w-2 rounded-full bg-white/35" />
            </div>
            <span className="text-[10px] font-mono text-white/80 truncate">
              {urlLabel}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shrink-0 ${style.accentPill}`}
            >
              {tag}
            </span>
          </div>

          {/* Crisp UI Screen Body */}
          <div className="p-4 sm:p-5 bg-[#FAF8F5] text-left space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#B91C1C]">
                  Active Module
                </div>
                <div className="text-sm sm:text-base font-bold text-[#162B49] leading-snug mt-0.5">
                  {title}
                </div>
              </div>
              <div className="h-7 w-7 rounded-lg bg-[#162B49] text-[#F2B705] flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-2">
              {rows.map((row, idx) => (
                <div
                  key={row}
                  className="rounded-lg bg-white border border-[#E5DFD3] px-3 py-2 flex items-center justify-between gap-2 shadow-2xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-2 w-2 rounded-full bg-[#D99B38] shrink-0" />
                    <span className="text-xs font-medium text-[#162B49] truncate">
                      {row}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#3E2212]/55 shrink-0">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Overlapping Mini Mobile Screen Card on Lower Right */}
        <div className="self-end -mt-6 mr-2 sm:mr-4 w-[140px] sm:w-[155px] rounded-xl bg-[#0E1F3A] text-white border border-white/25 p-3 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)]">
          <div className="mx-auto h-1 w-7 rounded-full bg-white/25 mb-2.5" />
          <div className="text-[9px] font-mono uppercase tracking-wider text-[#F2B705]">
            Mobile Sync
          </div>
          <div className="text-[11px] font-bold text-white leading-snug mt-1 truncate">
            {rows[0] || title}
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-[#D99B38]" />
          </div>
        </div>
      </div>
    </div>
  )
}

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
      <section className="bg-[#FAF8F5] text-[#162B49] py-16 sm:py-24 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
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

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mt-6">
            Service not found
          </h1>
          <p className="text-base text-[#3E2212]/80 mt-4 max-w-xl">
            Pick one of our 6 engineering services below or return to the SCALE
            homepage.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <div className="text-xs font-mono text-[#B91C1C] font-bold">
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

  const bandVariants = ['band1', 'band2', 'band3']

  return (
    <article className="w-full bg-[#FAF8F5]">
      {/* 1. SPLIT HERO LAYOUT (#FAF8F5 Warm Ivory) */}
      <header className="w-full bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-16 lg:py-20">
          {/* Minimal Back Link */}
          <div className="mb-8">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/')
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#162B49]/70 hover:text-[#162B49] transition-colors min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold text-[#162B49]/80 mb-3">
                {service.title}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.06] text-[#162B49]">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-[17px] text-[#3E2212]/80 leading-relaxed mt-5 max-w-xl">
                {service.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry?.({ service: service.enquiryValue })
                  }
                  className="cursor-pointer min-h-[48px] bg-[#162B49] text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-[#0F1E36] transition-colors shadow-xs"
                >
                  Start Your Project
                </button>

                <a
                  href="/#portfolio"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate?.('/', { hash: '#portfolio' })
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#162B49] hover:text-[#B91C1C] transition-colors"
                >
                  <span>See what we have built →</span>
                </a>
              </div>
            </div>

            {/* Right Column (6 cols): Warm Sandstone Gallery Plinth */}
            <div className="lg:col-span-6">
              <StudioPlinthShowcase
                variant="hero"
                title={service.title}
                tag={service.previewStat}
                urlLabel={service.previewLabel}
                rows={service.bands.map((b) => b.heading)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. ALTERNATING FULL-BLEED BANDS (1 of 3, 2 of 3, 3 of 3) */}
      {service.bands.map((band, index) => {
        const isDarkNavyBand = index % 2 === 0
        const bandBgClass = isDarkNavyBand
          ? 'bg-[#163B5C] text-white'
          : 'bg-[#FAF8F5] text-[#162B49]'

        return (
          <section
            key={band.heading}
            className={`w-full py-16 lg:py-24 ${bandBgClass}`}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column Copy */}
              <div className="lg:col-span-6">
                <p
                  className={
                    isDarkNavyBand
                      ? 'text-xs font-medium text-white/75 mb-3'
                      : 'text-xs font-semibold text-[#162B49]/75 mb-3'
                  }
                >
                  What we build, {index + 1} of 3
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
                  {band.heading}
                </h2>

                <p
                  className={
                    isDarkNavyBand
                      ? 'text-white/85 text-sm sm:text-base mt-3 leading-relaxed max-w-xl'
                      : 'text-[#3E2212]/80 text-sm sm:text-base mt-3 leading-relaxed max-w-xl'
                  }
                >
                  {band.description}
                </p>

                <ul
                  className={
                    isDarkNavyBand
                      ? 'mt-6 space-y-3 text-sm text-white/90'
                      : 'mt-6 space-y-3 text-sm text-[#162B49]/90'
                  }
                >
                  {band.bullets.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 shrink-0 text-[#D99B38] mt-0.5 stroke-[2.75]"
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
                      ? 'cursor-pointer min-h-[46px] mt-8 bg-[#FAF8F5] text-[#162B49] px-6 py-3 rounded-md text-sm font-semibold hover:bg-white transition-colors shadow-xs'
                      : 'cursor-pointer min-h-[46px] mt-8 bg-[#162B49] text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-[#0F1E36] transition-colors shadow-xs'
                  }
                >
                  Start Your Project
                </button>
              </div>

              {/* Right Column Studio Plinth Showcase */}
              <div className="lg:col-span-6">
                <StudioPlinthShowcase
                  variant={bandVariants[index] || 'band1'}
                  title={band.mockupTitle}
                  tag={band.mockupTag}
                  urlLabel={`${service.slug} · 0${index + 1}`}
                  rows={band.mockupRows}
                />
              </div>
            </div>
          </section>
        )
      })}
    </article>
  )
}
