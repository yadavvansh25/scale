import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import ProcessSection from './components/ProcessSection'
import WhoWeWorkWith from './components/WhoWeWorkWith'
import CaseStudyHorizontal from './components/CaseStudyHorizontal'
import PortfolioGrid from './components/PortfolioGrid'
import Founder from './components/Founder'
import ParallaxCTA from './components/ParallaxCTA'
import ServiceDetailPage from './components/ServiceDetailPage'
import Footer from './components/Footer'
import ProjectEnquiryModal from './components/ProjectEnquiryModal'
import WhatsAppWidget from './components/WhatsAppWidget'
import FluidCursor from './components/ui/FluidCursor'
import { ENQUIRY_INDUSTRIES, ENQUIRY_SERVICES } from './data/siteData'

gsap.registerPlugin(ScrollTrigger)

function getTrueDocumentTop(el) {
  if (!el) return 0
  const target = el.parentElement?.classList?.contains('pin-spacer')
    ? el.parentElement
    : el
  return Math.max(0, target.getBoundingClientRect().top + window.scrollY)
}

function ScaleStudio() {
  const appRef = useRef(null)
  const lenisRef = useRef(null)
  const programmaticScrollRef = useRef(false)
  const programmaticTimerRef = useRef(null)
  const pendingHashRef = useRef(null)

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  )
  const [whatsAppOpen, setWhatsAppOpen] = useState(false)
  const [portfolioFilter, setPortfolioFilter] = useState('All')
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    service: ENQUIRY_SERVICES[0],
    industry: ENQUIRY_INDUSTRIES[0],
    notes: '',
  })

  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const serviceMatch = normalizedPath.match(/^\/services\/([^/]+)$/)
  const activeServiceSlug = serviceMatch
    ? decodeURIComponent(serviceMatch[1])
    : null

  useEffect(() => {
    const handlePopState = () => {
      const next = window.location.pathname || '/'
      pendingHashRef.current = null
      lenisRef.current?.stop()
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
      window.scrollTo(0, 0)
      setPathname(next)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleOpenEnquiry = useCallback((overrides = {}) => {
    setEnquiryState({
      isOpen: true,
      service: overrides.service || ENQUIRY_SERVICES[0],
      industry: overrides.industry || ENQUIRY_INDUSTRIES[0],
      notes: overrides.notes || '',
    })
  }, [])

  const handleCloseEnquiry = useCallback(() => {
    setEnquiryState((prev) => ({ ...prev, isOpen: false }))
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isTouchOrMobile =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches ||
      window.innerWidth < 768

    // Ignore mobile address-bar resize jumps and keep ScrollTrigger calibrated
    ScrollTrigger.config({ ignoreMobileResize: true })

    // On mobile/touch devices, use pure hardware-accelerated native scrolling with zero Lenis/snap overhead
    if (isTouchOrMobile) {
      window.scrollTo(0, 0)
      const raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        const pendingHash = pendingHashRef.current
        if (pendingHash && !activeServiceSlug) {
          pendingHashRef.current = null
          const mapped = pendingHash === '#work' ? '#portfolio' : pendingHash
          const target = document.querySelector(mapped)
          if (target) {
            const top = Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - 72
            )
            window.scrollTo({ top, behavior: 'smooth' })
          }
        }
      })

      return () => {
        cancelAnimationFrame(raf)
      }
    }

    // Lightweight immediate top setup on standalone service pages (no GSAP pin/snap overhead)
    if (activeServiceSlug) {
      window.scrollTo(0, 0)
      if (prefersReducedMotion) return undefined

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
      })

      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const updateLenis = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)

      const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

      return () => {
        cancelAnimationFrame(raf)
        gsap.ticker.remove(updateLenis)
        lenis.destroy()
        lenisRef.current = null
      }
    }

    let refreshTimer = null
    const triggerRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer)
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh()
      }, 150)
    }

    const resizeObserver = new ResizeObserver(triggerRefresh)
    resizeObserver.observe(document.body)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh()
    })

    if (prefersReducedMotion) {
      return () => {
        if (refreshTimer) clearTimeout(refreshTimer)
        resizeObserver.disconnect()
        window.removeEventListener('load', onLoad)
      }
    }

    // Tuned buttery-smooth Lenis momentum synced directly with GSAP ScrollTrigger (Desktop)
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    // Pinned-aware smart section-end directional auto-snap controller
    const snapState = {
      maxScroll: 0,
      snapPoints: [],
      blockedRanges: [],
    }
    let snapTrigger = null

    const computeSnapGeometry = () => {
      const maxScroll = ScrollTrigger.maxScroll(window)
      if (!maxScroll || maxScroll <= 0) {
        snapState.maxScroll = 0
        snapState.snapPoints = []
        snapState.blockedRanges = []
        return
      }

      const vh = window.innerHeight || 800
      const sectionNodes = Array.from(
        document.querySelectorAll('[data-snap-section="true"]')
      )

      const points = sectionNodes.map((node, index) => {
        if (index === 0 || node.id === 'top') return 0
        const topPx = getTrueDocumentTop(node)
        return Math.max(0, Math.min(1, topPx / maxScroll))
      })

      // Sort unique normalized section boundaries
      points.sort((a, b) => a - b)
      const uniquePoints = []
      const minDelta = 12 / maxScroll
      for (const p of points) {
        if (
          uniquePoints.length === 0 ||
          p - uniquePoints[uniquePoints.length - 1] > minDelta
        ) {
          uniquePoints.push(p)
        }
      }

      // Guard zones where user is scrubbing inside pinned or sticky sections
      const blocked = []
      const edgeBufferPx = vh * 0.08

      ScrollTrigger.getAll().forEach((st) => {
        if (st === snapTrigger || !st.pin) return
        const startPx = st.start + edgeBufferPx
        const endPx = st.end - edgeBufferPx
        if (endPx > startPx) {
          blocked.push({
            start: startPx / maxScroll,
            end: endPx / maxScroll,
          })
        }
      })

      document.querySelectorAll('[data-snap-hold="true"]').forEach((el) => {
        const topPx = getTrueDocumentTop(el)
        const heightPx = el.offsetHeight || 0
        const startPx = topPx + edgeBufferPx
        const endPx = topPx + heightPx - vh * 0.9
        if (endPx > startPx) {
          blocked.push({
            start: startPx / maxScroll,
            end: endPx / maxScroll,
          })
        }
      })

      snapState.maxScroll = maxScroll
      snapState.snapPoints = uniquePoints
      snapState.blockedRanges = blocked
    }

    const ctx = gsap.context(() => {
      snapTrigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        refreshPriority: -10,
        snap: {
          snapTo: (value, st) => {
            const isTouchOrMobile =
              window.matchMedia('(pointer: coarse)').matches ||
              window.innerWidth < 768
            const { maxScroll, snapPoints, blockedRanges } = snapState
            if (
              isTouchOrMobile ||
              programmaticScrollRef.current ||
              maxScroll <= 0 ||
              snapPoints.length === 0
            ) {
              return value
            }

            // Never force-snap while actively scrubbing inside pinned or sticky sections
            for (const range of blockedRanges) {
              if (value > range.start && value < range.end) {
                return value
              }
            }

            // Only snap within ±18% of viewport height around any section boundary
            const tolerance = Math.min(window.innerHeight * 0.18, 190) / maxScroll
            const dir = st?.direction || 0

            // Prefer directional transition when scrolling cleanly toward the next/prev boundary
            if (dir > 0) {
              const nextAhead = snapPoints.find(
                (pt) => pt > value && pt - value <= tolerance * 1.25
              )
              if (nextAhead !== undefined) return nextAhead
            } else if (dir < 0) {
              for (let i = snapPoints.length - 1; i >= 0; i--) {
                const pt = snapPoints[i]
                if (pt < value && value - pt <= tolerance * 1.25) {
                  return pt
                }
              }
            }

            let nearest = value
            let bestDist = Infinity
            for (const pt of snapPoints) {
              const dist = Math.abs(pt - value)
              if (dist < bestDist) {
                bestDist = dist
                nearest = pt
              }
            }

            return bestDist <= tolerance ? nearest : value
          },
          duration: { min: 0.35, max: 0.75 },
          delay: 0.12,
          ease: 'power2.inOut',
          directional: true,
          inertia: false,
        },
      })
    }, appRef)

    ScrollTrigger.addEventListener('refresh', computeSnapGeometry)

    const rafRefresh = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      computeSnapGeometry()

      const pendingHash = pendingHashRef.current
      if (pendingHash && !activeServiceSlug) {
        pendingHashRef.current = null
        const mapped = pendingHash === '#work' ? '#portfolio' : pendingHash
        const target = document.querySelector(mapped)
        if (target) {
          programmaticScrollRef.current = true
          if (programmaticTimerRef.current) {
            clearTimeout(programmaticTimerRef.current)
          }
          programmaticTimerRef.current = setTimeout(() => {
            programmaticScrollRef.current = false
          }, 1400)
          lenis.scrollTo(target, {
            offset: -72,
            onComplete: () => {
              programmaticScrollRef.current = false
            },
          })
        }
      }
    })

    return () => {
      cancelAnimationFrame(rafRefresh)
      if (refreshTimer) clearTimeout(refreshTimer)
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current)
      ScrollTrigger.removeEventListener('refresh', computeSnapGeometry)
      resizeObserver.disconnect()
      window.removeEventListener('load', onLoad)
      ctx.revert()
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [pathname, activeServiceSlug])

  const handleNavigate = useCallback(
    (to, options = {}) => {
      const targetPath = (to || '/').replace(/\/+$/, '') || '/'
      pendingHashRef.current = options.hash || null

      if (targetPath !== normalizedPath) {
        if (lenisRef.current) {
          lenisRef.current.stop()
          lenisRef.current.scrollTo(0, { immediate: true })
        }
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
        window.scrollTo(0, 0)
        window.history.pushState({}, '', targetPath)
        setPathname(targetPath)
      } else if (!options.hash) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0)
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }
    },
    [normalizedPath]
  )

  const handleScrollTo = useCallback(
    (selector) => {
      if (activeServiceSlug) {
        handleNavigate('/', {
          hash: selector === '#top' ? null : selector,
        })
        return
      }

      const unlockProgrammatic = () => {
        if (programmaticTimerRef.current) {
          clearTimeout(programmaticTimerRef.current)
          programmaticTimerRef.current = null
        }
        programmaticScrollRef.current = false
      }

      const lockProgrammatic = () => {
        if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current)
        programmaticScrollRef.current = true
        programmaticTimerRef.current = setTimeout(unlockProgrammatic, 1400)
      }

      if (selector === '#top') {
        if (lenisRef.current) {
          lockProgrammatic()
          lenisRef.current.scrollTo(0, { onComplete: unlockProgrammatic })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        return
      }

      const mappedSelector = selector === '#work' ? '#portfolio' : selector
      const target = document.querySelector(mappedSelector)
      if (!target) return

      if (lenisRef.current) {
        lockProgrammatic()
        lenisRef.current.scrollTo(target, {
          offset: -72,
          onComplete: unlockProgrammatic,
        })
      } else {
        const top = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - 72
        )
        window.scrollTo({ top, behavior: 'smooth' })
      }
    },
    [activeServiceSlug, handleNavigate]
  )

  return (
    <div
      ref={appRef}
      className="min-h-screen bg-[#FAF8F5] text-[#1B3A63] flex flex-col overflow-x-clip"
    >
      <Navbar
        onScrollTo={handleScrollTo}
        onNavigate={handleNavigate}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <main id="main-content" className="flex-1">
        {activeServiceSlug ? (
          <ServiceDetailPage
            key={activeServiceSlug}
            slug={activeServiceSlug}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        ) : (
          <>
            <Hero
              onScrollTo={handleScrollTo}
              onOpenEnquiry={handleOpenEnquiry}
            />
            <ServicesSection
              id="services"
              onRequestQuote={(service) => handleOpenEnquiry({ service })}
              onNavigate={handleNavigate}
            />
            <ProcessSection id="process" />
            <WhoWeWorkWith
              id="industries"
              onScrollTo={handleScrollTo}
              onSelectPortfolioFilter={setPortfolioFilter}
              onOpenEnquiry={handleOpenEnquiry}
            />
            <CaseStudyHorizontal
              id="case-study"
              onOpenEnquiry={handleOpenEnquiry}
            />
            <PortfolioGrid
              onScrollTo={handleScrollTo}
              activeFilter={portfolioFilter}
              onFilterChange={setPortfolioFilter}
              onOpenEnquiry={handleOpenEnquiry}
            />
            <Founder />
            <ParallaxCTA onOpenEnquiry={handleOpenEnquiry} />
          </>
        )}
      </main>

      <Footer
        key={activeServiceSlug ? 'service' : 'home'}
        onScrollTo={handleScrollTo}
        onNavigate={handleNavigate}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <ProjectEnquiryModal
        isOpen={enquiryState.isOpen}
        initialService={enquiryState.service}
        initialIndustry={enquiryState.industry}
        initialNotes={enquiryState.notes}
        onClose={handleCloseEnquiry}
      />

      <WhatsAppWidget
        isOpen={whatsAppOpen}
        onToggle={(next) => setWhatsAppOpen(next)}
      />

      <FluidCursor />
    </div>
  )
}

export default function App() {
  return <ScaleStudio />
}
