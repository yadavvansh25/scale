import { useCallback, useEffect, useRef } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

gsap.registerPlugin(ScrollTrigger)

function ScalePhaseOne() {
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

    return () => {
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

    if (selector === '#work') {
      const heroEl = document.querySelector('#top')
      if (heroEl && lenisRef.current) {
        const expandOffset = Math.round(heroEl.offsetHeight * 0.42)
        lenisRef.current.scrollTo(expandOffset)
        return
      }
      const collageEl = document.querySelector('#collage-showcase')
      collageEl?.scrollIntoView({ behavior: 'auto', block: 'center' })
      return
    }

    const target = document.querySelector(selector)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -96 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      <Navbar onScrollTo={handleScrollTo} />
      <main id="main-content" className="flex-1">
        <Hero onScrollTo={handleScrollTo} />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScalePhaseOne />
    </BrowserRouter>
  )
}
