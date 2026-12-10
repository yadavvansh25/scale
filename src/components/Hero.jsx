import { useEffect, useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HERO_COLLAGE_COLUMNS } from '../data/projects'
import TornPaperDivider from './TornPaperDivider'

gsap.registerPlugin(ScrollTrigger)

const COLUMN_DURATIONS = [32, 27, 30, 25, 33, 28]

const HERO_HEADLINE_LINES = [
  { text: 'WEBSITES,', isCrimson: false },
  { text: 'SOFTWARE & APPS', isCrimson: false },
  { text: 'THAT BRING YOU', isCrimson: false },
  { text: 'BUSINESS.', isCrimson: true },
]

function HoverRollHeroHeadline({ shouldReduceMotion }) {
  return (
    <motion.h1
      aria-label="WEBSITES, SOFTWARE & APPS THAT BRING YOU BUSINESS."
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group/headline font-heading font-extrabold uppercase tracking-[-0.025em] text-[clamp(1.95rem,8.4vw,3.35rem)] leading-[1.01] md:text-[clamp(2.55rem,4.9vw,3.85rem)] md:leading-[0.97] lg:text-[clamp(2.55rem,4.05vw,4.65rem)] lg:leading-[0.97] text-[#162B49] cursor-default select-none"
    >
      {HERO_HEADLINE_LINES.map((line, lineIdx) => {
        const words = line.text.split(' ')
        let lineCharCursor = 0

        return (
          <span
            key={lineIdx}
            aria-hidden="true"
            className={`block whitespace-nowrap ${
              line.isCrimson ? 'text-[#B91C1C]' : 'text-[#162B49]'
            }`}
          >
            {words.map((word, wordIdx) => {
              const wordChars = word.split('')
              const wordEl = (
                <span
                  key={wordIdx}
                  className="inline-flex items-baseline whitespace-nowrap"
                >
                  {wordChars.map((char, cIdx) => {
                    const colIdx = lineCharCursor++
                    const delayMs = Math.min(colIdx * 14 + lineIdx * 14, 210)
                    const delayStyle = shouldReduceMotion
                      ? undefined
                      : { transitionDelay: `${delayMs}ms` }

                    return (
                      <span
                        key={cIdx}
                        className="inline-block relative overflow-hidden align-top py-[0.08em] -my-[0.08em]"
                      >
                        <span
                          style={delayStyle}
                          className={
                            shouldReduceMotion
                              ? 'inline-block'
                              : 'inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/headline:-translate-y-[115%]'
                          }
                        >
                          {char}
                        </span>

                        {!shouldReduceMotion && (
                          <span
                            style={delayStyle}
                            className="inline-block absolute inset-x-0 top-[0.08em] translate-y-[115%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/headline:translate-y-0"
                          >
                            {char}
                          </span>
                        )}
                      </span>
                    )
                  })}
                </span>
              )

              if (wordIdx < words.length - 1) {
                lineCharCursor += 1
                return (
                  <span key={wordIdx} className="inline-flex items-baseline">
                    {wordEl}
                    <span className="inline-block w-[0.26em]">{'\u00A0'}</span>
                  </span>
                )
              }

              return wordEl
            })}
          </span>
        )
      })}
    </motion.h1>
  )
}

function HeroCollageCard({ project, isDuplicate = false, isPriority = false }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={`Visit ${project.title} (${project.category}) website`}
      title={`${project.title} — ${project.category}`}
      className="group relative block overflow-hidden rounded-2xl aspect-[3/4] bg-[#F2EFE9] shadow-lg cursor-pointer pointer-events-auto"
    >
      <img
        src={project.portraitCover}
        alt={`${project.title} — ${project.category}`}
        loading={isPriority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={isPriority ? 'high' : undefined}
        className="w-full h-full object-cover [backface-visibility:hidden] transition-transform duration-500 group-hover:scale-105 select-none"
      />

      {/* Desktop GPU Opacity Scrim & Centered "Visit ↗" Pill + Title/Category */}
      <div
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none absolute inset-0 flex-col items-center justify-end p-3.5 bg-gradient-to-t from-[#0E1F3A]/90 via-[#1B3A63]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center"
      >
        <span className="bg-[#1B3A63] text-white border border-white/25 shadow-lg rounded-full px-3.5 py-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide mb-2.5 transform scale-90 group-hover:scale-100 transition-transform duration-300">
          <span>Visit</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#F2B705]" />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-white leading-tight line-clamp-2">
          {project.title}
        </span>
        <span className="text-[10px] font-medium text-[#F2B705] mt-0.5 truncate max-w-full">
          {project.category}
        </span>
      </div>

      {/* Subtle Mobile Tap Pill Badge */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute bottom-2 right-2 bg-[#1B3A63]/90 text-white border border-white/20 shadow-md rounded-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold"
      >
        <span>Visit</span>
        <ArrowUpRight className="w-3 h-3 text-[#F2B705]" />
      </div>
    </a>
  )
}

export default function Hero({ onScrollTo, onOpenEnquiry }) {
  const shouldReduceMotion = useReducedMotion()

  const heroSectionRef = useRef(null)
  const leftColRef = useRef(null)
  const collageRef = useRef(null)
  const trackRefs = useRef([])
  const marqueeTweensRef = useRef([])

  useLayoutEffect(() => {
    const section = heroSectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Infinite marquee loops (Desktop: all 6 cols; Mobile: only the 2 visible cols for fast frame pacing)
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktop, noReduce } = context.conditions
          if (!noReduce) return

          marqueeTweensRef.current = trackRefs.current.map((track, colIndex) => {
            if (!track) return null
            if (!isDesktop && colIndex >= 2) return null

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
        }
      )

      // Desktop resting zoomed 3-col state -> cinematic zoom-out & 6-col full-screen hold
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          noReduce: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktop, noReduce } = context.conditions
          if (!isDesktop) return

          if (collageRef.current) {
            gsap.set(collageRef.current, {
              left: '48%',
              scale: 1.28,
              rotateZ: 1.5,
              transformOrigin: 'left center',
            })
          }

          if (!noReduce) return

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top',
              end: '+=85%',
              pin: true,
              pinSpacing: true,
              scrub: 0.55,
              invalidateOnRefresh: true,
              refreshPriority: 10,
              onUpdate: (self) => {
                if (leftColRef.current) {
                  leftColRef.current.style.pointerEvents =
                    self.progress > 0.25 ? 'none' : 'auto'
                }
              },
            },
          })

          // Phase 1 (0 -> 0.45): Left Hero copy fades, drifts left & scales cleanly (GPU transform + opacity only)
          tl.fromTo(
            leftColRef.current,
            { x: 0, opacity: 1, scale: 1 },
            {
              x: -80,
              opacity: 0,
              scale: 0.94,
              duration: 0.45,
              ease: 'power2.inOut',
            },
            0
          )

          // Phase 2 (0 -> 0.75): Collage zooms out from right half to full-width 6-column wall
          tl.fromTo(
            collageRef.current,
            {
              left: '48%',
              scale: 1.28,
              rotateZ: 1.5,
              transformOrigin: 'left center',
            },
            {
              left: '0%',
              scale: 1,
              rotateZ: 0,
              duration: 0.75,
              ease: 'power3.out',
            },
            0
          )

          // Phase 3 (0.75 -> 1.0): Brief full-screen 6-column moving showcase hold before FOUR CORE
          tl.to({}, { duration: 0.25 }, 0.75)
        }
      )
    }, heroSectionRef)

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(raf)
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

  const isHoveringCollageRef = useRef(false)

  const handleCollageMouseEnter = () => {
    isHoveringCollageRef.current = true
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
    isHoveringCollageRef.current = false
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

  const handleColumnMouseEnter = (colIndex) => {
    const tween = marqueeTweensRef.current[colIndex]
    if (tween) {
      gsap.to(tween, {
        timeScale: 0.05,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  const handleColumnMouseLeave = (colIndex) => {
    const tween = marqueeTweensRef.current[colIndex]
    if (tween) {
      gsap.to(tween, {
        timeScale: isHoveringCollageRef.current ? 0.25 : 1,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  return (
    <section
      id="top"
      data-snap-section="true"
      ref={heroSectionRef}
      className="hero-bg relative w-full min-h-0 lg:h-svh overflow-hidden"
    >
      {/* Subtle translucent light overlay for crisp headline & sub-text legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-white/15 z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full min-h-0 lg:h-full flex flex-col lg:block">
        {/* Left Editorial Column */}
        <div
          ref={leftColRef}
          className="relative z-20 w-full lg:w-[47%] lg:h-full flex flex-col justify-center px-5 pt-6 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:pl-[max(2rem,min(7rem,calc((100vw-80rem)/2+2rem)))] lg:pr-4 lg:py-20 will-change-transform"
        >
          <HoverRollHeroHeadline shouldReduceMotion={shouldReduceMotion} />

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.12 }}
            className="text-[#2C251D] text-sm sm:text-base lg:text-lg font-medium max-w-md mt-4 sm:mt-5 leading-relaxed"
          >
            From high-converting websites and custom booking dashboards to
            startup MVPs—designed, engineered, and handed over with clarity.
          </motion.p>

          {/* Rectangular CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="flex flex-wrap items-center gap-3 mt-6 sm:mt-7"
          >
            <button
              type="button"
              onClick={() => onOpenEnquiry?.()}
              className="cursor-pointer group flex-1 sm:flex-initial min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#1B3A63] hover:bg-[#132B4A] text-white px-4 sm:px-6 py-3 rounded-md text-sm sm:text-base font-semibold transition-all duration-200 shadow-sm whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                onScrollTo?.('#work')
              }}
              className="flex-1 sm:flex-initial min-h-[44px] inline-flex items-center justify-center border-2 border-[#1B3A63] text-[#1B3A63] bg-transparent hover:bg-[#1B3A63]/10 px-4 sm:px-6 py-3 rounded-md text-sm sm:text-base font-semibold transition-colors duration-200 whitespace-nowrap"
            >
              See Our Work
            </a>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.3 }}
            className="text-xs sm:text-sm text-[#3A3126] mt-5 sm:mt-6 font-medium"
          >
            Trusted by private clinics, doctors, hotels, restaurants &amp; private
            schools.
          </motion.p>
        </div>

        {/* 6-Column Vertical Collage (Mobile: 2-column strip; Desktop >= lg: Zoomed 1.28x at left: 46% -> zooms out to 100vw wall) */}
        <div
          id="collage-showcase"
          ref={collageRef}
          onMouseEnter={handleCollageMouseEnter}
          onMouseLeave={handleCollageMouseLeave}
          className="pointer-events-auto relative z-10 w-full h-[340px] sm:h-[400px] px-4 pb-12 overflow-hidden lg:absolute lg:top-0 lg:bottom-0 lg:h-full lg:w-[100vw] lg:px-4 lg:pb-0 will-change-transform"
        >
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4 h-full pointer-events-auto">
            {HERO_COLLAGE_COLUMNS.map((columnProjects, colIndex) => (
              <div
                key={colIndex}
                onMouseEnter={() => handleColumnMouseEnter(colIndex)}
                onMouseLeave={() => handleColumnMouseLeave(colIndex)}
                className={`pointer-events-auto w-full lg:w-auto overflow-hidden h-full ${
                  colIndex >= 2 ? 'hidden lg:block' : ''
                }`}
              >
                <div
                  ref={(el) => {
                    trackRefs.current[colIndex] = el
                  }}
                  className="collage-track will-change-transform gap-3.5 sm:gap-4 pb-3.5 sm:pb-4"
                >
                  {[...columnProjects, ...columnProjects].map((project, idx) => (
                    <div
                      key={`${project.id}-${idx}`}
                      aria-hidden={
                        idx >= columnProjects.length ? 'true' : undefined
                      }
                    >
                      <HeroCollageCard
                        project={project}
                        isDuplicate={idx >= columnProjects.length}
                        isPriority={colIndex <= 2 && idx < 2}
                      />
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
