import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Stethoscope,
} from 'lucide-react'
import { CLIENT_INDUSTRIES } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

const INDUSTRY_ICONS = {
  'clinics-doctors': Stethoscope,
  'hotels-restaurants': Building2,
  'private-schools': GraduationCap,
}

export default function WhoWeWorkWith({
  id = 'industries',
  onScrollTo,
  onSelectPortfolioFilter,
  onOpenEnquiry,
}) {
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current
    if (!section || !cards) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = cards.querySelectorAll('.industry-card')
        gsap.fromTo(
          items,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cards,
              start: 'top 82%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCaseStudyJump = (item) => {
    if (item.id === 'hotels-restaurants') {
      onSelectPortfolioFilter?.('Hospitality & Food')
    } else if (item.id === 'private-schools') {
      onSelectPortfolioFilter?.('Education & Events')
    }
    onScrollTo?.(item.caseStudyHref)
  }

  return (
    <section
      id={id}
      data-snap-section="true"
      ref={sectionRef}
      className="bg-white py-20 lg:py-24 px-4 sm:px-6 border-b border-[#E5DFD3]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E5DFD3] pb-8 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
              WHO WE WORK WITH
            </p>
            <h2 className="font-['Archivo_Black'] uppercase text-[clamp(2rem,5vw,3.4rem)] leading-[1.06] tracking-tight text-[#1B3A63] mt-3 max-w-3xl">
              FOCUSED ON THREE{' '}
              <span className="text-[#B8252A]">HIGH-TRUST INDUSTRIES.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            Deep domain workflows tailored for clinics, hospitality brands, and
            modern educational campuses—where trust and speed convert directly.
          </p>
        </div>

        {/* 3 Primary Industry Verticals */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {CLIENT_INDUSTRIES.map((item) => {
            const IconComponent = INDUSTRY_ICONS[item.id] || Building2
            return (
              <article
                key={item.id}
                className="industry-card rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-6 sm:p-8 flex flex-col justify-between shadow-[0_14px_38px_-26px_rgba(27,58,99,0.22)] hover:border-[#1B3A63]/35 transition-colors will-change-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3A63] text-[#F2B705]">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8252A]">
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-['Archivo_Black'] uppercase text-xl sm:text-2xl text-[#1B3A63] tracking-tight leading-snug mt-5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#1B3A63] font-medium"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 text-[#B8252A] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Case Study Jump + Pre-Filled Industry Enquiry */}
                <div className="mt-7 pt-5 border-t border-[#E5DFD3] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleCaseStudyJump(item)}
                    className="cursor-pointer w-full min-h-[44px] inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5DFD3] hover:border-[#1B3A63] text-xs font-bold text-[#1B3A63] transition-colors text-left"
                  >
                    <span>{item.caseStudyLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#B8252A]" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiry?.({
                          service: item.suggestedService,
                          industry: item.enquiryIndustry,
                        })
                      }
                      className="cursor-pointer flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B3A63] hover:bg-[#B8252A] text-white text-xs font-semibold transition-colors"
                    >
                      <span>Start {item.title.split(' ')[0]} Project</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {item.liveDemoUrl && (
                      <a
                        href={item.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live showcase for ${item.title}`}
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-3 rounded-xl border border-[#1B3A63]/25 bg-white text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
