import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScaleFacilitiesDeal from './components/ScaleFacilitiesDeal'
import CaseStudyHorizontal from './components/CaseStudyHorizontal'
import PortfolioGrid from './components/PortfolioGrid'
import Founder from './components/Founder'
import ParallaxCTA from './components/ParallaxCTA'
import Footer from './components/Footer'
import WhatsAppWidget from './components/WhatsAppWidget'

gsap.registerPlugin(ScrollTrigger)

function ScaleStudio() {
  const lenisRef = useRef(null)
  const [whatsAppOpen, setWhatsAppOpen] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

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

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const rafRefresh = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(rafRefresh)
      if (refreshTimer) clearTimeout(refreshTimer)
      resizeObserver.disconnect()
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleScrollTo = useCallback((selector) => {
    if (selector === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const mappedSelector = selector === '#work' ? '#portfolio' : selector
    const target = document.querySelector(mappedSelector)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B3A63] flex flex-col overflow-x-clip">
      <Navbar onScrollTo={handleScrollTo} />

      <main id="main-content" className="flex-1">
        <Hero onScrollTo={handleScrollTo} />
        <ScaleFacilitiesDeal id="services" />
        <CaseStudyHorizontal onOpenWhatsApp={() => setWhatsAppOpen(true)} />
        <PortfolioGrid onScrollTo={handleScrollTo} />
        <Founder />
        <ParallaxCTA onOpenWhatsApp={() => setWhatsAppOpen(true)} />
      </main>

      <Footer
        onScrollTo={handleScrollTo}
        onOpenWhatsApp={() => setWhatsAppOpen(true)}
      />

      <WhatsAppWidget
        isOpen={whatsAppOpen}
        onToggle={(next) => setWhatsAppOpen(next)}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScaleStudio />
    </BrowserRouter>
  )
}
