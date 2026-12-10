import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Sparkles,
  X,
} from 'lucide-react'
import { FILTER_GROUPS, PROJECTS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import TumbleDeckShowcase from './TumbleDeckShowcase'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_LINE_1_WORDS = ['PROJECTS']
const HEADLINE_LINE_2_WORDS = ["WE'VE", 'BUILT.']

function ProjectPreviewModal({ project, onClose }) {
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
        className="relative w-full max-w-3xl rounded-2xl bg-white border border-[#E5DFD3] shadow-2xl overflow-hidden my-auto"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="cursor-pointer absolute top-4 right-4 z-20 h-9 w-9 rounded-lg bg-white/95 border border-[#E5DFD3] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white flex items-center justify-center transition-colors shadow-sm"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Top: Full High-Res 16:9 Landscape Studio Cover */}
        <div
          style={{ backgroundColor: project.cardBg }}
          className="p-4 sm:p-6 border-b border-[#E5DFD3]"
        >
          <div className="w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src={project.landscapeCover}
              alt={project.title}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* Bottom: Project Details, Motion Style, Metrics, Stack & CTA */}
        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div>
              <span className="inline-block bg-[#1B3A63]/8 text-[#1B3A63] px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider">
                {project.category} · {project.filterGroup}
              </span>
              <h3
                id="modal-project-title"
                className="font-['Archivo_Black'] uppercase text-2xl sm:text-3xl text-[#1B3A63] mt-3 tracking-tight leading-tight"
              >
                {project.title}
              </h3>
            </div>

            {/* Motion Style Highlight */}
            <div className="rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 flex items-start gap-3">
              <Sparkles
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
                    <div className="font-['Archivo_Black'] text-xl text-[#1B3A63]">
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
          <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-auto relative z-50 cursor-pointer group inline-flex items-center gap-2 bg-[#1B3A63] hover:bg-[#B8252A] text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors shadow-sm"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-[#1B3A63] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer px-4 py-2.5 rounded-full border border-[#E5DFD3] text-sm font-semibold text-[#475569] hover:text-[#1B3A63] hover:bg-[#FAF8F5] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PortfolioGrid({ onScrollTo }) {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const headlineFloatRef = useRef(null)
  const deckRef = useRef(null)
  const inspectTriggerRef = useRef(null)

  const [activeFilter, setActiveFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)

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
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const eyebrow = headingEl.querySelector('.portfolio-eyebrow')
        const chars = gsap.utils.toArray('.portfolio-char', headingEl)

        if (eyebrow) {
          gsap.fromTo(
            eyebrow,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingEl,
                start: 'top 92%',
                end: 'top 52%',
                scrub: 1.2,
                invalidateOnRefresh: true,
                refreshPriority: 3,
              },
            }
          )
        }

        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.035,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingEl,
                start: 'top 92%',
                end: 'top 30%',
                scrub: 1.2,
                invalidateOnRefresh: true,
                refreshPriority: 3,
              },
            }
          )
        }

        if (headlineFloatRef.current) {
          gsap.fromTo(
            headlineFloatRef.current,
            { y: 28 },
            {
              y: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: headingEl,
                start: 'top 92%',
                end: 'top 20%',
                scrub: 1.2,
                invalidateOnRefresh: true,
                refreshPriority: 3,
              },
            }
          )
        }
      })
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
    setActiveFilter(group)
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

  const topSlot = (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8252A]">
          SELECTED WORK
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#E5DFD3] px-3 py-1 text-xs font-semibold text-[#1B3A63] shadow-2xs">
          <span className="font-mono font-bold text-[#B8252A]">
            {formattedCount}
          </span>
          <span className="text-[#E5DFD3]" aria-hidden="true">
            |
          </span>
          <span>{activeProject.category}</span>
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#E5DFD3] px-3 py-1 text-[11px] font-semibold text-[#1B3A63] shadow-2xs"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B8252A]" />
        Drag, scroll, click or ← →
      </div>
    </div>
  )

  const bottomSlot = (
    <div
      aria-live="polite"
      data-no-drag="true"
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      className="pointer-events-auto relative z-50 rounded-2xl border border-[#E5DFD3] bg-white/95 backdrop-blur-sm p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-['Archivo_Black'] uppercase text-lg sm:text-xl text-[#1B3A63] tracking-tight truncate">
            {activeProject.title}
          </h3>
          <span className="inline-flex items-center rounded-full bg-[#FAF8F5] border border-[#E5DFD3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B8252A]">
            {activeProject.category}
          </span>
        </div>

        <p className="text-xs text-slate-600 flex items-center gap-1.5 truncate">
          <Sparkles
            className="w-3.5 h-3.5 text-[#B8252A] shrink-0"
            aria-hidden="true"
          />
          <span className="truncate">{activeProject.tagline}</span>
        </p>
      </div>

      {/* Controls Aligned Tightly Inside Card Width */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous project card"
          className="cursor-pointer inline-flex items-center justify-center p-2 rounded-full border border-[#E5DFD3] bg-[#FAF8F5] hover:border-[#1B3A63] text-[#1B3A63] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next project card"
          className="cursor-pointer inline-flex items-center justify-center p-2 rounded-full border border-[#E5DFD3] bg-[#FAF8F5] hover:border-[#1B3A63] text-[#1B3A63] transition-colors"
        >
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          ref={inspectTriggerRef}
          type="button"
          onClick={handleInspectActive}
          className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#1B3A63]/25 bg-[#FAF8F5] hover:border-[#1B3A63] text-[#1B3A63] text-xs font-semibold transition-colors"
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
            className="pointer-events-auto relative z-50 cursor-pointer bg-[#1B3A63] text-white hover:bg-[#B8252A] transition rounded-full px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs"
          >
            <span>Visit Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onScrollTo?.('#founder')}
          title="Scroll to next section"
          aria-label="Continue to next section"
          className={cn(
            'cursor-pointer inline-flex items-center justify-center p-2 rounded-full text-xs font-semibold transition-colors',
            isNearEnd
              ? 'bg-[#F2B705]/30 text-[#1B3A63] border border-[#F2B705]/60'
              : 'text-[#475569] hover:text-[#1B3A63] hover:bg-[#FAF8F5]'
          )}
        >
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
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
      {/* Luxury Editorial Header & Category Filter Pills Above Full-Screen Deck */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-4">
        <div
          ref={headingRef}
          className="w-full max-w-[960px] mx-auto pt-8 sm:pt-12 flex flex-col gap-5"
        >
          <div>
            <div className="overflow-hidden">
              <p className="portfolio-eyebrow inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.24em] text-[#3B2314]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#F2B705] ring-2 ring-[#3B2314]/20"
                />
                <span>SELECTED WORK</span>
              </p>
            </div>

            <h2
              ref={headlineFloatRef}
              aria-label="PROJECTS WE'VE BUILT."
              className="font-['Cinzel','Cormorant_Garamond',serif] font-bold uppercase tracking-[0.04em] leading-[0.95] text-[clamp(2.8rem,7.2vw,6.8rem)] mt-3 will-change-transform"
            >
              <span className="block text-[#3B2314]">
                {HEADLINE_LINE_1_WORDS.map((word) => (
                  <span key={word} className="inline-block whitespace-nowrap">
                    {word.split('').map((char, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="inline-block overflow-hidden align-bottom py-[0.04em] -my-[0.04em]"
                      >
                        <span className="portfolio-char inline-block will-change-transform">
                          {char}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
              <span className="block text-[#D99B04] [text-shadow:0_2px_12px_rgba(59,35,20,0.12)]">
                {HEADLINE_LINE_2_WORDS.map((word, wordIdx) => (
                  <span
                    key={word}
                    className={cn(
                      'inline-block whitespace-nowrap',
                      wordIdx === 0 && 'mr-[0.26em]'
                    )}
                  >
                    {word.split('').map((char, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="inline-block overflow-hidden align-bottom py-[0.04em] -my-[0.04em]"
                      >
                        <span className="portfolio-char inline-block will-change-transform">
                          {char}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by industry"
            className="flex flex-wrap gap-2"
          >
          {FILTER_GROUPS.map((group) => {
            const isActive = activeFilter === group
            const label =
              group === 'All' ? `All (${PROJECTS.length})` : group

            return (
              <button
                key={group}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(group)}
                className={cn(
                  'cursor-pointer px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-all duration-200',
                  isActive
                    ? 'bg-[#1B3A63] text-white border-[#1B3A63] shadow-sm'
                    : 'bg-white text-[#1B3A63] border-[#E5DFD3] hover:border-[#1B3A63]/50 hover:bg-[#FAF8F5]'
                )}
              >
                {label}
              </button>
            )
          })}
          </div>
        </div>
      </div>

      {/* Full-Screen 100svh Scroll-Driven 3D Tumble Deck */}
      <TumbleDeckShowcase
        key={activeFilter}
        ref={deckRef}
        cards={deckCards}
        depth={5}
        aspect={16 / 9}
        onActiveChange={setActiveIndex}
        onInspectActive={handleInspectActive}
        topSlot={topSlot}
        bottomSlot={bottomSlot}
      />

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectPreviewModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
