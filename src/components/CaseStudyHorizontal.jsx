import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Star,
  Stethoscope,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const TESTIMONIAL_QUOTE =
  "SCALE didn't just hand us a website — they built a complete appointment system that our clinic staff and patients actually love using every single day."

const QUOTE_WORDS = TESTIMONIAL_QUOTE.split(' ')

export default function CaseStudyHorizontal({
  id = 'case-study',
  onOpenEnquiry,
}) {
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
    onOpenEnquiry?.({
      service: 'Custom Booking & Management Dashboard',
      industry: 'Private Clinic / Doctor',
      notes: 'Interested in a clinic website & appointment booking dashboard similar to Dr. Ankita Agrawal Clinic.',
    })
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      data-snap-section="true"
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 w-full">
            {/* Crisp Unified Top Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD3] pb-4 sm:pb-5 mb-6 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
                REAL RESULTS, NOT PROMISES.
              </p>
              <span className="tabular-nums text-xs font-semibold tracking-widest text-[#1B3A63]/60">
                CASE STUDY — 01
              </span>
            </div>

            {/* Elevated White Editorial Showcase Card */}
            <div className="bg-white border border-[#E2DACB] rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 shadow-[0_20px_50px_-24px_rgba(27,58,99,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
              {/* Left Visual: Warm Showcase Pad + Deep Navy Browser Window + Floating Review Badge */}
              <div className="lg:col-span-7">
                <div className="bg-[#F3EFE7] border border-[#E2DACB] rounded-xl sm:rounded-2xl p-3 sm:p-5">
                  <div
                    ref={windowRef}
                    className="rounded-xl border border-[#1B3A63]/15 bg-white shadow-lg overflow-hidden will-change-transform"
                  >
                    {/* SCALE Deep Navy Browser Chrome */}
                    <div className="bg-[#1B3A63] text-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#B8252A]" />
                        <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#F2B705]" />
                        <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-white/40" />
                      </div>

                      <a
                        href="https://skin-one-clinic.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        className="pointer-events-auto relative z-50 cursor-pointer inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white text-[11px] sm:text-xs font-medium transition-colors max-w-[165px] sm:max-w-none truncate"
                      >
                        <span className="truncate">skin-one-clinic.vercel.app</span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-80" aria-hidden="true" />
                      </a>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B705] text-[#1B3A63] font-bold text-[11px] px-2.5 py-0.5 shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1B3A63]" aria-hidden="true" />
                        Live
                      </span>
                    </div>

                    {/* Live Website Screenshot (Top Chrome Cropped Cleanly) */}
                    <div className="overflow-hidden aspect-[16/9] bg-white relative">
                      <img
                        src="/case-studies/skinoneclinic.jpg"
                        alt="Skin One Clinic — Dr. Ankita Agrawal Website"
                        className="w-full h-full object-cover object-bottom block select-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Deep Navy Google Reviews Badge */}
                <div
                  ref={toastRef}
                  className="hidden sm:flex items-center gap-2.5 bg-[#1B3A63] text-white border border-white/15 rounded-xl px-4 py-3 shadow-xl -mt-6 mr-4 ml-auto relative z-10 w-fit will-change-transform"
                >
                  <Star
                    className="w-4 h-4 fill-[#F2B705] text-[#F2B705] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums text-xs font-semibold text-white">
                    4.9 / 5 — 303+ Google Reviews
                  </span>
                </div>
              </div>

              {/* Right Column: Unified SCALE Hierarchy & Metric Cards */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B3A63]/8 border border-[#1B3A63]/15 text-xs font-semibold text-[#1B3A63]">
                  <Stethoscope
                    className="w-3.5 h-3.5 text-[#B8252A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Healthcare / Bhopal, India</span>
                </span>

                <h2 className="font-heading font-bold uppercase text-2xl sm:text-4xl text-[#1B3A63] leading-[1.08] tracking-[-0.025em] mt-4">
                  DR. ANKITA AGRAWAL CLINIC
                </h2>

                <p className="text-[#1B3A63]/80 text-sm sm:text-base leading-relaxed mt-3 sm:mt-4">
                  Replaced manual phone-call scheduling with a sub-1s clinic
                  website and a custom doctor appointment dashboard.
                </p>

                {/* Structured 3-Column Metric Cards */}
                <div
                  ref={metricsWrapRef}
                  className="grid grid-cols-3 gap-2 sm:gap-3 mt-6 sm:mt-8"
                >
                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E2DACB] border-t-2 border-t-[#1B3A63] rounded-xl p-3 sm:p-4 will-change-transform">
                    <div
                      ref={bookingCountRef}
                      className="text-base sm:text-xl lg:text-2xl font-heading font-bold tabular-nums text-[#1B3A63] leading-none"
                    >
                      100%
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-[#1B3A63]/75 mt-1.5 sm:mt-2 leading-snug">
                      Digital Bookings
                    </div>
                  </div>

                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E2DACB] border-t-2 border-t-[#B8252A] rounded-xl p-3 sm:p-4 will-change-transform">
                    <div
                      ref={speedCountRef}
                      className="text-base sm:text-xl lg:text-2xl font-heading font-bold tabular-nums text-[#B8252A] leading-none"
                    >
                      &lt; 0.8s
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-[#1B3A63]/75 mt-1.5 sm:mt-2 leading-snug">
                      Mobile Load Speed
                    </div>
                  </div>

                  <div className="case-metric-card bg-[#FAF8F5] border border-[#E2DACB] border-t-2 border-t-[#1B3A63] rounded-xl p-3 sm:p-4 will-change-transform">
                    <div className="text-base sm:text-xl lg:text-2xl font-heading font-bold text-[#1B3A63] leading-none">
                      Zero
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-[#1B3A63]/75 mt-1.5 sm:mt-2 leading-snug">
                      Manual Scheduling
                    </div>
                  </div>
                </div>

                {/* Clean Action + Scroll Footer */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleBuildSimilar}
                      className="cursor-pointer min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#1B3A63] hover:bg-[#B8252A] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                    >
                      <span>Build Something Similar</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href="https://skin-one-clinic.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerDown={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      className="pointer-events-auto relative z-50 cursor-pointer min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border border-[#1B3A63] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <span className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#B8252A]">
                    <span>Scroll for impact</span>
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2 (Right 100vw): Deep Navy Client Testimonial & Impact Spotlight */}
        <div
          ref={panel2Ref}
          className="w-full lg:w-screen lg:min-h-screen shrink-0 bg-[#1B3A63] text-white flex items-center py-14 sm:py-20 lg:pt-24 lg:pb-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="rounded-2xl sm:rounded-3xl border border-[#FAF8F5]/20 bg-[#FAF8F5]/[0.04] p-6 sm:p-12 lg:p-16">
              <div
                aria-hidden="true"
                className="font-['Cinzel',serif] text-6xl sm:text-8xl leading-none text-[#B8252A] select-none -mb-2"
              >
                “
              </div>

              <blockquote className="text-xl sm:text-3xl lg:text-4xl font-medium text-white leading-snug max-w-3xl">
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
