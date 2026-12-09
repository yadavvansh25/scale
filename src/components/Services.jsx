import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Cpu,
  LayoutDashboard,
  Mic,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { SERVICES_CARDS } from '../data/siteData'
import { buildWhatsAppUrl, cn } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

function ServicePreviewBanner({ theme }) {
  if (theme === 'navy') {
    return (
      <div className="h-40 rounded-xl bg-white/10 border border-white/15 p-3.5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
            <LayoutDashboard className="w-3 h-3 text-[#F2B705]" aria-hidden="true" />
            Custom Web App
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 items-end">
          <div className="col-span-2 rounded-lg bg-white p-2.5 text-[#1B3A63]">
            <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
              <span>Monthly Bookings</span>
              <span className="text-emerald-700">+42%</span>
            </div>
            <div className="flex items-end gap-1.5 h-10" aria-hidden="true">
              <span className="flex-1 h-4 rounded-t bg-[#1B3A63]/20" />
              <span className="flex-1 h-6 rounded-t bg-[#1B3A63]/35" />
              <span className="flex-1 h-5 rounded-t bg-[#1B3A63]/25" />
              <span className="flex-1 h-8 rounded-t bg-[#1B3A63]/65" />
              <span className="flex-1 h-10 rounded-t bg-[#1B3A63]" />
            </div>
          </div>
          <div className="rounded-lg bg-[#F2B705] p-2.5 text-[#111827]">
            <div className="text-[9px] font-bold uppercase tracking-wider">LCP</div>
            <div className="font-heading text-lg font-extrabold leading-tight mt-0.5">
              0.6s
            </div>
            <div className="text-[9px] font-semibold">99 Score</div>
          </div>
        </div>
      </div>
    )
  }

  if (theme === 'crimson') {
    return (
      <div className="h-40 rounded-xl bg-black/15 border border-white/15 p-3.5 flex items-center justify-between gap-3.5 overflow-hidden">
        <div className="w-28 h-full rounded-xl border-2 border-white/30 bg-[#0F2537] p-2.5 flex flex-col justify-between shadow-lg shrink-0">
          <div className="mx-auto h-1 w-7 rounded-full bg-white/30" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-[9px] font-semibold text-[#F2B705]">
              <Mic className="w-3 h-3" aria-hidden="true" />
              Voice Ready
            </div>
            <div className="rounded bg-white/10 p-1.5 text-[9px] text-white/90 leading-tight">
              Offline Sync Active
            </div>
          </div>
          <div className="h-4 rounded bg-[#F2B705] text-[#111827] text-[9px] font-bold flex items-center justify-center">
            Android 15
          </div>
        </div>

        <div className="flex-1 space-y-2">
          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-white">
            <Smartphone className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
            Play Store Ready
          </div>
          <div className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-2 text-[10px] text-white/90">
            Jetpack Compose &amp; React Native
          </div>
          <div className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-[10px] text-white/85 flex items-center justify-between">
            <span>Crash-free</span>
            <span className="font-bold text-[#F2B705]">99.9%</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-40 rounded-xl bg-white border border-[#E2D9C8] p-3.5 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E2D9C8] px-2.5 py-0.5 text-[10px] font-bold text-[#1B3A63]">
          <Cpu className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
          AI &amp; Cloud Pipeline
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
          <Sparkles className="w-3 h-3" aria-hidden="true" />
          Automated
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 items-center">
        <div className="rounded-lg border border-[#E2D9C8] bg-[#FAF8F5] p-2.5 text-center">
          <div className="text-[9px] text-slate-500 font-medium">Trigger</div>
          <div className="text-[11px] font-bold text-[#1B3A63] mt-0.5">Webhook</div>
        </div>
        <div className="rounded-lg bg-[#1B3A63] p-2.5 text-center text-white">
          <div className="text-[9px] text-white/75 font-medium">FastAPI</div>
          <div className="text-[11px] font-bold mt-0.5">AI Agent</div>
        </div>
        <div className="rounded-lg border border-[#E2D9C8] bg-[#FAF8F5] p-2.5 text-center">
          <div className="text-[9px] text-slate-500 font-medium">Storage</div>
          <div className="text-[11px] font-bold text-[#1B3A63] mt-0.5">Supabase</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-600 pt-1 border-t border-slate-100">
        <span>99.98% Managed Uptime</span>
        <span className="font-semibold text-[#B8252A]">AWS · Cloud AMC</span>
      </div>
    </div>
  )
}

export default function Services() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.service-card-reveal',
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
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
      id="services"
      ref={sectionRef}
      className="bg-[#FAF8F5] py-20 sm:py-24 border-b border-[#1B3A63]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8252A] mb-3">
            Our Services
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight">
            BUILD THE PRODUCT. SCALE THE BUSINESS.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
            Three core capabilities, one engineering team. Take the one you need,
            or have us run all three.
          </p>
        </div>

        {/* 3 Bold Color-Blocked Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
          {SERVICES_CARDS.map((card) => {
            const isNavy = card.theme === 'navy'
            const isCrimson = card.theme === 'crimson'
            const isDarkCard = isNavy || isCrimson

            const whatsAppHref = buildWhatsAppUrl(
              `Hi SCALE team, I want to learn more about ${card.title}.`
            )

            return (
              <div key={card.id} className="service-card-reveal h-full">
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={cn(
                    'h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-300',
                    isNavy &&
                      'bg-[#1B3A63] text-white shadow-[0_16px_40px_rgba(27,58,99,0.16)]',
                    isCrimson &&
                      'bg-[#B8252A] text-white shadow-[0_16px_40px_rgba(184,37,42,0.16)]',
                    !isDarkCard &&
                      'bg-[#F3EFE6] text-[#1B3A63] border border-[#E2D9C8] shadow-[0_12px_32px_rgba(27,58,99,0.06)]'
                  )}
                >
                  <div>
                    <ServicePreviewBanner theme={card.theme} />

                    <h3
                      className={cn(
                        'font-heading text-2xl font-bold tracking-tight mt-6',
                        isDarkCard ? 'text-white' : 'text-[#1B3A63]'
                      )}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={cn(
                        'text-sm sm:text-[15px] leading-relaxed mt-2.5',
                        isDarkCard ? 'text-white/85' : 'text-slate-600'
                      )}
                    >
                      {card.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {card.items.map((item) => (
                        <li
                          key={item.num}
                          className={cn(
                            'flex items-center gap-3 pt-2.5 border-t text-sm font-medium',
                            isDarkCard
                              ? 'border-white/15 text-white/95'
                              : 'border-[#1B3A63]/15 text-[#1B3A63]'
                          )}
                        >
                          <span
                            className={cn(
                              'font-heading text-xs font-bold',
                              isNavy && 'text-[#F2B705]',
                              isCrimson && 'text-amber-200',
                              !isDarkCard && 'text-[#B8252A]'
                            )}
                          >
                            {item.num}
                          </span>
                          <span>{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={cn(
                      'mt-8 pt-5 border-t',
                      isDarkCard ? 'border-white/15' : 'border-[#1B3A63]/15'
                    )}
                  >
                    <motion.a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover="hover"
                      className={cn(
                        'inline-flex items-center gap-2 text-sm font-semibold',
                        isDarkCard
                          ? 'text-white hover:text-[#F2B705]'
                          : 'text-[#1B3A63] hover:text-[#B8252A]'
                      )}
                    >
                      <span>Learn more</span>
                      <motion.span
                        variants={{
                          hover: shouldReduceMotion ? {} : { x: 5 },
                        }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="inline-flex"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.span>
                    </motion.a>
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
