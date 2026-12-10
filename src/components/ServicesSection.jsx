import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  CalendarCheck,
  Globe,
  HeartHandshake,
  Rocket,
  Settings2,
  Smartphone,
} from 'lucide-react'
import { CORE_SERVICES } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_ICONS = {
  Globe,
  Settings2,
  Smartphone,
  HeartHandshake,
  CalendarCheck,
  Rocket,
}

export default function ServicesSection({
  id = 'services',
  onRequestQuote,
}) {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const grid = gridRef.current
    if (!section || !grid) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = grid.querySelectorAll('.service-card-item')
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 82%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id={id}
      data-snap-section="true"
      ref={sectionRef}
      className="relative w-full bg-[#0E1F3A] text-white py-20 lg:py-24 px-4 sm:px-6 overflow-hidden border-b border-white/10"
    >
      {/* Subtle Ambient Navy & Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(60% 50% at 80% 15%, rgba(184, 37, 42, 0.22) 0%, rgba(14, 31, 58, 0) 70%), radial-gradient(50% 45% at 15% 85%, rgba(242, 183, 5, 0.12) 0%, rgba(14, 31, 58, 0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B705]">
              WHAT WE ENGINEER · 6 CORE SERVICES
            </p>
            <h2 className="font-['Archivo_Black'] uppercase text-[clamp(2rem,5.2vw,3.75rem)] leading-[1.04] tracking-tight text-white mt-3 max-w-3xl">
              DESIGNED FOR CLARITY.{' '}
              <span className="text-[#F2B705]">BUILT TO PERFORM.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            Every engagement is custom-scoped around your business workflow—with
            transparent milestones and complete code &amp; domain ownership.
          </p>
        </div>

        {/* 3x2 Desktop / 1-Col Mobile Services Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {CORE_SERVICES.map((service) => {
            const IconComponent = SERVICE_ICONS[service.iconName] || Globe
            return (
              <article
                key={service.id}
                className="service-card-item group rounded-2xl bg-[#FAF8F5] text-[#1B3A63] border border-white/20 p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_50px_-24px_rgba(8,19,38,0.65)] hover:-translate-y-1 transition-transform duration-300 will-change-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3A63] text-[#F2B705] shadow-xs group-hover:bg-[#B8252A] group-hover:text-white transition-colors duration-200">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#1B3A63]/8 text-[#1B3A63] text-[11px] font-semibold">
                        {service.tag}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#B8252A]">
                        {service.num}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-['Archivo_Black'] uppercase text-lg sm:text-xl leading-snug tracking-tight text-[#1B3A63] mt-6">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5DFD3] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onRequestQuote?.(service.enquiryValue)}
                    className="cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B8252A] hover:text-[#1B3A63] transition-colors group/btn"
                  >
                    <span>Request Quote</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <span className="text-[11px] font-medium text-[#1B3A63]/55">
                    Custom Scope
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
