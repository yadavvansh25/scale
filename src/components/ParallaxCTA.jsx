import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

const LEFT_FLANK = [
  { project: PROJECTS[0], pos: 'top-6 -left-6 lg:left-6 opacity-35' }, // Aarogyadham Swasthya Kutir
  { project: PROJECTS[6], pos: 'bottom-6 left-2 lg:left-14 opacity-30' }, // AtherFlow D2C
]

const RIGHT_FLANK = [
  { project: PROJECTS[2], pos: 'top-8 -right-6 lg:right-8 opacity-35' }, // PulseRing Health
  { project: PROJECTS[9], pos: 'bottom-6 right-2 lg:right-14 opacity-30' }, // VowCraft Royal
]

export default function ParallaxCTA({ onOpenEnquiry }) {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const buttonRef = useRef(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const magX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 })
  const magY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Headline Scale-In on Scroll (Tablet/Desktop so mobile stays instant at opacity: 1)
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (headlineRef.current) {
          gsap.fromTo(
            headlineRef.current,
            { scale: 0.92, opacity: 0.4 },
            {
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'center center',
                scrub: 1,
                refreshPriority: 1,
              },
            }
          )
        }
      })

      // Dramatic Multi-Speed Opposing Card Parallax (Tablet/Desktop)
      mm.add(
        {
          isDesktopOrTablet: '(min-width: 768px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktopOrTablet, noReduce } = context.conditions
          if (!isDesktopOrTablet || !noReduce) return

          gsap.fromTo(
            '.parallax-left-card',
            { y: 100, rotate: -12 },
            {
              y: -100,
              rotate: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              },
            }
          )

          gsap.fromTo(
            '.parallax-right-card',
            { y: -80, rotate: 10 },
            {
              y: 90,
              rotate: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              },
            }
          )
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const canMagnetize = () => {
    if (shouldReduceMotion || typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine)').matches
  }

  const handleButtonMove = (e) => {
    if (!canMagnetize() || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * 0.22)
    rawY.set(offsetY * 0.25)
  }

  const handleButtonLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <section
      id="contact"
      data-snap-section="true"
      ref={sectionRef}
      className="relative py-16 sm:py-28 lg:py-32 overflow-hidden bg-[#0E1F3A] text-white"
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

      {/* Floating Parallax Cover Cards — Left & Right Flanks */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none">
        {LEFT_FLANK.map(({ project, pos }) => (
          <div
            key={project.id}
            style={{ backgroundColor: project.cardBg }}
            className={`parallax-left-card absolute w-44 lg:w-52 aspect-[3/4] rounded-2xl p-1.5 shadow-2xl border border-white/15 bg-[#F2EFE9]/10 will-change-transform ${pos}`}
          >
            <img
              src={project.portraitCover}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        ))}

        {RIGHT_FLANK.map(({ project, pos }) => (
          <div
            key={project.id}
            style={{ backgroundColor: project.cardBg }}
            className={`parallax-right-card absolute w-44 lg:w-52 aspect-[3/4] rounded-2xl p-1.5 shadow-2xl border border-white/15 bg-[#F2EFE9]/10 will-change-transform ${pos}`}
          >
            <img
              src={project.portraitCover}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        ))}
      </div>

      {/* Center Foreground Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B705]">
          READY TO SCALE?
        </p>

        <h2
          ref={headlineRef}
          className="font-['Cinzel',serif] font-bold uppercase text-[clamp(2rem,8vw,3.6rem)] leading-[1.08] tracking-[0.02em] mt-4 will-change-transform"
        >
          LET&apos;S BUILD SOMETHING{' '}
          <span className="text-[#F2B705]">THAT WORKS.</span>
        </h2>

        <p className="text-white/75 text-sm sm:text-base lg:text-lg mt-4 sm:mt-5 max-w-xl mx-auto leading-relaxed">
          Tell us about your business. We&apos;ll tell you exactly what it needs
          — no fluff, no bloated quotes.
        </p>

        <motion.button
          ref={buttonRef}
          type="button"
          onClick={() => onOpenEnquiry?.()}
          onPointerMove={handleButtonMove}
          onPointerLeave={handleButtonLeave}
          style={{
            x: shouldReduceMotion ? 0 : magX,
            y: shouldReduceMotion ? 0 : magY,
          }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="cursor-pointer min-h-[48px] w-full sm:w-auto justify-center bg-[#B8252A] hover:bg-[#991B1F] text-white px-6 sm:px-8 py-4 rounded-md font-semibold text-base mt-8 inline-flex items-center gap-2 transition-colors duration-200 shadow-lg will-change-transform"
        >
          <span>Start Your Project</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  )
}
