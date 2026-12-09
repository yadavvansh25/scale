import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Check, Clock, Users } from 'lucide-react'
import { buildWhatsAppUrl } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

const CLINIC_QUEUE = [
  {
    token: '#A-104',
    initials: 'PS',
    patient: 'Priya Sharma',
    slot: '11:15 AM',
    status: 'In Consultation',
    avatarClass: 'bg-[#1B3A63]/10 text-[#1B3A63]',
    badgeClass: 'bg-blue-50/90 text-[#1B3A63] border-blue-200/80',
  },
  {
    token: '#A-105',
    initials: 'RV',
    patient: 'Rohan Verma',
    slot: '11:30 AM',
    status: 'Confirmed Online',
    avatarClass: 'bg-emerald-500/10 text-emerald-700',
    badgeClass: 'bg-emerald-50/90 text-emerald-700 border-emerald-200/80',
  },
  {
    token: '#A-106',
    initials: 'MJ',
    patient: 'Meera Joshi',
    slot: '11:45 AM',
    status: 'WhatsApp Reminded',
    avatarClass: 'bg-amber-500/15 text-amber-800',
    badgeClass: 'bg-amber-50/90 text-amber-800 border-amber-200/80',
  },
]

const TESTIMONIAL_QUOTE =
  "SCALE didn't just hand us a website — they built a complete appointment system that our clinic staff and patients actually love using every single day."

const QUOTE_WORDS = TESTIMONIAL_QUOTE.split(' ')

export default function CaseStudyHorizontal({ onOpenWhatsApp }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressBarRef = useRef(null)
  const windowRef = useRef(null)
  const toastRef = useRef(null)
  const metricsWrapRef = useRef(null)
  const panel2Ref = useRef(null)
  const bookingCountRef = useRef(null)
  const speedCountRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Restrained GSAP stagger entrance on window, floating toast, and metric cards
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const revealTargets = [
          windowRef.current,
          toastRef.current,
          ...(metricsWrapRef.current
            ? gsap.utils.toArray('.case-metric-card', metricsWrapRef.current)
            : []),
        ].filter(Boolean)

        if (revealTargets.length > 0) {
          gsap.fromTo(
            revealTargets,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true,
                refreshPriority: 4,
              },
            }
          )
        }

        const bookingCounter = { val: 0 }
        const speedCounter = { val: 2.4 }

        ScrollTrigger.create({
          trigger: section,
          start: 'top 74%',
          once: true,
          refreshPriority: 4,
          onEnter: () => {
            gsap.to(bookingCounter, {
              val: 100,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: () => {
                if (bookingCountRef.current) {
                  bookingCountRef.current.textContent = `${Math.round(bookingCounter.val)}%`
                }
              },
            })

            gsap.to(speedCounter, {
              val: 0.8,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: () => {
                if (speedCountRef.current) {
                  speedCountRef.current.textContent = `< ${speedCounter.val.toFixed(1)}s`
                }
              },
            })
          },
        })
      })

      // Desktop Pinned Horizontal Glide + containerAnimation Quote Word Reveal
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktop, isMobile, noReduce } = context.conditions
          if (!noReduce) return

          const quoteWords = gsap.utils.toArray('.quote-word', panel2Ref.current)

          if (isDesktop) {
            const horizontalTween = gsap.to(track, {
              xPercent: -50,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                pin: true,
                scrub: 1,
                end: () => `+=${window.innerWidth * 1.2}`,
                invalidateOnRefresh: true,
                refreshPriority: 5,
                onUpdate: (self) => {
                  if (progressBarRef.current) {
                    progressBarRef.current.style.transform = `scaleX(${self.progress})`
                  }
                },
              },
            })

            if (quoteWords.length > 0 && panel2Ref.current) {
              gsap.fromTo(
                quoteWords,
                { opacity: 0.2, y: 20 },
                {
                  opacity: 1,
                  y: 0,
                  stagger: 0.04,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: panel2Ref.current,
                    containerAnimation: horizontalTween,
                    start: 'left 82%',
                    end: 'left 20%',
                    scrub: true,
                    refreshPriority: 4,
                  },
                }
              )
            }
          } else if (isMobile && quoteWords.length > 0 && panel2Ref.current) {
            gsap.fromTo(
              quoteWords,
              { opacity: 0.2, y: 20 },
              {
                opacity: 1,
                y: 0,
                stagger: 0.04,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel2Ref.current,
                  start: 'top 82%',
                  end: 'top 32%',
                  scrub: true,
                  refreshPriority: 4,
                },
              }
            )
          }
        }
      )
    }, sectionRef)

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(raf)
      ctx.revert()
    }
  }, [])

  const handleBuildSimilar = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp()
    } else {
      window.open(
        buildWhatsAppUrl(
          'Hi SCALE team, I liked the Dr. Ankita Agrawal Clinic case study and want to build something similar for my business.'
        ),
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative lg:min-h-screen lg:h-screen lg:overflow-hidden bg-[#FAF8F5] border-b border-[#E5DFD3]"
    >
      {/* Top Horizontal Scroll Progress Bar (Desktop Pinned) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 inset-x-0 z-30 h-1 bg-[#1B3A63]/10"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[#B8252A] origin-left will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Wide Horizontal Track (200vw on Desktop, Stacked Vertically on Mobile) */}
      <div
        ref={trackRef}
        className="w-full lg:w-[200vw] lg:h-full flex flex-col lg:flex-row lg:flex-nowrap will-change-transform"
      >
        {/* PANEL 1 (Left 100vw): Unified Editorial Case Study */}
        <div className="w-full lg:w-screen lg:min-h-screen shrink-0 flex items-center bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 w-full">
            {/* Crisp Unified Top Header Bar */}
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-5 mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
                REAL RESULTS, NOT PROMISES.
              </p>
              <span className="text-xs font-semibold tracking-widest text-[#1B3A63]/60">
                CASE STUDY · 01
              </span>
            </div>

            {/* Elevated White Editorial Showcase Card */}
            <div className="bg-white border border-[#E5DFD3] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-24px_rgba(27,58,99,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Visual: Sleek Frameless Browser Window + Floating Depth Toast */}
              <div className="lg:col-span-7">
                <div
                  ref={windowRef}
                  className="rounded-2xl border border-[#E5DFD3] bg-[#FAF8F5] shadow-lg overflow-hidden will-change-transform"
                >
                  {/* Minimal Browser Chrome */}
                  <div className="bg-white border-b border-[#E5DFD3] px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E5DFD3]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E5DFD3]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E5DFD3]" />
                    </div>

                    <div className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DFD3]/80 text-[11px] font-medium text-[#4A5568] truncate">
                      drankitaagrawal.in/dashboard
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live Queue
                    </span>
                  </div>

                  {/* Refined Dashboard UI Inside */}
                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Clean 3-Card KPI Strip */}
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      <div className="bg-white rounded-xl border border-[#E5DFD3]/80 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                          <Calendar className="w-3.5 h-3.5 text-[#1B3A63]" aria-hidden="true" />
                          <span>Today</span>
                        </div>
                        <div className="font-['Archivo_Black'] text-base sm:text-lg text-[#1B3A63] mt-1.5 tracking-tight">
                          34 Slots
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-[#E5DFD3]/80 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                          <Users className="w-3.5 h-3.5 text-[#1B3A63]" aria-hidden="true" />
                          <span>Checked In</span>
                        </div>
                        <div className="font-['Archivo_Black'] text-base sm:text-lg text-[#1B3A63] mt-1.5 tracking-tight">
                          21
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-[#E5DFD3]/80 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                          <Clock className="w-3.5 h-3.5 text-[#B8252A]" aria-hidden="true" />
                          <span>Avg Wait</span>
                        </div>
                        <div className="font-['Archivo_Black'] text-base sm:text-lg text-[#1B3A63] mt-1.5 tracking-tight">
                          6 min
                        </div>
                      </div>
                    </div>

                    {/* Clean Patient Queue List */}
                    <div className="bg-white rounded-xl border border-[#E5DFD3]/80 divide-y divide-[#E5DFD3]/70">
                      {CLINIC_QUEUE.map((row) => (
                        <div
                          key={row.token}
                          className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-3 text-xs"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${row.avatarClass}`}
                            >
                              {row.initials}
                            </span>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-mono text-[11px] font-semibold text-[#64748B] shrink-0">
                                {row.token}
                              </span>
                              <span className="font-semibold text-[#1B3A63] truncate">
                                {row.patient}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="hidden sm:inline text-[11px] font-medium text-[#64748B]">
                              {row.slot}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${row.badgeClass}`}
                            >
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Depth Accent Notification Card */}
                <div
                  ref={toastRef}
                  className="hidden sm:flex items-center gap-3 bg-white border border-[#E5DFD3] rounded-xl px-4 py-3 shadow-xl -mt-6 mr-4 ml-auto relative z-10 w-fit will-change-transform"
                >
                  <span
                    aria-hidden="true"
                    className="h-6 w-6 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-xs font-semibold text-[#1B3A63]">
                    WhatsApp Reminder Sent · Zero No-Shows
                  </span>
                </div>
              </div>

              {/* Right Column: Structured Hierarchy & Metric Cards */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] text-xs font-semibold text-[#1B3A63]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8252A]" />
                  Healthcare · Bhopal, India
                </span>

                <h2 className="font-['Archivo_Black'] uppercase text-3xl sm:text-4xl text-[#1B3A63] leading-[1.08] tracking-tight mt-4">
                  DR. ANKITA AGRAWAL CLINIC
                </h2>

                <p className="text-[#4A5568] text-base leading-relaxed mt-4">
                  Replaced manual phone-call scheduling with a sub-1s clinic
                  website and a custom doctor appointment dashboard.
                </p>

                {/* Structured 3-Column Metric Cards */}
                <div
                  ref={metricsWrapRef}
                  className="grid grid-cols-3 gap-3 mt-8"
                >
                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E5DFD3]/90 rounded-2xl p-4 will-change-transform">
                    <div
                      ref={bookingCountRef}
                      className="text-xl sm:text-2xl font-['Archivo_Black'] text-[#1B3A63] leading-none"
                    >
                      100%
                    </div>
                    <div className="text-xs text-[#64748B] mt-2 leading-snug">
                      Digital Bookings
                    </div>
                  </div>

                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E5DFD3]/90 rounded-2xl p-4 will-change-transform">
                    <div
                      ref={speedCountRef}
                      className="text-xl sm:text-2xl font-['Archivo_Black'] text-[#B8252A] leading-none"
                    >
                      &lt; 0.8s
                    </div>
                    <div className="text-xs text-[#64748B] mt-2 leading-snug">
                      Mobile Load Speed
                    </div>
                  </div>

                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E5DFD3]/90 rounded-2xl p-4 will-change-transform">
                    <div className="text-xl sm:text-2xl font-['Archivo_Black'] text-[#1B3A63] leading-none">
                      Zero
                    </div>
                    <div className="text-xs text-[#64748B] mt-2 leading-snug">
                      Manual Scheduling
                    </div>
                  </div>
                </div>

                {/* Clean Action + Scroll Footer */}
                <div className="mt-8 pt-6 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBuildSimilar}
                    className="cursor-pointer bg-[#1B3A63] text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-[#142C4C] transition"
                  >
                    Build Something Similar →
                  </button>

                  <span className="text-xs font-medium text-[#B8252A]">
                    Scroll for impact ↓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2 (Right 100vw): Deep Navy Client Testimonial & Impact Spotlight */}
        <div
          ref={panel2Ref}
          className="w-full lg:w-screen lg:min-h-screen shrink-0 bg-[#1B3A63] text-white flex items-center py-20 lg:pt-24 lg:pb-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="rounded-3xl border border-[#FAF8F5]/20 bg-[#FAF8F5]/[0.04] p-8 sm:p-12 lg:p-16">
              <div
                aria-hidden="true"
                className="font-['Playfair_Display'] text-7xl sm:text-8xl leading-none text-[#B8252A] select-none -mb-2"
              >
                “
              </div>

              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white leading-snug max-w-3xl">
                {QUOTE_WORDS.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="quote-word inline-block will-change-transform"
                  >
                    {word}
                    {index < QUOTE_WORDS.length - 1 ? '\u00A0' : ''}
                  </span>
                ))}
              </blockquote>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="font-heading text-lg font-bold text-white">
                    Dr. Ankita Agrawal
                  </div>
                  <div className="text-sm text-white/75 mt-0.5">
                    Dermatologist &amp; Clinic Founder, Bhopal
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <span className="bg-white/10 border border-white/15 text-white/90 px-4 py-2 rounded-lg text-sm font-medium">
                    Delivered in 18 Days
                  </span>
                  <span className="bg-white/10 border border-white/15 text-white/90 px-4 py-2 rounded-lg text-sm font-medium">
                    Custom React + Dashboard Architecture
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
