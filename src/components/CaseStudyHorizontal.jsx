import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, Stethoscope, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const CLINIC_QUEUE = [
  {
    token: '#A-104',
    patient: 'Priya Sharma',
    slot: '11:15 AM',
    status: 'In Consultation',
    badgeClass: 'bg-blue-50 text-[#1B3A63] border-blue-200',
  },
  {
    token: '#A-105',
    patient: 'Rohan Verma',
    slot: '11:30 AM',
    status: 'Confirmed Online',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    token: '#A-106',
    patient: 'Meera Joshi',
    slot: '11:45 AM',
    status: 'WhatsApp Reminded',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
]

const TESTIMONIAL_QUOTE =
  "SCALE didn't just hand us a website — they built a complete appointment system that our clinic staff and patients actually love using every single day."

const QUOTE_WORDS = TESTIMONIAL_QUOTE.split(' ')

export default function CaseStudyHorizontal() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressBarRef = useRef(null)
  const laptopRef = useRef(null)
  const panel2Ref = useRef(null)
  const bookingCountRef = useRef(null)
  const speedCountRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // 3D Laptop Unfold Entrance + Animated Metric Counters (all viewports when motion allowed)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (laptopRef.current) {
          gsap.fromTo(
            laptopRef.current,
            { rotateY: -18, rotateX: 12, scale: 0.88, opacity: 0 },
            {
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 76%',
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
          start: 'top 72%',
          once: true,
          refreshPriority: 4,
          onEnter: () => {
            gsap.to(bookingCounter, {
              val: 100,
              duration: 1.3,
              ease: 'power2.out',
              onUpdate: () => {
                if (bookingCountRef.current) {
                  bookingCountRef.current.textContent = `${Math.round(bookingCounter.val)}%`
                }
              },
            })

            gsap.to(speedCounter, {
              val: 0.8,
              duration: 1.3,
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

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative lg:h-screen lg:overflow-hidden bg-[#FAF8F5] border-b border-[#E5DFD3]"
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
        {/* PANEL 1 (Left 100vw): Flagship Case Study */}
        <div className="w-full lg:w-screen lg:h-screen shrink-0 flex items-center bg-[#FAF8F5] py-16 sm:py-20 lg:pt-24 lg:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A] mb-6 sm:mb-8">
              REAL RESULTS, NOT PROMISES.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Side: 3D Unfolding Laptop Mockup */}
              <div className="lg:col-span-6" style={{ perspective: '1200px' }}>
                <div
                  ref={laptopRef}
                  className="will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="rounded-t-2xl border-2 border-[#111827] bg-[#111827] p-2 sm:p-3 shadow-[0_24px_60px_rgba(27,58,99,0.16)]">
                    <div className="flex items-center justify-center pb-2" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                    </div>

                    {/* Realistic Minimalist White Clinic Dashboard UI */}
                    <div className="rounded-lg bg-white overflow-hidden border border-slate-200">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-[#FAF8F5]">
                        <div className="flex items-center gap-2.5">
                          <span className="h-7 w-7 rounded-lg bg-[#1B3A63] text-white flex items-center justify-center">
                            <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#1B3A63]">
                              Dr. Ankita Agrawal Clinic
                            </div>
                            <div className="text-[10px] text-slate-500">
                              Website &amp; Doctor Appointment Dashboard
                            </div>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          Live Queue
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 space-y-4">
                        <div className="grid grid-cols-3 gap-2.5">
                          <div className="rounded-lg border border-slate-200 bg-[#FAF8F5] p-2.5">
                            <div className="flex items-center gap-1 text-[10px] text-slate-500">
                              <Calendar className="w-3 h-3 text-[#1B3A63]" aria-hidden="true" />
                              Today
                            </div>
                            <div className="font-heading text-base sm:text-lg font-extrabold text-[#1B3A63] mt-1">
                              34 Slots
                            </div>
                          </div>
                          <div className="rounded-lg border border-slate-200 bg-[#FAF8F5] p-2.5">
                            <div className="flex items-center gap-1 text-[10px] text-slate-500">
                              <Users className="w-3 h-3 text-[#1B3A63]" aria-hidden="true" />
                              Checked In
                            </div>
                            <div className="font-heading text-base sm:text-lg font-extrabold text-[#1B3A63] mt-1">
                              21
                            </div>
                          </div>
                          <div className="rounded-lg border border-slate-200 bg-[#FAF8F5] p-2.5">
                            <div className="flex items-center gap-1 text-[10px] text-slate-500">
                              <Clock className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
                              Avg Wait
                            </div>
                            <div className="font-heading text-base sm:text-lg font-extrabold text-[#1B3A63] mt-1">
                              6 min
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 divide-y divide-slate-200">
                          {CLINIC_QUEUE.map((row) => (
                            <div
                              key={row.token}
                              className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="font-mono text-[11px] font-semibold text-slate-500">
                                  {row.token}
                                </span>
                                <span className="font-semibold text-[#1B3A63]">
                                  {row.patient}
                                </span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <span className="hidden sm:inline text-[11px] text-slate-500">
                                  {row.slot}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${row.badgeClass}`}
                                >
                                  {row.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Laptop Hinge Base */}
                  <div className="mx-auto w-[104%] -ml-[2%] h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 border border-slate-400 flex items-start justify-center">
                    <div className="w-16 h-1 rounded-b-md bg-slate-500/60" />
                  </div>
                </div>
              </div>

              {/* Right Side: Case Study Narrative + 3 Animated Metrics */}
              <div className="lg:col-span-6">
                <span className="inline-block bg-[#1B3A63]/10 text-[#1B3A63] px-3 py-1 rounded-md text-xs font-semibold">
                  Healthcare · Bhopal, India
                </span>

                <h2 className="font-['Archivo_Black'] uppercase text-3xl sm:text-4xl lg:text-5xl text-[#1B3A63] mt-4 leading-[1.06] tracking-tight">
                  DR. ANKITA AGRAWAL CLINIC
                </h2>

                <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-lg leading-relaxed">
                  Replaced manual phone-call scheduling with a sub-1s clinic
                  website and a custom doctor appointment dashboard.
                </p>

                {/* 3 Bold Metric Blocks */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#E5DFD3]">
                  <div>
                    <div
                      ref={bookingCountRef}
                      className="font-['Archivo_Black'] text-2xl sm:text-3xl text-[#1B3A63]"
                    >
                      100%
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      Digital Bookings
                    </div>
                  </div>
                  <div>
                    <div
                      ref={speedCountRef}
                      className="font-['Archivo_Black'] text-2xl sm:text-3xl text-[#B8252A]"
                    >
                      &lt; 0.8s
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      Mobile Load Speed
                    </div>
                  </div>
                  <div>
                    <div className="font-['Archivo_Black'] text-2xl sm:text-3xl text-[#1B3A63]">
                      Zero
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      Manual Scheduling
                    </div>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#B8252A] mt-8 flex items-center gap-2">
                  <span>Keep scrolling to read client impact</span>
                  <span aria-hidden="true">→</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2 (Right 100vw): Deep Navy Client Testimonial & Impact Spotlight */}
        <div
          ref={panel2Ref}
          className="w-full lg:w-screen lg:h-screen shrink-0 bg-[#1B3A63] text-white flex items-center py-20 lg:pt-24 lg:pb-12"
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
