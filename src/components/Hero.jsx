import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { HERO_COLLAGE_COLUMNS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import ProjectMockup from './ProjectMockup'
import TornPaperDivider from './TornPaperDivider'

gsap.registerPlugin(ScrollTrigger)

function HeroCollageCard({ project }) {
  return (
    <article
      style={{ backgroundColor: project.cardBg }}
      className={cn(
        'rounded-2xl overflow-hidden shadow-lg p-4 sm:p-5 min-h-[290px] sm:min-h-[320px] flex flex-col justify-between border',
        project.isLight
          ? 'border-[#1B3A63]/15 text-[#1B3A63]'
          : 'border-white/10 text-white'
      )}
    >
      <div>
        <span
          className={cn(
            'inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider',
            project.isLight
              ? 'bg-[#5C2D16]/10 text-[#5C2D16]'
              : 'bg-white/10 text-white/90'
          )}
        >
          {project.category}
        </span>

        <h3
          className={cn(
            'font-heading text-lg sm:text-xl font-extrabold leading-tight mt-2',
            project.isLight ? 'text-[#5C2D16]' : 'text-white'
          )}
        >
          {project.title}
        </h3>
      </div>

      <div className="mt-4">
        <ProjectMockup project={project} size="card" />
      </div>
    </article>
  )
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

      // Infinite 3-column GSAP marquee loops (Col 1 & 3 up, Col 2 down)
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
                duration: 28,
              }
            )
          }

          return gsap.to(track, {
            yPercent: -50,
            repeat: -1,
            ease: 'none',
            duration: colIndex === 0 ? 32 : 29,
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
            {/* 3-Column Vertical Infinite GSAP Marquee (4, 3, 3 cards duplicated x2) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 h-full">
              {HERO_COLLAGE_COLUMNS.map((columnProjects, colIndex) => (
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
                    {[...columnProjects, ...columnProjects].map((project, idx) => (
                      <div
                        key={`${project.id}-${idx}`}
                        aria-hidden={idx >= columnProjects.length ? 'true' : undefined}
                      >
                        <HeroCollageCard project={project} />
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
