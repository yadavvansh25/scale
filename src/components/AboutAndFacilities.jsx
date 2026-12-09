import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Bot,
  Globe,
  LayoutDashboard,
  PenTool,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { FACILITY_CARDS, SCALE_PILLARS } from '../data/siteData'
import { buildWhatsAppUrl, cn } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

const STORY_TEXT =
  'SCALE is a modern Indian software & web engineering studio. We turn complex business problems into fast websites, custom dashboards, and mobile apps—without agency bloat or bloated timelines.'

const STORY_WORDS = STORY_TEXT.split(' ')

const FACILITY_ICONS = {
  globe: Globe,
  layout: LayoutDashboard,
  smartphone: Smartphone,
  bot: Bot,
  pen: PenTool,
  shield: ShieldCheck,
}

export default function AboutAndFacilities({ id = 'services' }) {
  const shouldReduceMotion = useReducedMotion()

  const rootRef = useRef(null)
  const paragraphRef = useRef(null)
  const metricsRef = useRef(null)
  const metricPercentRef = useRef(null)
  const metricSpeedRef = useRef(null)
  const metricDirectRef = useRef(null)
  const pillarsRef = useRef(null)
  const facilitiesGridRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Word-by-word scroll-highlight paragraph reveal
        const words = gsap.utils.toArray('.scroll-reveal-word', paragraphRef.current)
        if (words.length > 0) {
          gsap.set(words, { opacity: 0.25 })
          gsap.to(words, {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: paragraphRef.current,
              start: 'top 84%',
              end: 'bottom 52%',
              scrub: true,
            },
          })
        }

        // 2. Key Metrics count-up when scrolled into view
        const percentCounter = { val: 0 }
        const speedCounter = { val: 3.0 }

        ScrollTrigger.create({
          trigger: metricsRef.current,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            gsap.to(percentCounter, {
              val: 100,
              duration: 1.35,
              ease: 'power2.out',
              onUpdate: () => {
                if (metricPercentRef.current) {
                  metricPercentRef.current.textContent = `${Math.round(percentCounter.val)}%`
                }
              },
            })

            gsap.to(speedCounter, {
              val: 1,
              duration: 1.25,
              ease: 'power2.out',
              onUpdate: () => {
                if (metricSpeedRef.current) {
                  metricSpeedRef.current.textContent = `< ${Math.max(1, Math.round(speedCounter.val))}s`
                }
              },
            })

            if (metricDirectRef.current) {
              gsap.fromTo(
                metricDirectRef.current,
                { y: 12, opacity: 0.2 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
              )
            }
          },
        })

        // 3. Stacked S-C-A-L-E pillars stagger-slide from right
        const pillarCards = gsap.utils.toArray('.scale-pillar-reveal', pillarsRef.current)
        if (pillarCards.length > 0) {
          gsap.fromTo(
            pillarCards,
            { x: 48, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: pillarsRef.current,
                start: 'top 80%',
                once: true,
              },
            }
          )
        }

        // 4. Staggered 6-card Facility Grid entrance
        const facilityCards = gsap.utils.toArray(
          '.facility-card-reveal',
          facilitiesGridRef.current
        )
        if (facilityCards.length > 0) {
          gsap.fromTo(
            facilityCards,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: facilitiesGridRef.current,
                start: 'top 80%',
                once: true,
              },
            }
          )
        }
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id={id} ref={rootRef} className="overflow-x-clip">
      {/* PART A: WHO WE ARE — EDITORIAL STORY + INTERACTIVE S-C-A-L-E PILLARS */}
      <section className="py-20 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Story + Scroll-Highlight + Metrics */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
                WHO WE ARE
              </p>
              <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight mt-3">
                NOT JUST CODERS.
                <br />
                YOUR TECH <span className="text-[#B8252A]">PARTNERS.</span>
              </h2>
            </div>

            {/* GSAP Scroll-Reveal Paragraph */}
            <p
              ref={paragraphRef}
              className="text-lg sm:text-xl leading-relaxed font-medium text-[#1B3A63]"
            >
              {STORY_WORDS.map((word, index) => (
                <span key={`${word}-${index}`} className="scroll-reveal-word inline-block">
                  {word}
                  {index < STORY_WORDS.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>

            {/* Animated Key Metrics Strip */}
            <div
              ref={metricsRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E5DFD3]"
            >
              <div className="pt-4">
                <div
                  ref={metricPercentRef}
                  className="font-['Archivo_Black'] text-3xl text-[#1B3A63]"
                >
                  100%
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Custom-Coded (Zero Templates)
                </p>
              </div>

              <div className="pt-4">
                <div
                  ref={metricSpeedRef}
                  className="font-['Archivo_Black'] text-3xl text-[#B8252A]"
                >
                  &lt; 1s
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Target Load Speed
                </p>
              </div>

              <div className="pt-4">
                <div
                  ref={metricDirectRef}
                  className="font-['Archivo_Black'] text-3xl text-[#1B3A63]"
                >
                  Direct
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Engineer-to-Client Access
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Stacked S-C-A-L-E Pillars */}
          <div ref={pillarsRef} className="lg:col-span-6 space-y-4">
            {SCALE_PILLARS.map((pillar) => (
              <div key={pillar.badge} className="scale-pillar-reveal">
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { x: 6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="group rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-6 shadow-xs hover:border-[#1B3A63]/40 hover:shadow-[0_12px_30px_rgba(27,58,99,0.08)] transition-all duration-200 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                    <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-xl bg-[#1B3A63] group-hover:bg-[#B8252A] text-white font-['Archivo_Black'] text-lg sm:text-xl flex items-center justify-center transition-colors duration-200">
                      {pillar.badge}
                    </div>
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1B3A63]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className="w-5 h-5 shrink-0 text-[#1B3A63]/50 group-hover:text-[#B8252A] transition-all duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART B: OUR FACILITIES & CAPABILITIES — 6 INTERACTIVE CARDS */}
      <section
        id="facilities"
        className="py-20 sm:py-24 bg-white border-t border-[#E5DFD3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
              WHAT WE PROVIDE
            </p>
            <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight mt-3">
              EVERYTHING YOU NEED TO{' '}
              <span className="text-[#B8252A]">LAUNCH &amp; GROW.</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
              End-to-end digital facilities under one roof—from first wireframe to
              live deployment and ongoing support.
            </p>
          </div>

          {/* 6 Interactive Facility Cards */}
          <div
            ref={facilitiesGridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14"
          >
            {FACILITY_CARDS.map((card) => {
              const Icon = FACILITY_ICONS[card.icon] || Globe
              const isNavy = card.variant === 'navy'
              const isCrimson = card.variant === 'crimson'
              const isCream = card.variant === 'cream'
              const isDark = isNavy || isCrimson

              const inquireUrl = buildWhatsAppUrl(
                `Hi SCALE team, I would like to inquire about ${card.title}.`
              )

              return (
                <div key={card.num} className="facility-card-reveal h-full">
                  <motion.article
                    initial="rest"
                    whileHover={shouldReduceMotion ? undefined : 'hover'}
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -6 },
                    }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className={cn(
                      'group relative h-full overflow-hidden rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300',
                      isNavy &&
                        'bg-[#1B3A63] text-white shadow-[0_14px_34px_rgba(27,58,99,0.16)] hover:shadow-[0_22px_48px_rgba(27,58,99,0.24)]',
                      isCrimson &&
                        'bg-[#B8252A] text-white shadow-[0_14px_34px_rgba(184,37,42,0.16)] hover:shadow-[0_22px_48px_rgba(184,37,42,0.24)]',
                      isCream &&
                        'bg-[#F3EFE6] text-[#1B3A63] border border-[#E5DFD3] hover:border-[#1B3A63] hover:shadow-[0_18px_40px_rgba(27,58,99,0.1)]',
                      !isDark &&
                        !isCream &&
                        'bg-white text-[#1B3A63] border border-[#E5DFD3] hover:border-[#1B3A63] hover:shadow-[0_18px_40px_rgba(27,58,99,0.1)]'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            'font-heading text-xs font-bold tracking-widest',
                            isNavy && 'text-[#F2B705]',
                            isCrimson && 'text-amber-200',
                            !isDark && 'text-[#B8252A]'
                          )}
                        >
                          {card.num} /
                        </span>

                        <motion.div
                          variants={{
                            rest: { rotate: 0, scale: 1 },
                            hover: shouldReduceMotion
                              ? {}
                              : { rotate: -8, scale: 1.1 },
                          }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className={cn(
                            'h-11 w-11 rounded-xl flex items-center justify-center',
                            isDark
                              ? 'bg-white/15 text-white'
                              : 'bg-[#FAF8F5] border border-[#E5DFD3] text-[#1B3A63]'
                          )}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </motion.div>
                      </div>

                      <h3
                        className={cn(
                          'font-heading text-xl sm:text-2xl font-bold tracking-tight mt-6 leading-snug',
                          isDark ? 'text-white' : 'text-[#1B3A63]'
                        )}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={cn(
                          'text-sm sm:text-[15px] leading-relaxed mt-3',
                          isDark ? 'text-white/85' : 'text-slate-600'
                        )}
                      >
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-current/15">
                      <a
                        href={inquireUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          'inline-flex items-center gap-2 text-sm font-semibold transition-colors',
                          isDark
                            ? 'text-white hover:text-[#F2B705]'
                            : 'text-[#1B3A63] hover:text-[#B8252A]'
                        )}
                      >
                        <span>Discuss this capability</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    {/* Smooth Left-to-Right Animated Bottom Accent Bar */}
                    <motion.span
                      aria-hidden="true"
                      variants={{
                        rest: { scaleX: 0 },
                        hover: { scaleX: 1 },
                      }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        'pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left',
                        isNavy && 'bg-[#F2B705]',
                        isCrimson && 'bg-amber-200',
                        !isDark && 'bg-[#B8252A]'
                      )}
                    />
                  </motion.article>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
