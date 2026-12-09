import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles, X } from 'lucide-react'
import { FILTER_GROUPS, PROJECTS } from '../data/projects'
import { buildWhatsAppUrl, cn } from '../lib/utils'
import ProjectMockup from './ProjectMockup'

gsap.registerPlugin(ScrollTrigger)

function PortfolioTiltCard({ project, onSelect }) {
  const shouldReduceMotion = useReducedMotion()
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.5 })
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.5 })

  const canTilt = () => {
    if (shouldReduceMotion || typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine)').matches
  }

  const handlePointerMove = (e) => {
    if (!canTilt() || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawY.set((px - 0.5) * 14) // ±7 deg
    rawX.set((0.5 - py) * 14) // ±7 deg
  }

  const handlePointerEnter = () => setHovered(true)

  const handlePointerLeave = () => {
    setHovered(false)
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="h-full will-change-transform"
      >
        <button
          type="button"
          onClick={(e) => onSelect(project, e.currentTarget)}
          className="cursor-pointer group relative w-full h-full text-left rounded-2xl border border-[#E5DFD3] bg-white p-5 flex flex-col justify-between shadow-xs hover:border-[#1B3A63]/40 hover:shadow-[0_20px_48px_rgba(27,58,99,0.12)] transition-shadow duration-300"
        >
          <div className="w-full">
            {/* Color-Blocked Preview Frame with Inner Zoom */}
            <div
              style={{ backgroundColor: project.cardBg }}
              className={cn(
                'relative h-52 w-full rounded-xl overflow-hidden p-4 flex flex-col justify-between border',
                project.isLight ? 'border-[#1B3A63]/10' : 'border-black/10'
              )}
            >
              <div className="flex items-center justify-between gap-2 z-10">
                <span
                  className={cn(
                    'text-[10px] font-bold uppercase tracking-widest',
                    project.isLight ? 'text-[#5C2D16]' : 'text-white/80'
                  )}
                >
                  {project.filterGroup}
                </span>

                {/* Floating "Inspect Project →" Pill */}
                <motion.span
                  initial={false}
                  animate={
                    hovered && !shouldReduceMotion
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 6, scale: 0.94 }
                  }
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] text-[#1B3A63] px-3 py-1 text-[11px] font-bold shadow-md"
                >
                  <span>Inspect Project</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </motion.span>
              </div>

              <div
                className={cn(
                  'transition-transform duration-500 ease-out will-change-transform',
                  hovered && !shouldReduceMotion ? 'scale-[1.08]' : 'scale-100'
                )}
              >
                <ProjectMockup project={project} size="card" />
              </div>
            </div>

            {/* Card Copy */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block bg-[#1B3A63]/8 text-[#1B3A63] px-2.5 py-1 rounded-md text-[11px] font-semibold">
                  {project.category}
                </span>
                <span className="text-[11px] font-semibold text-[#B8252A] group-hover:underline underline-offset-4">
                  Inspect →
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-[#1B3A63] mt-3 leading-snug">
                {project.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                {project.tagline}
              </p>
            </div>
          </div>

          <div className="w-full mt-5 pt-4 border-t border-[#E5DFD3] flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5DFD3] text-[11px] font-medium text-[#1B3A63]"
              >
                {tech}
              </span>
            ))}
          </div>
        </button>
      </motion.div>
    </div>
  )
}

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
        className="relative w-full max-w-2xl rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Color-Blocked Mockup Header */}
        <div
          style={{ backgroundColor: project.cardBg }}
          className={cn(
            'relative p-6 sm:p-8 border-b',
            project.isLight ? 'border-[#E5DFD3]' : 'border-white/10'
          )}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className={cn(
              'cursor-pointer absolute top-4 right-4 h-9 w-9 rounded-lg flex items-center justify-center transition-colors',
              project.isLight
                ? 'bg-white text-[#1B3A63] border border-[#E5DFD3] hover:bg-[#FAF8F5]'
                : 'bg-white/15 text-white hover:bg-white/25'
            )}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="pr-10 mb-5">
            <span
              className={cn(
                'inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider',
                project.isLight
                  ? 'bg-[#5C2D16]/10 text-[#5C2D16]'
                  : 'bg-white/15 text-white'
              )}
            >
              {project.category} · {project.filterGroup}
            </span>
            <h3
              id="modal-project-title"
              className={cn(
                "font-['Archivo_Black'] uppercase text-2xl sm:text-3xl mt-2.5 tracking-tight",
                project.isLight ? 'text-[#1B3A63]' : 'text-white'
              )}
            >
              {project.title}
            </h3>
          </div>

          <ProjectMockup project={project} size="modal" />
        </div>

        {/* Bright Editorial Body */}
        <div className="p-6 sm:p-8 bg-white space-y-6">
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

          {/* Metrics + Tech Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5DFD3]">
            <div className="grid grid-cols-2 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-3"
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

            <div className="flex flex-col justify-between">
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
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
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
              Close Preview
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PortfolioGrid() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const headingWrapRef = useRef(null)
  const gridRef = useRef(null)
  const lastTriggerRef = useRef(null)

  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.filterGroup === activeFilter)
  }, [activeFilter])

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

        const cards = gsap.utils.toArray('.portfolio-card-reveal', gridRef.current)
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 80, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 82%',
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

  // Recalculate downstream ScrollTriggers (Founder, ParallaxCTA, Footer) after category filtering
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 340)
    return () => clearTimeout(timer)
  }, [activeFilter])

  const handleOpenModal = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl
    setSelectedProject(project)
  }

  const handleCloseModal = () => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }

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
              and editorial digital products. Click any card to inspect.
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
                onClick={() => setActiveFilter(group)}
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

        {/* Responsive 3-Column Studio Card Grid with Motion Layout Transitions */}
        <motion.div
          ref={gridRef}
          layout={!shouldReduceMotion}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="portfolio-card-reveal h-full"
              >
                <PortfolioTiltCard
                  project={project}
                  onSelect={handleOpenModal}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
