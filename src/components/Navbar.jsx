import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  LayoutDashboard,
  Menu,
  Smartphone,
  X,
} from 'lucide-react'
import { MEGA_MENU_SERVICES } from '../data/siteData'
import { buildWhatsAppUrl, cn } from '../lib/utils'

function MegaMenuThumbnail({ type }) {
  if (type === 'software') {
    return (
      <div className="h-28 rounded-xl border border-slate-200/90 bg-[#F8F9FA] p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </div>
          <LayoutDashboard className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-3 gap-1.5 items-end pt-2">
          <div className="col-span-2 rounded-lg bg-white border border-slate-200/80 p-2">
            <div className="h-1.5 w-10 rounded bg-slate-200 mb-1.5" />
            <div className="flex items-end gap-1 h-7" aria-hidden="true">
              <span className="w-2 h-3 rounded-t bg-slate-200" />
              <span className="w-2 h-5 rounded-t bg-slate-300" />
              <span className="w-2 h-4 rounded-t bg-slate-200" />
              <span className="w-2 h-7 rounded-t bg-[#1E3A8A]" />
            </div>
          </div>
          <div className="rounded-lg bg-[#1E3A8A] p-2 text-white">
            <div className="text-[9px] text-blue-100">LCP</div>
            <div className="font-display text-xs font-bold">0.7s</div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'mobile') {
    return (
      <div className="h-28 rounded-xl border border-slate-200/90 bg-[#F8F9FA] p-3 flex items-center justify-center gap-3 overflow-hidden">
        <div className="w-20 h-full rounded-xl border border-slate-300 bg-white p-2 flex flex-col justify-between shadow-2xs">
          <div className="mx-auto h-1 w-6 rounded-full bg-slate-200" />
          <div className="space-y-1">
            <div className="h-2 w-full rounded bg-[#1E3A8A]/15" />
            <div className="h-2 w-4/5 rounded bg-slate-100" />
          </div>
          <div className="h-3.5 w-full rounded-md bg-[#1E3A8A] flex items-center justify-center">
            <span className="h-1 w-4 rounded-full bg-white/80" />
          </div>
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#1E3A8A]">
            <Smartphone className="w-3 h-3" aria-hidden="true" />
            Native UX
          </div>
          <div className="h-2 w-full rounded bg-white border border-slate-200" />
          <div className="h-2 w-3/4 rounded bg-white border border-slate-200" />
        </div>
      </div>
    )
  }

  return (
    <div className="h-28 rounded-xl border border-slate-200/90 bg-[#F8F9FA] p-3 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-[#1E3A8A]">
          <Cpu className="w-3 h-3" aria-hidden="true" />
          FastAPI + AI
        </span>
        <span className="text-[10px] font-semibold text-emerald-700">99.98%</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 items-center pt-1">
        <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
          <div className="text-[9px] text-slate-500">Trigger</div>
          <div className="text-[10px] font-bold text-[#0F172A]">Webhook</div>
        </div>
        <div className="rounded-lg bg-[#1E3A8A] p-2 text-center text-white">
          <div className="text-[9px] text-blue-100">Agent</div>
          <div className="text-[10px] font-bold">LLM Sync</div>
        </div>
        <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
          <div className="text-[9px] text-slate-500">Store</div>
          <div className="text-[10px] font-bold text-[#0F172A]">Supabase</div>
        </div>
      </div>
    </div>
  )
}

export default function Navbar({ onScrollTo }) {
  const shouldReduceMotion = useReducedMotion()
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const closeTimerRef = useRef(null)
  const navContainerRef = useRef(null)

  const startProjectUrl = buildWhatsAppUrl(
    'Hi SCALE team, I would like to start a project and discuss timelines.'
  )

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false)
        setMobileOpen(false)
      }
    }
    const handlePointerDown = (e) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target)
      ) {
        setMegaMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setMegaMenuOpen(true)
  }

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setMegaMenuOpen(false)
    }, 150)
  }

  const handleAnchor = (e, selector) => {
    e.preventDefault()
    setMegaMenuOpen(false)
    setMobileOpen(false)
    onScrollTo?.(selector)
  }

  return (
    <header ref={navContainerRef} className="sticky top-0 z-50 w-full">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Slim Top Announcement Bar */}
      <div className="bg-[#0F172A] text-white text-xs sm:text-[13px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="text-slate-200 font-medium">
            Limited slots — We take on a limited number of projects each month.
          </span>
          <a
            href={startProjectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
          >
            Start Your Project →
          </a>
        </div>
      </div>

      {/* Main Sticky Translucent Navbar */}
      <div
        className={cn(
          'relative w-full bg-white/85 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-200',
          isScrolled && 'shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left Wordmark with Clean Geometric Accent Dot */}
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="inline-flex items-center gap-2 shrink-0 group"
          >
            <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-tight text-[#0F172A]">
              SCALE
            </span>
            <span
              className="h-2 w-2 rounded-[2px] bg-[#1E3A8A] transition-transform duration-200 group-hover:rotate-45"
              aria-hidden="true"
            />
          </a>

          {/* Center Nav Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-2">
            <a
              href="#work"
              onClick={(e) => handleAnchor(e, '#work')}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 transition-colors"
            >
              Our Portfolio
            </a>

            {/* Our Services Trigger with Visual Mega Menu */}
            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                aria-expanded={megaMenuOpen}
                aria-controls="services-mega-menu"
                className={cn(
                  'cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                  megaMenuOpen
                    ? 'text-[#0F172A] bg-slate-100/80'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70'
                )}
              >
                Our Services
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    megaMenuOpen && 'rotate-180 text-[#1E3A8A]'
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>

            <a
              href="#industries"
              onClick={(e) => handleAnchor(e, '#industries')}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 transition-colors"
            >
              Who We Work With
            </a>

            <a
              href="#founder"
              onClick={(e) => handleAnchor(e, '#founder')}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-slate-100/70 transition-colors"
            >
              Founder
            </a>
          </nav>

          {/* Right Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href={startProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E3A8A] hover:bg-[#0F172A] text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="cursor-pointer md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-lg border border-[#E5E7EB] bg-white text-[#0F172A] hover:bg-[#F8F9FA] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Visual Mega Menu Dropdown */}
        <AnimatePresence>
          {megaMenuOpen && (
            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className="hidden md:block absolute left-0 right-0 top-full pt-2 px-4 sm:px-6 lg:px-8 pointer-events-none"
            >
              <motion.div
                id="services-mega-menu"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8, scale: 0.985 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.99 }
                }
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto max-w-5xl mx-auto rounded-2xl shadow-2xl border border-slate-200/80 bg-white p-6"
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#1E3A8A]">
                      Engineering Capabilities
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Custom-engineered systems built for speed, reliability, and revenue.
                    </p>
                  </div>
                  <a
                    href={startProjectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#1E3A8A] hover:underline underline-offset-4"
                  >
                    Book a discovery call →
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {MEGA_MENU_SERVICES.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleAnchor(e, item.href)}
                      className="group rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F8F9FA] hover:border-slate-300 p-3.5 transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <MegaMenuThumbnail type={item.previewType} />
                        <div className="mt-3.5 flex items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-bold text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                            {item.title}
                          </h3>
                          <ArrowRight
                            className="w-4 h-4 shrink-0 text-[#475569] group-hover:text-[#1E3A8A] transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200/80 bg-white px-4 py-4 space-y-1.5"
          >
            <a
              href="#work"
              onClick={(e) => handleAnchor(e, '#work')}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0F172A] hover:bg-[#F8F9FA]"
            >
              Our Portfolio
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="cursor-pointer w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-[#0F172A] hover:bg-[#F8F9FA]"
              >
                <span>Our Services</span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    mobileServicesOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-[#E5E7EB] space-y-2 py-1">
                  {MEGA_MENU_SERVICES.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleAnchor(e, item.href)}
                      className="block py-1.5"
                    >
                      <div className="text-sm font-semibold text-[#0F172A]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#475569]">
                        {item.description}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#industries"
              onClick={(e) => handleAnchor(e, '#industries')}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0F172A] hover:bg-[#F8F9FA]"
            >
              Who We Work With
            </a>

            <a
              href="#founder"
              onClick={(e) => handleAnchor(e, '#founder')}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0F172A] hover:bg-[#F8F9FA]"
            >
              Founder
            </a>

            <div className="pt-2">
              <a
                href={startProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#1E3A8A] text-white text-sm font-semibold"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
