import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Eye,
  Sparkles,
  X,
} from 'lucide-react'
import { FILTER_GROUPS, PROJECTS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import TumbleDeckShowcase from './TumbleDeckShowcase'

gsap.registerPlugin(ScrollTrigger)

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
        className="relative w-full max-w-4xl rounded-2xl bg-white border border-[#E5DFD3] shadow-2xl overflow-hidden my-auto"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="cursor-pointer absolute top-4 right-4 z-20 h-9 w-9 rounded-lg bg-[#FAF8F5] border border-[#E5DFD3] text-[#1B3A63] hover:bg-[#1B3A63] hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Side: Full High-Res 3:4 Studio Cover Image */}
          <div
            style={{ backgroundColor: project.cardBg }}
            className="md:col-span-5 p-5 sm:p-6 flex items-center justify-center"
          >
            <div className="w-full max-w-[300px] md:max-w-none aspect-[3/4] rounded-xl overflow-hidden shadow-xl">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          {/* Right Side: Project Details, Motion Style, Metrics, Stack & CTA */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="pr-10">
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

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2">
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

              {/* Tech Stack */}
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

            {/* Action CTA */}
            <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-[#1B3A63] hover:bg-[#132B4A] text-white px-6 py-3 rounded-md text-sm font-semibold transition-colors shadow-sm"
              >
                <span>Build Something Similar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer px-4 py-2.5 rounded-md border border-[#E5DFD3] text-sm font-semibold text-[#475569] hover:text-[#1B3A63] hover:bg-[#FAF8F5] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PortfolioGrid({ onScrollTo }) {
  const sectionRef = useRef(null)
  const headingWrapRef = useRef(null)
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
        src: project.coverImage,
        alt: `${project.title} — ${project.category}`,
      })),
    [filteredProjects]
  )

  const activeProject =
    filteredProjects[activeIndex] || filteredProjects[0] || PROJECTS[0]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const headingLines = gsap.utils.toArray(
          '.portfolio-heading-line',
          headingWrapRef.current
        )
        if (headingLines.length > 0) {
          gsap.fromTo(
            headingLines,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: headingWrapRef.current,
                start: 'top 86%',
                once: true,
                refreshPriority: 3,
              },
            }
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Reset active card index and refresh ScrollTrigger on filter change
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

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Mask-Slide Reveal */}
        <div ref={headingWrapRef} className="max-w-3xl">
          <div className="overflow-hidden">
            <p className="portfolio-heading-line text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
              SELECTED WORK
            </p>
          </div>

          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight mt-3 overflow-hidden">
            <span className="portfolio-heading-line block">
              PROJECTS WE&apos;VE <span className="text-[#B8252A]">BUILT.</span>
            </span>
          </h2>

          <div className="overflow-hidden mt-4">
            <p className="portfolio-heading-line text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              10 bespoke industry showcases inspired by India&apos;s finest 3D
              and editorial digital products. Flip through the 3D deck or
              inspect any project.
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by industry"
          className="flex flex-wrap gap-2.5 mt-8"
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

        {/* 3D Interactive Tumble Deck */}
        <div className="mt-10">
          <TumbleDeckShowcase
            key={activeFilter}
            ref={deckRef}
            cards={deckCards}
            depth={5}
            onActiveChange={setActiveIndex}
            onInspectActive={handleInspectActive}
          />
        </div>

        {/* Compact Editorial Info HUD Below Deck */}
        <div
          aria-live="polite"
          className="mt-6 rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-[#B8252A] bg-[#B8252A]/10 px-2.5 py-1 rounded">
                {formattedCount}
              </span>
              <span className="bg-[#1B3A63]/8 text-[#1B3A63] px-2.5 py-1 rounded text-xs font-semibold">
                {activeProject.category}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {activeProject.tagline}
              </span>
            </div>

            <h3 className="font-['Archivo_Black'] uppercase text-2xl sm:text-3xl text-[#1B3A63] tracking-tight">
              {activeProject.title}
            </h3>

            <p className="text-sm text-slate-600 flex items-center gap-2">
              <Sparkles
                className="w-4 h-4 text-[#B8252A] shrink-0"
                aria-hidden="true"
              />
              <span>{activeProject.motionStyle}</span>
            </p>
          </div>

          {/* Deck Controls & Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project card"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-[#E5DFD3] bg-[#FAF8F5] hover:border-[#1B3A63] text-sm font-semibold text-[#1B3A63] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project card"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-[#E5DFD3] bg-[#FAF8F5] hover:border-[#1B3A63] text-sm font-semibold text-[#1B3A63] transition-colors"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              ref={inspectTriggerRef}
              type="button"
              onClick={handleInspectActive}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1B3A63] hover:bg-[#132B4A] text-white text-sm font-semibold transition-colors shadow-xs"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>View Details</span>
            </button>

            <button
              type="button"
              onClick={() => onScrollTo?.('#founder')}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#1B3A63] hover:bg-[#FAF8F5] transition-colors"
            >
              <span>Scroll Past Deck</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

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
