import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const LEFT_CARDS = [
  {
    title: 'Dr. Ankita Clinic',
    tag: 'Healthcare Portal',
    bg: 'bg-[#F3F0EA] text-[#1B3A63]',
    pos: 'top-8 -left-6 lg:left-6 -rotate-6 opacity-35',
  },
  {
    title: 'KissanOps YUKTI',
    tag: 'AgriTech Mobile',
    bg: 'bg-[#0F2537] text-white border border-white/15',
    pos: 'bottom-10 left-2 lg:left-14 rotate-6 opacity-30',
  },
]

const RIGHT_CARDS = [
  {
    title: 'Panchwati Hotel',
    tag: 'Supabase Ticketing',
    bg: 'bg-[#8B1A1F] text-[#FAF8F5]',
    pos: 'top-10 -right-6 lg:right-8 rotate-6 opacity-35',
  },
  {
    title: 'VayuMitra AI',
    tag: 'Live AQI Telemetry',
    bg: 'bg-[#9A3412] text-white',
    pos: 'bottom-8 right-2 lg:right-14 -rotate-6 opacity-30',
  },
]

export default function ParallaxCTA({ onOpenWhatsApp }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          isDesktopOrTablet: '(min-width: 768px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktopOrTablet, noReduce } = context.conditions
          if (!isDesktopOrTablet || !noReduce) return

          gsap.to('.parallax-left-card', {
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })

          gsap.to('.parallax-right-card', {
            y: 60,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 sm:py-32 overflow-hidden bg-[#0E1F3A] text-white"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 50%, rgba(184, 37, 42, 0.16) 0%, rgba(27, 58, 99, 0.25) 45%, rgba(14, 31, 58, 0) 100%)',
        }}
      />

      {/* Floating Parallax Project Cards — Left Flank */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none">
        {LEFT_CARDS.map((card) => (
          <div
            key={card.title}
            className={`parallax-left-card absolute w-52 lg:w-60 rounded-2xl p-4 shadow-2xl will-change-transform ${card.bg} ${card.pos}`}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">
              {card.tag}
            </span>
            <div className="font-heading text-base font-bold mt-1">
              {card.title}
            </div>
            <div className="mt-3 space-y-1.5 opacity-80">
              <div className="h-2 w-4/5 rounded bg-current/25" />
              <div className="h-2 w-3/5 rounded bg-current/20" />
            </div>
          </div>
        ))}

        {/* Floating Parallax Project Cards — Right Flank */}
        {RIGHT_CARDS.map((card) => (
          <div
            key={card.title}
            className={`parallax-right-card absolute w-52 lg:w-60 rounded-2xl p-4 shadow-2xl will-change-transform ${card.bg} ${card.pos}`}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">
              {card.tag}
            </span>
            <div className="font-heading text-base font-bold mt-1">
              {card.title}
            </div>
            <div className="mt-3 space-y-1.5 opacity-80">
              <div className="h-2 w-4/5 rounded bg-current/25" />
              <div className="h-2 w-3/5 rounded bg-current/20" />
            </div>
          </div>
        ))}
      </div>

      {/* Center Foreground Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B705]">
          READY TO SCALE?
        </p>

        <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight mt-4">
          LET&apos;S BUILD SOMETHING{' '}
          <span className="text-[#F2B705]">THAT WORKS.</span>
        </h2>

        <p className="text-white/75 text-base sm:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
          Tell us about your business. We&apos;ll tell you exactly what it needs
          — no fluff, no bloated quotes.
        </p>

        <button
          type="button"
          onClick={() => onOpenWhatsApp?.()}
          className="cursor-pointer bg-[#B8252A] hover:bg-[#991B1F] text-white px-8 py-4 rounded-md font-semibold text-base mt-8 inline-flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5 shadow-lg"
        >
          <span>Start Your Project</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
