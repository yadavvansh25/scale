import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  Building2,
  CalendarCheck,
  Mic,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

function ProjectPreviewFrame({ variant }) {
  switch (variant) {
    case 'clinic':
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#F3F0EA] p-4 border border-black/5">
          <div className="w-full h-full flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8252A]">
                Clinic Portal
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            </div>

            <div className="rounded-t-xl bg-[#111827] p-1.5 shadow-md mt-2">
              <div className="rounded bg-white p-2.5 space-y-1.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1B3A63]">
                    <Stethoscope className="w-3 h-3 text-[#B8252A]" aria-hidden="true" />
                    Appointments
                  </span>
                  <span className="text-[9px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                    Live
                  </span>
                </div>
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
        </div>
      )

    case 'hospitality':
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#8B1A1F] p-4">
          <div className="w-full h-full flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="flex items-center justify-between text-[10px] text-[#F5D78E]">
              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-widest">
                <Building2 className="w-3 h-3" aria-hidden="true" />
                Ticketing Desk
              </span>
              <span className="bg-[#F5D78E]/15 px-2 py-0.5 rounded font-semibold">
                Supabase
              </span>
            </div>

            <div className="rounded-xl border border-[#F5D78E]/30 bg-[#1B1212] p-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/10 p-2">
                  <div className="text-[9px] text-white/70">Occupancy</div>
                  <div className="font-heading text-base font-bold text-white">94%</div>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <div className="text-[9px] text-white/70">Active Passes</div>
                  <div className="font-heading text-base font-bold text-[#F5D78E]">418</div>
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-11/12 rounded-full bg-[#F5D78E]" />
              </div>
            </div>
          </div>
        </div>
      )

    case 'agritech':
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#0F2537] p-4">
          <div className="w-full h-full flex items-center justify-between gap-3 transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="w-36 rounded-2xl border-2 border-slate-500/50 bg-[#07131D] p-2.5 shadow-xl mx-auto">
              <div className="mx-auto h-1 w-7 rounded-full bg-white/25 mb-2" />
              <div className="rounded-lg bg-[#13314A] p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#F2B705]">
                    <Mic className="w-3 h-3" aria-hidden="true" />
                    Voice Assist
                  </span>
                  <span className="text-emerald-300 font-semibold">Offline</span>
                </div>
                <p className="text-[9px] leading-snug text-white/90 font-medium">
                  “Book Tractor + Rotavator for 7 AM”
                </p>
                <div className="rounded bg-[#F2B705] text-[#111827] text-center py-1 text-[9px] font-bold">
                  2 Units Nearby
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'airquality':
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#9A3412] p-4">
          <div className="w-full h-full flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="flex items-center justify-between text-[10px] text-amber-200">
              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-widest">
                <Activity className="w-3 h-3" aria-hidden="true" />
                Live Telemetry
              </span>
              <span className="text-white/80 font-semibold">Gemini AI</span>
            </div>

            <div className="rounded-xl bg-[#0B1320] p-3 border border-white/10 space-y-2.5">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[9px] text-slate-400">Winter Smog Index</div>
                  <div className="font-heading text-xl font-extrabold text-white">
                    64 <span className="text-xs font-semibold text-emerald-400">AQI</span>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-9" aria-hidden="true">
                  {[38, 60, 48, 82, 62, 45].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-2 rounded-t bg-emerald-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'eventcraft':
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#D99B26] p-4">
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="w-44 -rotate-3 rounded-2xl border-2 border-[#1C1917]/80 bg-[#FAF8F5] p-3 shadow-xl space-y-2">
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
        </div>
      )

    case 'beauty':
    default:
      return (
        <div className="h-52 rounded-xl overflow-hidden bg-[#5C2D16] p-4">
          <div className="w-full h-full flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105">
            <div className="flex items-center justify-between text-[10px] text-[#F5D78E]">
              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Mobile Studio
              </span>
              <span className="font-semibold text-[#FAF8F5]/80">0.6s Load</span>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] text-[#5C2D16] p-3 shadow-md space-y-1.5">
              <div className="flex justify-between rounded bg-white px-2.5 py-1.5 text-[10px] font-semibold">
                <span>Bridal Studio Packages</span>
                <span className="text-[#B8252A]">Book →</span>
              </div>
              <div className="flex justify-between rounded bg-white px-2.5 py-1.5 text-[10px] font-semibold">
                <span>Skin &amp; Hair Care</span>
                <span className="text-[#B8252A]">Book →</span>
              </div>
            </div>
          </div>
        </div>
      )
  }
}

export default function PortfolioGrid() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.portfolio-card-reveal', gridRef.current)
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 82%',
                once: true,
              },
            }
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
            SELECTED WORK
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight mt-3">
            PROJECTS WE&apos;VE <span className="text-[#B8252A]">BUILT.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
            Websites, custom dashboards, mobile apps, and AI systems engineered
            for real businesses.
          </p>
        </div>

        {/* 3-Column Studio Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {PORTFOLIO_PROJECTS.map((project) => (
            <div key={project.id} className="portfolio-card-reveal h-full">
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="group h-full rounded-2xl border border-[#E5DFD3] bg-white p-5 flex flex-col justify-between shadow-xs hover:border-[#1B3A63]/40 hover:shadow-[0_18px_40px_rgba(27,58,99,0.08)] transition-all duration-200"
              >
                <div>
                  <ProjectPreviewFrame variant={project.variant} />

                  <div className="mt-5">
                    <span className="inline-block bg-[#1B3A63]/8 text-[#1B3A63] px-2.5 py-1 rounded-md text-[11px] font-semibold">
                      {project.category}
                    </span>

                    <h3 className="font-heading text-xl font-bold text-[#1B3A63] mt-3 leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5DFD3] flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5DFD3] text-[11px] font-medium text-[#1B3A63]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
