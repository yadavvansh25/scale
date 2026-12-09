import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Mic,
  Pause,
  Play,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { COLLAGE_COLUMNS } from '../data/siteData'
import { buildWhatsAppUrl, cn } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

function CollageCardMockup({ card }) {
  return (
    <article
      className={cn(
        'rounded-2xl border p-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.04)]',
        card.toneClass
      )}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className={cn('text-[10px] font-bold uppercase tracking-wider', card.accentText)}>
          {card.category}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
      </div>

      {/* Mini UI Preview Surface */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2.5">
        {card.previewType === 'clinic' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <Stethoscope className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                Live Queue
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                100% Online
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded-lg bg-[#F8F9FA] px-2 py-1.5 text-[10px]">
                <span className="font-medium text-[#0F172A]">#A-104 · 11:15 AM</span>
                <span className="font-semibold text-[#1E3A8A]">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#F8F9FA] px-2 py-1.5 text-[10px]">
                <span className="font-medium text-[#0F172A]">#A-105 · 11:30 AM</span>
                <span className="font-semibold text-emerald-700">Confirmed</span>
              </div>
            </div>
          </>
        )}

        {card.previewType === 'hospitality' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <Building2 className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                Room &amp; Pass Desk
              </span>
              <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full">
                Supabase
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-[#F8F9FA] p-2">
                <div className="text-[9px] text-[#475569]">Occupancy</div>
                <div className="font-display text-sm font-bold text-[#0F172A]">92%</div>
              </div>
              <div className="rounded-lg bg-[#F8F9FA] p-2">
                <div className="text-[9px] text-[#475569]">Tickets</div>
                <div className="font-display text-sm font-bold text-[#0F172A]">418</div>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-11/12 rounded-full bg-amber-600" />
            </div>
          </>
        )}

        {card.previewType === 'agritech' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <Mic className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                Voice Assist
              </span>
              <span className="text-[10px] font-semibold text-[#0F172A] bg-slate-100 px-2 py-0.5 rounded-full">
                Offline-First
              </span>
            </div>
            <div className="rounded-lg bg-[#0F172A] text-white p-2 text-[10px] leading-snug">
              “Book Tractor + Rotavator for 7:00 AM”
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#475569]">
              <span>Jetpack Compose</span>
              <span className="font-semibold text-emerald-700">2 Ready</span>
            </div>
          </>
        )}

        {card.previewType === 'airquality' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <Activity className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                Urban AQI
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Live Stream
              </span>
            </div>
            <div className="flex items-end justify-between rounded-lg bg-[#F8F9FA] px-2.5 py-2">
              <div>
                <div className="text-[9px] text-[#475569]">Index</div>
                <div className="font-display text-base font-extrabold text-[#0F172A]">
                  64 AQI
                </div>
              </div>
              <div className="flex items-end gap-1 h-7" aria-hidden="true">
                {[40, 62, 50, 75, 58, 42].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="w-1.5 rounded-t bg-emerald-600"
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {card.previewType === 'eventcraft' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <CalendarClock className="w-3.5 h-3.5 text-purple-700" aria-hidden="true" />
                AI Timeline
              </span>
              <span className="text-[10px] font-semibold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-full">
                GenAI
              </span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="flex items-center justify-between rounded-md bg-[#F8F9FA] px-2 py-1.5">
                <span className="font-medium text-[#0F172A]">Vendor Shortlist</span>
                <span className="font-semibold text-emerald-700">Synced</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#F8F9FA] px-2 py-1.5">
                <span className="font-medium text-[#0F172A]">Run-of-Show</span>
                <span className="font-semibold text-purple-700">Generated</span>
              </div>
            </div>
          </>
        )}

        {card.previewType === 'beauty' && (
          <>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                <Sparkles className="w-3.5 h-3.5 text-rose-700" aria-hidden="true" />
                Mobile Menu
              </span>
              <span className="text-[10px] font-semibold text-rose-800 bg-rose-50 px-2 py-0.5 rounded-full">
                0.6s Load
              </span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="flex items-center justify-between rounded-md bg-[#F8F9FA] px-2 py-1.5">
                <span className="font-medium text-[#0F172A]">Bridal Studio</span>
                <span className="font-semibold text-rose-700">Book →</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#F8F9FA] px-2 py-1.5">
                <span className="font-medium text-[#0F172A]">Skin &amp; Hair Care</span>
                <span className="font-semibold text-rose-700">Book →</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card Title */}
      <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#0F172A] mt-3 truncate">
        {card.title}
      </h3>
    </article>
  )
}

export default function Hero({ onScrollTo }) {
  const shouldReduceMotion = useReducedMotion()
  const [marqueePaused, setMarqueePaused] = useState(false)

  const heroSectionRef = useRef(null)
  const heroContainerRef = useRef(null)
  const leftColRef = useRef(null)
  const collageSlotRef = useRef(null)
  const collageRef = useRef(null)

  const startProjectUrl = buildWhatsAppUrl(
    'Hi SCALE team, I would like to start a project for my business.'
  )

  useEffect(() => {
    const section = heroSectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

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
              end: 'bottom 88%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })

          tl.to(
            leftColRef.current,
            {
              y: -56,
              opacity: 0.08,
              ease: 'power1.inOut',
            },
            0
          )

          tl.to(
            collageRef.current,
            {
              x: () => {
                const container = heroContainerRef.current
                const slot = collageSlotRef.current
                if (!container || !slot) return 0
                const containerCenter = container.clientWidth / 2
                const slotCenter = slot.offsetLeft + slot.offsetWidth / 2
                return containerCenter - slotCenter
              },
              y: () => {
                const left = leftColRef.current
                if (!left) return 150
                return Math.max(130, Math.round(left.offsetHeight * 0.36))
              },
              scale: () => {
                const container = heroContainerRef.current
                const slot = collageSlotRef.current
                if (!container || !slot) return 1.25
                const targetWidth = container.clientWidth - 64
                const ratio = targetWidth / slot.offsetWidth
                return Math.min(1.48, Math.max(1.15, ratio))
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
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="top"
      ref={heroSectionRef}
      className="relative overflow-x-clip dot-grid-bg border-b border-[#E5E7EB]"
    >
      {/* Subtle Radial Fade */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white"
        aria-hidden="true"
      />

      <div
        ref={heroContainerRef}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-[340px]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column */}
          <div ref={leftColRef} className="lg:col-span-5 space-y-6 will-change-transform">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E5E7EB] bg-white shadow-2xs text-xs font-semibold text-[#1E3A8A]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]"
                aria-hidden="true"
              />
              Built in India · Engineered for Scale
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.05] text-slate-900"
            >
              Websites, software &amp; apps that{' '}
              <span className="text-[#1E3A8A]">bring you business.</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.16 }}
              className="text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed"
            >
              Custom-coded websites, cloud dashboards, and mobile apps. One
              engineering team, built in India.
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href={startProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1E3A8A] hover:bg-[#0F172A] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <span>Start Your Project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  onScrollTo?.('#work')
                }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F8F9FA] text-[#0F172A] border border-[#E5E7EB] hover:border-slate-300 text-sm sm:text-base font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>See Our Work</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#475569] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.34 }}
              className="text-xs sm:text-sm text-[#475569] pt-2 font-medium"
            >
              Trusted by clinics, hospitality brands &amp; fast-growing startups.
            </motion.p>
          </div>

          {/* Right Column: Scroll-Expanding 3-Column Vertical Collage */}
          <div id="collage-showcase" ref={collageSlotRef} className="lg:col-span-7 relative">
            <div
              ref={collageRef}
              style={{ transformOrigin: 'center center' }}
              className="collage-marquee-group relative h-[430px] sm:h-[490px] lg:h-[520px] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8F9FA] p-3 sm:p-4 shadow-[0_24px_60px_rgba(15,23,42,0.08)] will-change-transform"
            >
              {/* Top & Bottom Edge Fade Masks */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-14 z-10 bg-gradient-to-b from-[#F8F9FA] to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-10 bg-gradient-to-t from-[#F8F9FA] to-transparent"
                aria-hidden="true"
              />

              {/* Subtle Accessibility Pause Toggle */}
              <button
                type="button"
                onClick={() => setMarqueePaused((prev) => !prev)}
                aria-label={marqueePaused ? 'Play showcase feed' : 'Pause showcase feed'}
                className="cursor-pointer absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-[#0F172A] shadow-xs hover:bg-white transition-colors"
              >
                {marqueePaused ? (
                  <>
                    <Play className="w-3 h-3 text-[#1E3A8A]" aria-hidden="true" />
                    Play
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 text-[#1E3A8A]" aria-hidden="true" />
                    Pause
                  </>
                )}
              </button>

              {/* 3-Column Vertical Marquee Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5 h-full">
                {COLLAGE_COLUMNS.map((columnCards, colIndex) => {
                  const directionClass =
                    colIndex === 1
                      ? 'collage-track-down'
                      : colIndex === 2
                        ? 'collage-track-up-slow'
                        : 'collage-track-up'

                  return (
                    <div
                      key={colIndex}
                      className={cn(
                        'overflow-hidden h-full',
                        colIndex === 2 && 'hidden sm:block'
                      )}
                    >
                      <div
                        className={cn('collage-track gap-3 sm:gap-3.5 pb-3 sm:pb-3.5', directionClass)}
                        data-paused={marqueePaused ? 'true' : 'false'}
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
                            <CollageCardMockup card={card} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
