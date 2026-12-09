import { useEffect, useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { HERO_COLLAGE_COLUMNS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import TornPaperDivider from './TornPaperDivider'

gsap.registerPlugin(ScrollTrigger)

const COLUMN_DURATIONS = [32, 27, 30, 25, 33]

function HeroCollageCard({ project }) {
  return (
    <article
      style={{ backgroundColor: project.cardBg }}
      className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative group"
    >
      <img
        src={project.portraitCover}
        alt={project.title}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
      />
    </article>
  )
}

export default function Hero({ onScrollTo }) {
  const shouldReduceMotion = useReducedMotion()

  const heroSectionRef = useRef(null)
  const leftColRef = useRef(null)
  const collageRef = useRef(null)
  const trackRefs = useRef([])
  const marqueeTweensRef = useRef([])

  const startProjectUrl = buildWhatsAppUrl(
    'Hi SCALE team, I would like to start a project for my business.'
  )

  useLayoutEffect(() => {
    const section = heroSectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Infinite 5-column GSAP marquee loops (Col 1, 3, 5 Up · Col 2, 4 Down)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        marqueeTweensRef.current = trackRefs.current.map((track, colIndex) => {
          if (!track) return null

          const duration = COLUMN_DURATIONS[colIndex] || 30
          const isDown = colIndex % 2 === 1

          if (isDown) {
            return gsap.fromTo(
              track,
              { yPercent: -50 },
              {
                yPercent: 0,
                repeat: -1,
                ease: 'none',
                duration,
              }
            )
          }

          return gsap.to(track, {
            yPercent: -50,
            repeat: -1,
            ease: 'none',
            duration,
          })
        })
      })

      // Desktop resting offset (3 visible columns) + brief scroll reveal of Columns 4 & 5
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktop, noReduce } = context.conditions
          if (!isDesktop) return

          if (!noReduce) {
            if (collageRef.current) {
              gsap.set(collageRef.current, { xPercent: 45 })
            }
            return
          }

          gsap.set(collageRef.current, { xPercent: 45 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top 85px',
              end: '+=45%',
              scrub: 0.4,
              invalidateOnRefresh: true,
              refreshPriority: 10,
            },
          })

          tl.fromTo(
            leftColRef.current,
            { x: 0, opacity: 1 },
            {
              x: -40,
              opacity: 0,
              ease: 'power2.out',
            },
            0
          )

          tl.fromTo(
            collageRef.current,
            { xPercent: 45 },
            {
              xPercent: 0,
              ease: 'power2.out',
            },
            0
          )
        }
      )
    }, heroSectionRef)

    return () => {
      marqueeTweensRef.current = []
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    document.fonts?.ready.then(() => {
      if (isMounted) {
        ScrollTrigger.refresh()
      }
    })
    return () => {
      isMounted = false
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

      <div className="relative z-10 w-full min-h-[88vh] flex flex-col lg:block">
        {/* Left Editorial Column (stays fixed to left 44% at rest on desktop) */}
        <div
          ref={leftColRef}
          className="relative z-20 lg:w-[45%] lg:min-h-[88vh] flex flex-col justify-center px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8 pt-14 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32 will-change-transform"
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

        {/* 5-Column Full-Width Studio Cover Collage (shifted right at rest so Cols 1-3 show; slides to xPercent 0 on scroll) */}
        <div
          id="collage-showcase"
          ref={collageRef}
          onMouseEnter={handleCollageMouseEnter}
          onMouseLeave={handleCollageMouseLeave}
          className="relative z-10 w-full h-[520px] sm:h-[600px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full px-3 sm:px-4 lg:px-5 overflow-hidden will-change-transform"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 h-full">
            {HERO_COLLAGE_COLUMNS.map((columnProjects, colIndex) => (
              <div
                key={colIndex}
                className={cn(
                  'overflow-hidden h-full',
                  colIndex === 2 && 'hidden sm:block',
                  colIndex >= 3 && 'hidden lg:block'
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
                      aria-hidden={
                        idx >= columnProjects.length ? 'true' : undefined
                      }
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

      <TornPaperDivider triggerRef={heroSectionRef} />
    </section>
  )
}
