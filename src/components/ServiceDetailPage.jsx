import { useLayoutEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SERVICES_DATA, getServiceBySlug } from '../data/servicesData'

export default function ServiceDetailPage({
  slug,
  onNavigate,
  onOpenEnquiry,
}) {
  const service = getServiceBySlug(slug)

  // Guarantee synchronous scroll-to-top before browser paint on route transition
  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    window.scrollTo(0, 0)
  }, [slug])

  if (!service) {
    return (
      <section className="bg-[#FAF8F5] text-[#3E2212]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-24">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.('/')
            }}
            className="inline-flex items-center gap-2 text-sm text-[#3E2212]/70 hover:text-[#3E2212] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="border-b border-[#3E2212]/12 pb-10 mt-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B91C1C] font-semibold">
              Services
            </p>
            <h1 className="font-['Cinzel',serif] text-3xl sm:text-5xl font-bold text-[#162B49] tracking-tight mt-3">
              Service Not Found
            </h1>
            <p className="text-base sm:text-lg text-[#3E2212]/85 leading-relaxed max-w-2xl mt-5">
              Choose any of our 6 engineering services below or return to the
              SCALE homepage.
            </p>
          </div>

          <div className="py-12 border-b border-[#3E2212]/12">
            <h2 className="text-xs tracking-[0.22em] uppercase text-[#3E2212]/60 font-semibold mb-4">
              Available Services
            </h2>
            <div>
              {SERVICES_DATA.map((item) => (
                <a
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate?.(`/services/${item.slug}`)
                  }}
                  className="border-b border-[#3E2212]/10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-bold text-[#B91C1C]">
                      {item.num}
                    </span>
                    <span className="font-semibold text-base text-[#162B49] group-hover:text-[#B91C1C] transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-sm text-[#3E2212]/75 sm:text-right">
                    {item.tagline}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  const deliverables = service.deliverables.slice(0, 5)

  return (
    <article className="bg-[#FAF8F5] text-[#3E2212]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-24">
        {/* 1. Minimal Top Navigation */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('/')
          }}
          className="inline-flex items-center gap-2 text-sm text-[#3E2212]/70 hover:text-[#3E2212] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        {/* 2. Editorial Header */}
        <header className="border-b border-[#3E2212]/12 pb-10 mt-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#B91C1C] font-semibold">
            {service.num} / Service
          </p>

          <h1 className="font-['Cinzel',serif] text-3xl sm:text-5xl font-bold text-[#162B49] tracking-tight mt-3 leading-[1.08]">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#3E2212]/85 leading-relaxed max-w-2xl mt-5">
            {service.heroSummary}
          </p>
        </header>

        {/* 3. What We Build — Clean Editorial Numbered Rows */}
        <section className="py-12 border-b border-[#3E2212]/12">
          <h2 className="text-xs tracking-[0.22em] uppercase text-[#3E2212]/60 font-semibold mb-6">
            WHAT WE BUILD
          </h2>

          <div>
            {deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="border-b border-[#3E2212]/10 py-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8 last:border-b-0"
              >
                <div className="flex items-baseline gap-4 shrink-0 md:w-[44%]">
                  <span className="font-mono text-xs font-bold text-[#B91C1C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-[#162B49] leading-snug">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm text-[#3E2212]/80 leading-relaxed md:w-[56%] pl-8 md:pl-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Direct Project Action */}
        <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-[#3E2212]/80 max-w-xl leading-relaxed">
            Have a project in mind? Tell us what you need and we&apos;ll share a
            clear scope and timeline.
          </p>

          <button
            type="button"
            onClick={() => onOpenEnquiry?.({ service: service.enquiryValue })}
            className="cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#162B49] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors shadow-sm shrink-0 whitespace-nowrap"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
