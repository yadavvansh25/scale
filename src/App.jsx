import { useCallback, useEffect, useRef } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScaleFacilitiesDeal from './components/ScaleFacilitiesDeal'
import CaseStudyHorizontal from './components/CaseStudyHorizontal'
import PortfolioGrid from './components/PortfolioGrid'
import { buildWhatsAppUrl } from './lib/utils'

gsap.registerPlugin(ScrollTrigger)

function ScaleStudio() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      return undefined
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

  const whatsAppUrl = buildWhatsAppUrl(
    'Hi SCALE team, I would like to discuss a project for my business.'
  )

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B3A63] flex flex-col overflow-x-clip">
      <Navbar onScrollTo={handleScrollTo} />

      <main id="main-content" className="flex-1">
        <Hero onScrollTo={handleScrollTo} />
        <ScaleFacilitiesDeal id="services" />
        <CaseStudyHorizontal />
        <PortfolioGrid />
      </main>

      {/* Fixed Bottom-Right Floating WhatsApp Button */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SCALE on WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-[#1B3A63] hover:bg-[#132B4A] text-white w-12 h-12 rounded-xl shadow-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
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
