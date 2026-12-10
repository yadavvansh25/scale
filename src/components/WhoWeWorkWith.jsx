import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Stethoscope,
} from 'lucide-react'
import { CLIENT_INDUSTRIES } from '../data/siteData'
import PaperCurlCarousel from './ui/PaperCurlCarousel'

const VERTICAL_ICONS = {
  'clinics-doctors': Stethoscope,
  'hotels-restaurants': Building2,
  'private-schools': GraduationCap,
}

const INDUSTRY_ITEMS = CLIENT_INDUSTRIES.map((item) => ({
  id: item.id,
  src: item.src,
  title: item.title,
  caption: item.caption,
  ctaLabel: item.ctaLabel,
  ctaAction: item.ctaAction,
  caseStudyHref: item.caseStudyHref,
  suggestedService: item.suggestedService,
  enquiryIndustry: item.enquiryIndustry,
}))

function IndustryCaptionRail({
  activeItem,
  activeIndex,
  total,
  onAction,
  showArrows = false,
  onPrev,
  onNext,
}) {
  const shouldReduceMotion = useReducedMotion()
  const formattedIdx = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(total).padStart(2, '0')
  const isExternalCaseStudy = activeItem.ctaAction === 'case-study'
  const VerticalIcon = VERTICAL_ICONS[activeItem.id] || Building2

  return (
    <div className="max-w-4xl w-full mx-auto mt-5 pt-4 border-t border-[#3E2212]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="tabular-nums text-xs font-bold tracking-wider text-[#B8252A]">
                {formattedIdx} / {formattedTotal}
              </span>
              <span className="text-[#3E2212]/30" aria-hidden="true">
                /
              </span>
              <VerticalIcon
                className="w-3.5 h-3.5 text-[#1B3A63]/75 shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3E2212]/70">
                High-Trust Vertical
              </span>
            </div>

            <h3 className="font-['Cinzel',serif] font-bold uppercase text-xl sm:text-2xl text-[#1B3A63] tracking-tight leading-tight">
              {activeItem.title}
            </h3>

            <p className="text-sm text-[#4A2C1D]/85 mt-1 leading-relaxed max-w-xl">
              {activeItem.caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        {showArrows && (
          <div className="flex items-center gap-2 mr-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous industry sheet"
              className="cursor-pointer w-11 h-11 rounded-full border border-[#3E2212]/25 text-[#3E2212] hover:bg-[#3E2212] hover:text-white transition-colors inline-flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next industry sheet"
              className="cursor-pointer w-11 h-11 rounded-full border border-[#3E2212]/25 text-[#3E2212] hover:bg-[#3E2212] hover:text-white transition-colors inline-flex items-center justify-center"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => onAction(activeItem)}
          className="cursor-pointer min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1B3A63] hover:bg-[#B8252A] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs whitespace-nowrap"
        >
          <span>{activeItem.ctaLabel.replace(/[↗→]\s*$/, '').trim()}</span>
          {isExternalCaseStudy ? (
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}

function DesktopScrollIndustries({ id, onAction }) {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.0005,
  })

  const activeItem = INDUSTRY_ITEMS[activeIndex] || INDUSTRY_ITEMS[0]

  return (
    <section
      id={id}
      ref={sectionRef}
      data-snap-section="true"
      data-snap-hold="true"
      className="relative h-[260vh] bg-[#FAF8F5] border-b border-[#E5DFD3]"
    >
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center px-6 pt-20 pb-6 overflow-hidden">
        {/* Section Header */}
        <div className="max-w-4xl w-full mx-auto mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
              WHO WE WORK WITH — CORE VERTICALS
            </p>
            <h2 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-3xl lg:text-4xl leading-[1.08] tracking-[0.02em] text-[#1B3A63] mt-1.5">
              FOCUSED ON THREE{' '}
              <span className="text-[#B8252A]">HIGH-TRUST INDUSTRIES.</span>
            </h2>
          </div>

          <p className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#3E2212]/60 shrink-0 pb-1">
            <span>Scroll to turn pages</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </p>
        </div>

        {/* WebGL Cylindrical Paper Curl Stage */}
        <div className="max-w-4xl w-full aspect-[4/3] max-h-[54svh] lg:max-h-[58svh] mx-auto rounded-2xl shadow-2xl border border-[#3E2212]/15 overflow-hidden bg-[#FAF6F0]">
          <PaperCurlCarousel
            items={INDUSTRY_ITEMS}
            scrollProgress={smoothProgress}
            paper="#FAF6F0"
            activeIndex={activeIndex}
            onActiveChange={setActiveIndex}
          />
        </div>

        {/* Crisp Caption Rail & CTA */}
        <IndustryCaptionRail
          activeItem={activeItem}
          activeIndex={activeIndex}
          total={INDUSTRY_ITEMS.length}
          onAction={onAction}
        />
      </div>
    </section>
  )
}

const MOBILE_PILL_LABELS = {
  'clinics-doctors': 'Clinics & Doctors',
  'hotels-restaurants': 'Hospitality',
  'private-schools': 'Schools & Campuses',
}

function MobileAndReducedIndustries({ id, onAction }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = INDUSTRY_ITEMS.length
  const activeItem = INDUSTRY_ITEMS[activeIndex] || INDUSTRY_ITEMS[0]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section
      id={id}
      data-snap-section="true"
      className="relative bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E5DFD3] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
            WHO WE WORK WITH — CORE VERTICALS
          </p>
          <h2 className="font-['Cinzel',serif] font-bold uppercase text-[clamp(1.65rem,6.2vw,2.75rem)] leading-[1.08] tracking-[0.02em] text-[#1B3A63] mt-2">
            FOCUSED ON THREE{' '}
            <span className="text-[#B8252A]">HIGH-TRUST INDUSTRIES.</span>
          </h2>
          <p className="text-xs text-[#3E2212]/65 font-medium mt-2">
            Tap a vertical, swipe, or use arrows to curl page
          </p>
        </div>

        {/* Instant Tap Switcher Pills for Mobile */}
        <div
          role="tablist"
          aria-label="Select industry vertical"
          className="flex flex-wrap items-center gap-2 mb-4"
        >
          {INDUSTRY_ITEMS.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#1B3A63] text-white'
                    : 'bg-white border border-[#3E2212]/15 text-[#3E2212] hover:border-[#1B3A63]'
                }`}
              >
                {MOBILE_PILL_LABELS[item.id] || item.title}
              </button>
            )
          })}
        </div>

        <div className="w-full aspect-[4/3] rounded-2xl shadow-xl border border-[#3E2212]/15 overflow-hidden bg-[#FAF6F0]">
          <PaperCurlCarousel
            items={INDUSTRY_ITEMS}
            activeIndex={activeIndex}
            onActiveChange={setActiveIndex}
            paper="#FAF6F0"
          />
        </div>

        <IndustryCaptionRail
          activeItem={activeItem}
          activeIndex={activeIndex}
          total={total}
          onAction={onAction}
          showArrows
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </section>
  )
}

export default function WhoWeWorkWith({
  id = 'industries',
  onScrollTo,
  onOpenEnquiry,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 768
  )

  useEffect(() => {
    const syncViewport = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    window.addEventListener('resize', syncViewport, { passive: true })
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  const handleAction = (item) => {
    if (item.ctaAction === 'case-study') {
      onScrollTo?.(item.caseStudyHref || '#case-study')
      return
    }
    onOpenEnquiry?.({
      service: item.suggestedService,
      industry: item.enquiryIndustry,
    })
  }

  if (!isDesktop || shouldReduceMotion) {
    return <MobileAndReducedIndustries id={id} onAction={handleAction} />
  }

  return <DesktopScrollIndustries id={id} onAction={handleAction} />
}
