import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  Mic,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { COLLAGE_COLUMNS } from '../data/siteData'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import TornPaperDivider from './TornPaperDivider'

gsap.registerPlugin(ScrollTrigger)

function StudioShowcaseCard({ card }) {
  switch (card.variant) {
    case 'clinic':
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#F3F0EA] text-[#1B3A63] p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-black/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8252A]">
              {card.category}
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight mt-1.5 text-[#1B3A63]">
              {card.title}
            </h3>
          </div>

          {/* Sleek Dark Laptop Mockup Frame */}
          <div className="mt-4">
            <div className="rounded-t-xl bg-[#111827] p-1.5 shadow-md">
              <div className="flex items-center justify-center pb-1" aria-hidden="true">
                <span className="h-1 w-1 rounded-full bg-slate-500" />
              </div>
              <div className="rounded-md bg-white p-2.5 space-y-2">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1B3A63]">
                    <Stethoscope className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
                    Doctor Portal
                  </span>
                  <span className="text-[9px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                    Live
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] bg-[#FAF8F5] px-2 py-1 rounded">
                    <span className="font-semibold text-[#111827]">10:30 AM · Priya S.</span>
                    <span className="text-[#1B3A63] font-bold">Confirmed</span>
                  </div>
                  <div className="flex justify-between text-[9px] bg-[#FAF8F5] px-2 py-1 rounded">
                    <span className="font-semibold text-[#111827]">10:45 AM · Rohan V.</span>
                    <span className="text-emerald-700 font-bold">Checked In</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mx-auto w-[106%] -ml-[3%] h-2 rounded-b-lg bg-[#9CA3AF]" />
          </div>
        </article>
      )

    case 'hospitality':
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#8B1A1F] text-[#FAF8F5] p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-black/15">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#F5D78E]/90">
              {card.category}
            </span>
            <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold leading-tight mt-1.5 text-[#F5D78E]">
              {card.title}
            </h3>
          </div>

          {/* Sleek Tablet Booking Preview */}
          <div className="mt-4 rounded-xl border-2 border-[#F5D78E]/30 bg-[#1B1212] p-3 shadow-md space-y-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold text-[#F5D78E]">Suite &amp; Wellness Pass</span>
              <span className="px-2 py-0.5 rounded bg-[#F5D78E]/15 text-[#F5D78E] font-semibold">
                Supabase
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/10 p-2">
                <div className="text-[9px] text-white/70">Occupancy</div>
                <div className="font-heading text-sm font-bold text-white">94%</div>
              </div>
              <div className="rounded-lg bg-white/10 p-2">
                <div className="text-[9px] text-white/70">Active Passes</div>
                <div className="font-heading text-sm font-bold text-[#F5D78E]">418</div>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-11/12 rounded-full bg-[#F5D78E]" />
            </div>
          </div>
        </article>
      )

    case 'agritech':
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#0F2537] text-white p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-white/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F2B705]">
              {card.category}
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight mt-1.5 text-white">
              {card.title}
            </h3>
          </div>

          {/* Crisp Mobile Phone Mockup */}
          <div className="mt-4 mx-auto w-40 rounded-2xl border-2 border-slate-500/50 bg-[#07131D] p-2.5 shadow-xl">
            <div className="mx-auto h-1 w-8 rounded-full bg-white/25 mb-2" />
            <div className="rounded-xl bg-[#13314A] p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[9px]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#F2B705]">
                  <Mic className="w-3 h-3" aria-hidden="true" />
                  Voice Assist
                </span>
                <span className="text-emerald-300 font-semibold">Offline OK</span>
              </div>
              <p className="text-[10px] leading-snug text-white/90 font-medium">
                “Book Tractor + Rotavator for 7 AM”
              </p>
              <div className="rounded bg-[#F2B705] text-[#111827] text-center py-1 text-[9px] font-bold">
                2 Units Nearby
              </div>
            </div>
          </div>
        </article>
      )

    case 'airquality':
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#9A3412] text-[#FAF8F5] p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-black/15">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
              {card.category}
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight mt-1.5 text-white">
              {card.title}
            </h3>
          </div>

          {/* Glowing Dark-Screen Laptop Mockup */}
          <div className="mt-4">
            <div className="rounded-t-xl bg-[#111827] p-1.5 shadow-lg">
              <div className="rounded-md bg-[#0B1320] p-3 border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300">
                    <Activity className="w-3 h-3" aria-hidden="true" />
                    Live Telemetry
                  </span>
                  <span className="text-[9px] text-slate-300">FastAPI</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[9px] text-slate-400">Urban Index</div>
                    <div className="font-heading text-lg font-extrabold text-white">
                      64 <span className="text-xs font-semibold text-emerald-400">AQI</span>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-8" aria-hidden="true">
                    {[38, 60, 48, 82, 62, 45].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className="w-1.5 rounded-t bg-emerald-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mx-auto w-[106%] -ml-[3%] h-2 rounded-b-lg bg-[#D6D3D1]" />
          </div>
        </article>
      )

    case 'eventcraft':
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#D99B26] text-[#1C1917] p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-black/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1C1917]/80">
              {card.category}
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight mt-1.5 text-[#111827]">
              {card.title}
            </h3>
          </div>

          {/* Tilted Mobile UI Preview */}
          <div className="mt-4 flex justify-center py-1">
            <div className="w-40 -rotate-3 rounded-2xl border-2 border-[#1C1917]/80 bg-[#FAF8F5] p-2.5 shadow-xl space-y-2">
              <div className="flex items-center justify-between text-[9px] font-bold text-[#1B3A63]">
                <span className="inline-flex items-center gap-1">
                  <CalendarCheck className="w-3 h-3" aria-hidden="true" />
                  AI Schedule
                </span>
                <span className="bg-[#1B3A63] text-white px-1.5 py-0.5 rounded text-[8px]">
                  GenAI
                </span>
              </div>
              <div className="space-y-1 text-[9px]">
                <div className="rounded bg-white border border-black/10 px-2 py-1 font-semibold text-[#111827]">
                  01 · Vendor Shortlist
                </div>
                <div className="rounded bg-white border border-black/10 px-2 py-1 font-semibold text-[#111827]">
                  02 · Run-of-Show
                </div>
                <div className="rounded bg-[#1B3A63] text-white px-2 py-1 font-semibold">
                  Budget Balanced
                </div>
              </div>
            </div>
          </div>
        </article>
      )

    case 'beauty':
    default:
      return (
        <article className="rounded-2xl overflow-hidden shadow-lg bg-[#5C2D16] text-[#FAF8F5] p-5 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between border border-black/15">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#F5D78E]/90">
              {card.category}
            </span>
            <h3 className="font-['Playfair_Display'] italic text-xl sm:text-2xl font-bold leading-tight mt-1.5 text-[#FAF8F5]">
              {card.title}
            </h3>
          </div>

          {/* Minimalist Luxury Website Preview */}
          <div className="mt-4 rounded-xl bg-[#FAF8F5] text-[#5C2D16] p-3 shadow-md space-y-2">
            <div className="flex items-center justify-between border-b border-[#5C2D16]/15 pb-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold">
                <Sparkles className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
                Bridal &amp; Studio
              </span>
              <span className="text-[9px] font-semibold text-[#5C2D16]/75">0.6s Load</span>
            </div>
            <div className="space-y-1 text-[9px] font-semibold">
              <div className="flex justify-between rounded bg-white px-2 py-1">
                <span>Bridal Studio</span>
                <span className="text-[#B8252A]">Book →</span>
              </div>
              <div className="flex justify-between rounded bg-white px-2 py-1">
                <span>Skin &amp; Hair Care</span>
                <span className="text-[#B8252A]">Book →</span>
              </div>
            </div>
          </div>
        </article>
      )
  }
}

export default function Hero({ onScrollTo }) {
  const shouldReduceMotion = useReducedMotion()

  const heroSectionRef = useRef(null)
  const leftColRef = useRef(null)
  const collageSlotRef = useRef(null)
  const collageRef = useRef(null)
  const trackRefs = useRef([])
  const marqueeTweensRef = useRef([])

  const startProjectUrl = buildWhatsAppUrl(
    'Hi SCALE team, I would like to start a project for my business.'
  )

  useEffect(() => {
    const section = heroSectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Infinite 3-column GSAP marquee loops (skip when reduced motion is active)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        marqueeTweensRef.current = trackRefs.current.map((track, colIndex) => {
          if (!track) return null

          if (colIndex === 1) {
            return gsap.fromTo(
              track,
              { yPercent: -50 },
              {
                yPercent: 0,
                repeat: -1,
                ease: 'none',
                duration: 25,
              }
            )
          }

          return gsap.to(track, {
            yPercent: -50,
            repeat: -1,
            ease: 'none',
            duration: colIndex === 2 ? 27 : 25,
          })
        })
      })

      // Desktop scroll-triggered expansion
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions
          if (!isDesktop || reduceMotion) return

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top 96px',
              end: '+=540',
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              refreshPriority: 10,
            },
          })

          tl.to(
            leftColRef.current,
            {
              x: -40,
              opacity: 0,
              ease: 'power1.inOut',
            },
            0
          )

          tl.to(
            collageRef.current,
            {
              x: () => {
                const sectionEl = heroSectionRef.current
                const slot = collageSlotRef.current
                if (!sectionEl || !slot) return 0
                const viewportCenter = sectionEl.clientWidth / 2
                const slotCenter = slot.offsetLeft + slot.offsetWidth / 2
                return viewportCenter - slotCenter
              },
              scale: () => {
                const sectionEl = heroSectionRef.current
                const slot = collageSlotRef.current
                if (!sectionEl || !slot) return 1.2
                const ratio = (sectionEl.clientWidth * 0.92) / slot.offsetWidth
                return Math.min(1.42, Math.max(1.12, ratio))
              },
              ease: 'power2.out',
            },
            0
          )
        }
      )
    }, heroSectionRef)

    let isMounted = true
    document.fonts?.ready.then(() => {
      if (isMounted) {
        ScrollTrigger.refresh()
      }
    })

    return () => {
      isMounted = false
      marqueeTweensRef.current = []
      ctx.revert()
    }
  }, [])

  const handleCollageMouseEnter = () => {
    marqueeTweensRef.current.forEach((tween) => {
      if (tween) {
        gsap.to(tween, {
          timeScale: 0.25,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    })
  }

  const handleCollageMouseLeave = () => {
    marqueeTweensRef.current.forEach((tween) => {
      if (tween) {
        gsap.to(tween, {
          timeScale: 1,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    })
  }

  return (
    <section
      id="top"
      ref={heroSectionRef}
      className="hero-bg relative overflow-hidden min-h-[88vh]"
    >
      {/* Subtle translucent light overlay for crisp headline & sub-text legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-white/15 z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full min-h-[88vh] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Column (aligned to max-w-7xl left edge on desktop) */}
        <div
          ref={leftColRef}
          className="lg:col-span-5 flex flex-col justify-center px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 will-change-transform"
        >
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-[#1B3A63]"
          >
            WEBSITES, SOFTWARE &amp; APPS THAT BRING YOU{' '}
            <span className="text-[#B8252A]">BUSINESS.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.12 }}
            className="text-[#2C251D] text-base sm:text-lg font-medium max-w-md mt-5 leading-relaxed"
          >
            Custom websites, software, cloud dashboards and mobile apps. One
            engineering team, built in India.
          </motion.p>

          {/* Rectangular CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="flex flex-wrap items-center gap-3.5 mt-7"
          >
            <a
              href={startProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-[#1B3A63] hover:bg-[#132B4A] text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold transition-all duration-200 shadow-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                onScrollTo?.('#work')
              }}
              className="inline-flex items-center justify-center border-2 border-[#1B3A63] text-[#1B3A63] bg-transparent hover:bg-[#1B3A63]/10 px-6 py-3 rounded-md text-sm sm:text-base font-semibold transition-colors duration-200"
            >
              See Our Work
            </a>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.3 }}
            className="text-sm text-[#3A3126] mt-6 font-medium"
          >
            Trusted by clinics, hospitality brands &amp; fast-growing startups.
          </motion.p>
        </div>

        {/* Right Column: Full-Bleed Rich Color-Blocked 3-Column Vertical Collage */}
        <div
          id="collage-showcase"
          ref={collageSlotRef}
          className="lg:col-span-7 relative flex items-stretch p-0"
        >
          <div
            ref={collageRef}
            onMouseEnter={handleCollageMouseEnter}
            onMouseLeave={handleCollageMouseLeave}
            style={{ transformOrigin: 'center center' }}
            className="relative h-[520px] sm:h-[600px] lg:h-[88vh] w-full overflow-hidden pr-3 pl-3 lg:pl-2 lg:pr-4 will-change-transform"
          >
            {/* 3-Column Vertical Infinite GSAP Marquee */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 h-full">
              {COLLAGE_COLUMNS.map((columnCards, colIndex) => (
                <div
                  key={colIndex}
                  className={cn(
                    'overflow-hidden h-full',
                    colIndex === 2 && 'hidden sm:block'
                  )}
                >
                  <div
                    ref={(el) => {
                      trackRefs.current[colIndex] = el
                    }}
                    className="collage-track gap-3.5 sm:gap-4 pb-3.5 sm:pb-4"
                  >
                    {[
                      ...columnCards,
                      ...columnCards,
                      ...columnCards,
                      ...columnCards,
                    ].map((card, idx) => (
                      <div
                        key={`${card.id}-${idx}`}
                        aria-hidden={idx >= columnCards.length ? 'true' : undefined}
                      >
                        <StudioShowcaseCard card={card} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <TornPaperDivider triggerRef={heroSectionRef} />
    </section>
  )
}
