import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CloudCheck,
  Compass,
  Cpu,
  CreditCard,
  Database,
  FileText,
  Gauge,
  GitBranch,
  HeartHandshake,
  Images,
  KeyRound,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  LineChart,
  Lock,
  MapPinned,
  MessageSquare,
  RefreshCw,
  Rocket,
  Share2,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TabletSmartphone,
  UserCheck,
  Users,
  Webhook,
} from 'lucide-react'
import { SERVICES_DATA, getServiceBySlug } from '../data/servicesData'
import { cn } from '../lib/utils'

const DELIVERABLE_ICONS = {
  LayoutTemplate,
  Smartphone,
  MessageSquare,
  Gauge,
  ShieldCheck,
  BookOpenCheck,
  KeyRound,
  GitBranch,
  Database,
  FileText,
  Webhook,
  CloudCheck,
  TabletSmartphone,
  Sparkles,
  BellRing,
  UserCheck,
  CreditCard,
  Rocket,
  HeartHandshake,
  MapPinned,
  ClipboardList,
  Images,
  Lock,
  Share2,
  CalendarCheck,
  BadgeCheck,
  LayoutDashboard,
  RefreshCw,
  BarChart3,
  Compass,
  Layers,
  Cpu,
  Users,
  LineChart,
  Shield,
}

export default function ServiceDetailPage({
  slug,
  onNavigate,
  onOpenEnquiry,
}) {
  const shouldReduceMotion = useReducedMotion()
  const service = getServiceBySlug(slug)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  if (!service) {
    return (
      <section className="bg-[#FAF8F5] py-20 sm:py-28 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
            SERVICE NOT FOUND
          </p>
          <h1 className="font-['Cinzel',serif] font-bold uppercase text-3xl sm:text-5xl text-[#3E2212]">
            Explore Our 6 Core Services
          </h1>
          <p className="text-sm sm:text-base text-[#4A2C1D]/80 max-w-xl mx-auto">
            Select any capability below or return to the SCALE homepage.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {SERVICES_DATA.map((item) => (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.(`/services/${item.slug}`)
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E5DFD3] hover:border-[#3E2212] text-xs font-semibold text-[#3E2212] transition-colors"
              >
                <span className="font-mono text-[#B91C1C] font-bold">
                  {item.num}
                </span>
                <span>{item.title}</span>
              </a>
            ))}
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onNavigate?.('/')}
              className="cursor-pointer min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#162B49] text-white text-sm font-semibold hover:bg-[#B91C1C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug)

  const handleScrollToRoadmap = () => {
    const el = document.getElementById('service-roadmap')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <article className="bg-[#FAF8F5] text-[#3E2212]">
      {/* Top Breadcrumb & Back Bar */}
      <div className="bg-white/75 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate?.('/')}
            className="cursor-pointer min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#162B49] hover:text-[#B91C1C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4A2C1D]/70"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/')
              }}
              className="hover:text-[#162B49] transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/', { hash: '#services' })
              }}
              className="hover:text-[#162B49] transition-colors"
            >
              Services
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#3E2212] truncate max-w-[200px] sm:max-w-none">
              {service.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Service Hero Section */}
      <header className="relative overflow-hidden bg-[#FAF8F5] pt-12 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(60% 55% at 85% 15%, rgba(217, 155, 56, 0.14) 0%, transparent 70%), radial-gradient(45% 45% at 10% 85%, rgba(185, 28, 28, 0.07) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#162B49] text-[#F2B705] font-mono text-xs font-bold uppercase tracking-[0.2em]">
              SERVICE {service.num}
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#B91C1C]/10 border border-[#B91C1C]/25 text-[#B91C1C] text-xs font-bold uppercase tracking-wider">
              {service.tag}
            </span>
          </div>

          <h1 className="font-['Cinzel',serif] font-bold uppercase text-[clamp(2.15rem,5.4vw,4.5rem)] leading-[1.02] tracking-[0.02em] text-[#3E2212] max-w-5xl">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-[#162B49] mt-5 max-w-3xl leading-snug">
            {service.tagline}
          </p>

          <p className="text-sm sm:text-base text-[#4A2C1D]/85 mt-3.5 max-w-3xl leading-relaxed">
            {service.heroSummary}
          </p>

          {/* Key Highlights Strip */}
          <div className="flex flex-wrap items-center gap-2.5 mt-7">
            {service.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#D99B38]/40 text-xs font-semibold text-[#3E2212] shadow-2xs"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#B91C1C]"
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>

          {/* Tech Stack Strip */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#3E2212]/60 mr-1">
              Stack:
            </span>
            {service.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#F3E9D8] text-[#3E2212] text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Prominent CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mt-8 pt-6 border-t border-[#E5DFD3]">
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry?.({ service: service.enquiryValue })
              }
              className="cursor-pointer min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#162B49] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors shadow-md whitespace-nowrap"
            >
              <span>Start This Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleScrollToRoadmap}
              className="cursor-pointer min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#3E2212]/25 hover:border-[#3E2212] bg-white text-[#3E2212] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>See How We Build</span>
              <ArrowDown className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* "Who It's For" & Key Outcomes Band */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
              WHO IT&apos;S FOR &amp; KEY OUTCOMES
            </p>
            <h2 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-4xl text-[#162B49] mt-2">
              BUILT FOR REAL BUSINESS OUTCOMES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.idealFor.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#D99B38]">
                    0{idx + 1} · IDEAL FIT
                  </span>
                  <h3 className="font-['Archivo_Black'] uppercase text-lg text-[#3E2212] mt-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A2C1D]/85 mt-2.5 leading-relaxed">
                    {item.outcome}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-6 h-1 w-10 rounded-full bg-[#B91C1C]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Everything Included" 6 Deliverables Grid */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
                EVERYTHING INCLUDED
              </p>
              <h2 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-4xl text-[#3E2212] mt-2">
                WHAT WE DELIVER IN THIS ENGAGEMENT
              </h2>
            </div>
            <p className="text-sm text-[#4A2C1D]/75 max-w-sm">
              Every project is custom-scoped around your goals—with zero hidden
              add-ons or proprietary lock-in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.deliverables.map((deliv, index) => {
              const IconComp = DELIVERABLE_ICONS[deliv.icon] || CheckCircle2
              return (
                <div
                  key={deliv.title}
                  className="rounded-2xl bg-white border border-[#E5DFD3] p-6 shadow-[0_14px_34px_-24px_rgba(62,34,18,0.2)] hover:border-[#D99B38] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#162B49] text-[#F2B705]">
                        <IconComp className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#B91C1C]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-['Archivo_Black'] uppercase text-base sm:text-lg text-[#3E2212] leading-snug">
                      {deliv.title}
                    </h3>

                    <p className="text-sm text-[#4A2C1D]/80 mt-2 leading-relaxed">
                      {deliv.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5-Step Execution Roadmap for This Service */}
      <section
        id="service-roadmap"
        className="bg-white py-16 sm:py-20 px-4 sm:px-6 border-b border-[#E5DFD3]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
              5-STEP EXECUTION ROADMAP
            </p>
            <h2 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-4xl text-[#162B49] mt-2">
              HOW YOUR {service.title.toUpperCase()} SHIPS
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {service.process.map((step, idx) => {
              const isFinal = idx === service.process.length - 1
              return (
                <li
                  key={step.step}
                  className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={cn(
                          'inline-flex h-9 w-9 items-center justify-center rounded-lg font-["Archivo_Black"] text-xs',
                          isFinal
                            ? 'bg-[#B91C1C] text-white'
                            : 'bg-[#162B49] text-[#F2B705]'
                        )}
                      >
                        {step.step}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#3E2212]/45">
                        STEP {step.step}
                      </span>
                    </div>

                    <h3 className="font-['Archivo_Black'] uppercase text-sm sm:text-base text-[#3E2212] leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A2C1D]/80 mt-2 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className={cn(
                      'mt-5 h-1 w-8 rounded-full',
                      isFinal ? 'bg-[#B91C1C]' : 'bg-[#D99B38]'
                    )}
                  />
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
              COMMON QUESTIONS
            </p>
            <h2 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-4xl text-[#3E2212] mt-2">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={faq.q}
                  className={cn(
                    'rounded-2xl border bg-white transition-colors overflow-hidden',
                    isOpen ? 'border-[#162B49]/40 shadow-sm' : 'border-[#E5DFD3]'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === idx ? -1 : idx))
                    }
                    className="cursor-pointer w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#162B49]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'w-5 h-5 shrink-0 text-[#B91C1C] transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#4A2C1D]/85 leading-relaxed border-t border-[#FAF8F5]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Services Strip */}
      <section className="bg-white py-14 sm:py-16 px-4 sm:px-6 border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
                EXPLORE OTHER SERVICES
              </p>
              <h2 className="font-['Cinzel',serif] font-bold uppercase text-xl sm:text-2xl text-[#3E2212] mt-1">
                MORE WAYS WE HELP YOU SCALE
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {otherServices.map((other) => (
              <a
                key={other.slug}
                href={`/services/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.(`/services/${other.slug}`)
                }}
                className="group rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] hover:border-[#162B49] hover:bg-white p-4 flex flex-col justify-between transition-all min-h-[112px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#B91C1C]">
                    {other.num}
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#162B49] group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <div className="text-sm font-bold text-[#162B49] group-hover:text-[#B91C1C] transition-colors mt-3 leading-snug">
                  {other.title}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Midnight Navy & Gold Conversion Banner */}
      <section className="bg-[#162B49] text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.26em] text-[#D99B38]">
            READY TO START · SERVICE {service.num}
          </p>
          <h2 className="font-['Cinzel',serif] font-bold uppercase text-3xl sm:text-5xl leading-[1.08] tracking-tight text-white">
            READY TO BUILD YOUR{' '}
            <span className="text-[#F2B705]">
              {service.title.toUpperCase()}?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
            Share your requirements in 60 seconds. We&apos;ll reply with a clear
            scope breakdown and timeline—no obligation or bloated quotes.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry?.({ service: service.enquiryValue })
              }
              className="cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F2B705] hover:bg-[#FFFBF5] text-[#162B49] text-sm font-bold transition-colors shadow-lg"
            >
              <span>Start This Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.('/')}
              className="cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Explore Full Portfolio</span>
            </button>
          </div>
        </div>
      </section>
    </article>
  )
}
