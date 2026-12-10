import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Eye,
  X,
} from 'lucide-react'
import { FILTER_GROUPS, PROJECTS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import TumbleDeckShowcase from './TumbleDeckShowcase'
import RevealText from './ui/RevealText'
import RandomLetterSwap from './ui/RandomLetterSwap'

gsap.registerPlugin(ScrollTrigger)

function inferEnquiryDefaults(project) {
  if (!project) return {}
  if (project.id === 'wedding' || project.category.toLowerCase().includes('wedding')) {
    return {
      service: 'Wedding Website & Digital Invite',
      industry: 'Startup / Other',
      notes: `Interested in a bespoke wedding website & digital invite inspired by ${project.title}.`,
    }
  }
  if (project.filterGroup === 'Hospitality & Food') {
    return {
      service: 'Website & Website Redesign',
      industry: 'Hotel / Restaurant',
      notes: `Interested in a website / booking flow similar to ${project.title} (${project.category}).`,
    }
  }
  if (project.filterGroup === 'Health & Fitness') {
    return {
      service: 'Custom Booking & Management Dashboard',
      industry: 'Private Clinic / Doctor',
      notes: `Interested in a digital product similar to ${project.title} (${project.category}).`,
    }
  }
  if (project.filterGroup === 'Education & Events') {
    return {
      service: 'Website & Website Redesign',
      industry: 'Private School',
      notes: `Interested in a campus/institutional site similar to ${project.title}.`,
    }
  }
  return {
    service: 'Custom Booking & Management Dashboard',
    industry: 'Startup / Other',
    notes: `Interested in building something similar to ${project.title} (${project.category}).`,
  }
}

function ProjectPreviewModal({ project, onClose, onOpenEnquiry }) {
  const shouldReduceMotion = useReducedMotion()
  const closeBtnRef = useRef(null)

  useEffect(() => {
    closeBtnRef.current?.focus()
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const whatsAppHref = buildWhatsAppUrl(
    `Hi SCALE team, I loved the "${project.title}" (${project.category}) showcase and want to build something similar for my business.`
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      data-lenis-prevent
      className="fixed inset-0 z-[70] bg-[#0E1F3A]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.95, y: 18 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: 12 }
        }
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[94vw] max-w-3xl max-h-[88svh] overflow-y-auto rounded-2xl bg-white border border-[#E5DFD3] shadow-2xl my-auto"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="cursor-pointer absolute top-3 right-3 sm:top-4 sm:right-4 z-20 h-11 w-11 rounded-lg bg-white/95 border border-[#E5DFD3] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white flex items-center justify-center transition-colors shadow-sm"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Top: Full High-Res 16:9 Landscape Studio Cover */}
        <div
          style={{ backgroundColor: project.cardBg }}
          className="p-3.5 sm:p-6 border-b border-[#E5DFD3]"
        >
          <div className="w-full aspect-video rounded-xl overflow-hidden shadow-xl bg-[#F2EFE9]">
            <img
              src={project.landscapeCover}
              alt={project.title}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* Bottom: Project Details, Motion Style, Metrics, Stack & CTA */}
        <div className="p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6">
          <div className="space-y-5">
            <div>
              <span className="inline-block bg-[#1B3A63]/8 text-[#1B3A63] px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider">
                {project.category} / {project.filterGroup}
              </span>
              <h3
                id="modal-project-title"
                className="font-heading font-bold uppercase text-2xl sm:text-3xl text-[#1B3A63] mt-3 tracking-[-0.02em] leading-tight"
              >
                {project.title}
              </h3>
            </div>

            {/* Motion Style Highlight */}
            <div className="rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 flex items-start gap-3">
              <Code2
                className="w-5 h-5 text-[#B8252A] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#B8252A]">
                  3D &amp; Scroll Motion Architecture
                </div>
                <div className="text-sm font-semibold text-[#1B3A63] mt-0.5">
                  {project.motionStyle}
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.description}
            </p>

            {/* Key Metrics & Tech Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-3.5"
                  >
                    <div className="font-heading font-bold tabular-nums text-xl text-[#1B3A63]">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5DFD3] text-xs font-semibold text-[#1B3A63]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-4 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-auto relative z-50 cursor-pointer group min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1B3A63] hover:bg-[#B8252A] text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors shadow-sm"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              {onOpenEnquiry ? (
                <button
                  type="button"
                  onClick={() => {
                    const defaults = inferEnquiryDefaults(project)
                    onClose()
                    onOpenEnquiry(defaults)
                  }}
                  className="cursor-pointer group min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#1B3A63] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#1B3A63] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#E5DFD3] text-sm font-semibold text-[#475569] hover:text-[#1B3A63] hover:bg-[#FAF8F5] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PortfolioGrid({
  onScrollTo,
  activeFilter: controlledFilter,
  onFilterChange,
  onOpenEnquiry,
}) {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const eyebrowRef = useRef(null)
  const projectsTitleRef = useRef(null)
  const builtSubtitleRef = useRef(null)
  const filtersWrapRef = useRef(null)
  const hintLineRef = useRef(null)
  const deckRef = useRef(null)
  const inspectTriggerRef = useRef(null)

  const [internalFilter, setInternalFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)

  const activeFilter = controlledFilter ?? internalFilter

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.filterGroup === activeFilter)
  }, [activeFilter])

  const deckCards = useMemo(
    () =>
      filteredProjects.map((project) => ({
        src: project.landscapeCover,
        alt: `${project.title} — ${project.category}`,
      })),
    [filteredProjects]
  )

  const activeProject =
    filteredProjects[activeIndex] || filteredProjects[0] || PROJECTS[0]

  useEffect(() => {
    const section = sectionRef.current
    const headingEl = headingRef.current
    if (!section || !headingEl) return undefined

    let isMounted = true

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

          const filterButtons = filtersWrapRef.current
            ? gsap.utils.toArray('.portfolio-filter-btn', filtersWrapRef.current)
            : []

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: headingEl,
              start: 'top 62%',
              end: 'top 22%',
              scrub: 1.1,
              invalidateOnRefresh: true,
              refreshPriority: 3,
            },
          })

          if (eyebrowRef.current) {
            tl.fromTo(
              eyebrowRef.current,
              { y: 45, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
              0.04
            )
          }

          // Emerge cleanly upward from behind the z-20 cover card right at mid-viewport
          if (projectsTitleRef.current) {
            tl.fromTo(
              projectsTitleRef.current,
              { y: 90, opacity: 0, scale: 0.92 },
              { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' },
              0
            )
          }

          if (builtSubtitleRef.current) {
            tl.fromTo(
              builtSubtitleRef.current,
              { y: 70, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
              0.14
            )
          }

          if (filterButtons.length > 0) {
            tl.fromTo(
              filterButtons,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.06,
                duration: 0.35,
                ease: 'power2.out',
              },
              0.38
            )
          }

          if (hintLineRef.current) {
            tl.fromTo(
              hintLineRef.current,
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' },
              0.64
            )
          }
        }
      )
    }, sectionRef)

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    document.fonts?.ready.then(() => {
      if (isMounted) ScrollTrigger.refresh()
    })

    return () => {
      isMounted = false
      cancelAnimationFrame(raf)
      ctx.revert()
    }
  }, [])

  const handleSelectFilter = (group) => {
    if (onFilterChange) {
      onFilterChange(group)
    } else {
      setInternalFilter(group)
    }
    setActiveIndex(0)
    requestAnimationFrame(() => {
      setTimeout(() => ScrollTrigger.refresh(), 120)
    })
  }

  const handlePrev = () => {
    deckRef.current?.prev()
  }

  const handleNext = () => {
    deckRef.current?.next()
  }

  const handleInspectActive = useCallback(() => {
    if (activeProject) {
      setSelectedProject(activeProject)
    }
  }, [activeProject])

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      inspectTriggerRef.current?.focus?.()
    })
  }, [])

  const formattedCount = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    filteredProjects.length
  ).padStart(2, '0')}`
  const isNearEnd = activeIndex >= Math.max(0, filteredProjects.length - 1)

  const bottomSlot = (
    <div
      aria-live="polite"
      data-no-drag="true"
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      className="pointer-events-auto relative z-50 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      <div className="min-w-0 space-y-1.5">
        <RevealText
          key={activeProject.id}
          text={activeProject.title.toUpperCase()}
          fontSize="text-xl sm:text-2xl lg:text-[30px] leading-[1.08]"
          textColor="text-[#3E2212]"
          overlayColor="text-[#D99B38]"
          letterDelay={0.045}
          overlayDelay={0.035}
          overlayDuration={0.35}
          springDuration={450}
          letterImages={[
            activeProject.landscapeCover,
            activeProject.portraitCover,
            '/covers-landscape/hotel1.png',
            '/covers-landscape/restaurant1.png',
            '/covers-landscape/ecommerce1.png',
          ]}
        />

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold uppercase tracking-[0.14em] text-[#B85D19]">
            {activeProject.category.toUpperCase()}
          </span>
          <span className="text-[#D99B38]" aria-hidden="true">
            ·
          </span>
          <span className="text-[#4A2C1D]/75 font-medium truncate">
            {activeProject.tagline}
          </span>
        </div>
      </div>

      {/* Controls Cleanly Aligned on Right */}
      <div className="flex flex-wrap items-center gap-2 shrink-0 pointer-events-auto relative z-50 w-full lg:w-auto">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            handlePrev()
          }}
          aria-label="Previous project card"
          className="cursor-pointer inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-full border border-[#D99B38]/45 bg-[#FCF9F4] hover:border-[#3E2212] text-[#3E2212] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            handleNext()
          }}
          aria-label="Next project card"
          className="cursor-pointer inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-full border border-[#D99B38]/45 bg-[#FCF9F4] hover:border-[#3E2212] text-[#3E2212] transition-colors"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          ref={inspectTriggerRef}
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            handleInspectActive()
          }}
          className="cursor-pointer min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#D99B38]/45 bg-[#FCF9F4] hover:border-[#3E2212] text-[#3E2212] text-xs font-semibold transition-colors"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Inspect Project</span>
        </button>

        {activeProject.liveUrl && (
          <a
            href={activeProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto relative z-50 cursor-pointer flex-1 sm:flex-initial min-h-[44px] bg-[#1B3A63] text-white hover:bg-[#B8252A] transition rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap"
          >
            <span>Visit Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            onScrollTo?.('#founder')
          }}
          title="Scroll to next section"
          aria-label="Continue to next section"
          className={cn(
            'cursor-pointer inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-full text-xs font-semibold transition-colors',
            isNearEnd
              ? 'bg-[#F2B705]/30 text-[#3E2212] border border-[#F2B705]/60'
              : 'text-[#4A2C1D]/75 hover:text-[#3E2212] hover:bg-[#F4E9D6]/70'
          )}
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )

  return (
    <section
      id="portfolio"
      data-snap-section="true"
      ref={sectionRef}
      className="bg-[#FAF8F5] border-b border-[#E5DFD3]"
    >
      {/* Centered Luxury Editorial Header & Category Filter Pills Above Cover Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 sm:pt-16 pb-2 mb-1 sm:mb-2">
        {/* Stacked Title Group */}
        <div
          ref={headingRef}
          className="flex flex-col items-center text-center"
        >
          <p
            ref={eyebrowRef}
            className="text-[11px] font-semibold tracking-[0.24em] text-[#4A2C1D] uppercase will-change-transform"
          >
            SELECTED WORK
          </p>

          <h2 className="mt-2.5 flex flex-col items-center pointer-events-auto relative z-30">
            <span
              ref={projectsTitleRef}
              className="block will-change-transform pointer-events-auto relative z-30"
            >
              <RandomLetterSwap
                label="PROJECTS"
                reverse={false}
                staggerDuration={0.03}
                className="font-['Cinzel',serif] font-bold uppercase text-[clamp(2.45rem,12.5vw,4.5rem)] lg:text-[clamp(3.6rem,9.5vw,8.2rem)] leading-[0.92] tracking-[0.04em] text-[#3E2212]"
              />
            </span>
            <span
              ref={builtSubtitleRef}
              className="mt-1 block will-change-transform pointer-events-auto relative z-30"
            >
              <RandomLetterSwap
                label="WE'VE BUILT."
                reverse={true}
                staggerDuration={0.03}
                className="font-['Cinzel',serif] font-bold uppercase text-[clamp(1.2rem,5.6vw,2.2rem)] lg:text-[clamp(1.7rem,4.4vw,3.9rem)] leading-[1.05] tracking-[0.06em] text-[#D99B38]"
              />
            </span>
          </h2>
        </div>

        {/* Filter Pills & Compact Index Hint strictly on z-30 above z-20 cover stage */}
        <div className="relative z-30 pointer-events-auto flex flex-col items-center text-center">
          <div
            ref={filtersWrapRef}
            role="group"
            aria-label="Filter projects by industry"
            className="flex flex-wrap items-center justify-center w-full px-1 sm:px-0 gap-2 sm:gap-2.5 mt-5"
          >
            {FILTER_GROUPS.map((group) => {
              const isActive = activeFilter === group
              const count =
                group === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.filterGroup === group).length
              const label = `${group} (${count})`

              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectFilter(group)}
                  className={cn(
                    'portfolio-filter-btn shrink-0 min-h-[40px] cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 will-change-transform',
                    isActive
                      ? 'bg-[#3E2212] text-[#FAF6F0] border border-[#3E2212] shadow-[0_6px_18px_-6px_rgba(62,34,18,0.45)]'
                      : 'bg-[#FCF9F4] text-[#4A2C1D] border border-[#D99B38]/45 hover:bg-[#F4E9D6] hover:border-[#3E2212] hover:text-[#3E2212]'
                  )}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <p
            ref={hintLineRef}
            className="mt-3 text-xs sm:text-sm font-medium text-[#4A2C1D]/75 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
          >
            <span className="tabular-nums font-bold text-[#B85D19]">
              {formattedCount}
            </span>
            <span className="text-[#4A2C1D]/35" aria-hidden="true">/</span>
            <span className="font-semibold text-[#C67D24]">
              {activeProject.category}
            </span>
            <span className="text-[#4A2C1D]/35" aria-hidden="true">/</span>
            <span className="sm:hidden">Swipe or tap arrows to explore</span>
            <span className="hidden sm:inline">
              Drag, scroll, click or use arrow keys
            </span>
          </p>
        </div>
      </div>

      {/* Full-Screen Scroll-Driven 3D Tumble Deck */}
      <TumbleDeckShowcase
        key={activeFilter}
        ref={deckRef}
        cards={deckCards}
        depth={5}
        aspect={16 / 9}
        onActiveChange={setActiveIndex}
        onInspectActive={handleInspectActive}
        bottomSlot={bottomSlot}
      />

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectPreviewModal
            project={selectedProject}
            onClose={handleCloseModal}
            onOpenEnquiry={onOpenEnquiry}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
