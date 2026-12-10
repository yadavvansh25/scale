import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DELIVERY_PROCESS } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessSection({ id = 'process' }) {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const timeline = timelineRef.current
    if (!section || !timeline) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = timeline.querySelectorAll('.process-step-card')
        gsap.fromTo(
          items,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: timeline,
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
      className="relative bg-[#FAF8F5] py-20 lg:py-24 px-4 sm:px-6 border-b border-[#E5DFD3]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
              HOW WE WORK · 5-STEP DELIVERY PROCESS
            </p>
            <h2 className="font-['Archivo_Black'] uppercase text-[clamp(2rem,5vw,3.4rem)] leading-[1.06] tracking-tight text-[#1B3A63] mt-3">
              ZERO GUESSWORK.{' '}
              <span className="text-[#B8252A]">CLEAR HANDOVER.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            From locked scope documents to QA testing and live deployment—you
            see and approve every stage before we ship.
          </p>
        </div>

        {/* Horizontal 5-Step Process Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-[#E5DFD3]"
          />

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {DELIVERY_PROCESS.map((item, idx) => {
              const isFinal = idx === DELIVERY_PROCESS.length - 1
              return (
                <li
                  key={item.step}
                  className="process-step-card rounded-2xl bg-white border border-[#E5DFD3] p-6 flex flex-col justify-between shadow-[0_12px_32px_-22px_rgba(27,58,99,0.2)] hover:border-[#1B3A63]/35 transition-colors will-change-transform"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={
                          isFinal
                            ? 'inline-flex items-center justify-center h-10 w-10 rounded-xl bg-[#B8252A] text-white font-["Archivo_Black"] text-sm shadow-xs'
                            : 'inline-flex items-center justify-center h-10 w-10 rounded-xl bg-[#1B3A63] text-[#F2B705] font-["Archivo_Black"] text-sm shadow-xs'
                        }
                      >
                        {item.step}
                      </span>

                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#1B3A63]/45">
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="font-['Archivo_Black'] uppercase text-base sm:text-lg text-[#1B3A63] leading-snug tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                      {item.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className={
                      isFinal
                        ? 'mt-6 h-1 w-10 rounded-full bg-[#B8252A]'
                        : 'mt-6 h-1 w-10 rounded-full bg-[#F2B705]'
                    }
                  />
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
