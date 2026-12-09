import { useEffect, useRef, useState } from 'react'
import createGlobe from 'cobe'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GLOBAL_REGIONS } from '../data/siteData'
import { cn } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

const INDIA_HUB = [23.2599, 77.4126]

// Compute cobe phi angle so a target [lat, lng] rotates smoothly to front-center
function lngToPhi(lng) {
  return ((270 - lng) * Math.PI) / 180
}

export default function GlobalReach() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const globeWrapRef = useRef(null)
  const canvasRef = useRef(null)

  const [activeRegionId, setActiveRegionId] = useState('in')
  const [isDragging, setIsDragging] = useState(false)

  const phiRef = useRef(lngToPhi(77.4126))
  const thetaRef = useRef(0.24)
  const targetPhiRef = useRef(null)
  const pointerDownRef = useRef(null)
  const velocityXRef = useRef(0)

  // GSAP ScrollTrigger entrance animation
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Interactive WebGL 3D Earth Globe via cobe v2
  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = globeWrapRef.current
    if (!canvas || !wrap) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let currentWidth = wrap.offsetWidth || 460
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const markers = [
      { location: [23.2599, 77.4126], size: 0.09, color: [0.72, 0.15, 0.16] }, // Bhopal, India
      { location: [19.076, 72.8777], size: 0.07, color: [0.72, 0.15, 0.16] }, // Mumbai, India
      { location: [37.7749, -122.4194], size: 0.07, color: [0.11, 0.23, 0.39] }, // USA
      { location: [51.5072, -0.1276], size: 0.07, color: [0.11, 0.23, 0.39] }, // UK
      { location: [25.2048, 55.2708], size: 0.07, color: [0.72, 0.15, 0.16] }, // UAE
      { location: [53.3498, -6.2603], size: 0.06, color: [0.11, 0.23, 0.39] }, // Ireland
      { location: [1.3521, 103.8198], size: 0.07, color: [0.72, 0.15, 0.16] }, // Singapore
    ]

    const arcs = [
      { from: INDIA_HUB, to: [37.7749, -122.4194] },
      { from: INDIA_HUB, to: [51.5072, -0.1276] },
      { from: INDIA_HUB, to: [25.2048, 55.2708] },
      { from: INDIA_HUB, to: [53.3498, -6.2603] },
      { from: INDIA_HUB, to: [1.3521, 103.8198] },
    ]

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: currentWidth,
      height: currentWidth,
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: 0,
      diffuse: 1.2,
      scale: 1.04,
      mapSamples: 16000,
      mapBrightness: 6,
      mapBaseBrightness: 0.02,
      baseColor: [0.96, 0.95, 0.93],
      markerColor: [0.72, 0.15, 0.16],
      glowColor: [0.91, 0.88, 0.84],
      arcColor: [0.11, 0.23, 0.39],
      arcWidth: 0.45,
      arcHeight: 0.22,
      markerElevation: 0.03,
      markers,
      arcs,
    })

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = Math.round(entry.contentRect.width)
        if (nextWidth > 0 && nextWidth !== currentWidth) {
          currentWidth = nextWidth
        }
      }
    })
    resizeObserver.observe(wrap)

    let rafId = 0
    const tick = () => {
      if (targetPhiRef.current !== null) {
        const delta = targetPhiRef.current - phiRef.current
        phiRef.current += delta * 0.08
        if (Math.abs(delta) < 0.002) {
          targetPhiRef.current = null
        }
      } else if (!pointerDownRef.current) {
        if (Math.abs(velocityXRef.current) > 0.0002) {
          phiRef.current += velocityXRef.current
          velocityXRef.current *= 0.92
        } else if (!prefersReducedMotion) {
          phiRef.current += 0.004
        }
      }

      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
        width: currentWidth,
        height: currentWidth,
      })
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      globe.destroy()
    }
  }, [])

  const handlePointerDown = (e) => {
    targetPhiRef.current = null
    velocityXRef.current = 0
    pointerDownRef.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    if (!pointerDownRef.current) return
    const dx = e.clientX - pointerDownRef.current.x
    const dy = e.clientY - pointerDownRef.current.y
    pointerDownRef.current = { x: e.clientX, y: e.clientY }

    const deltaPhi = dx * 0.0075
    phiRef.current += deltaPhi
    velocityXRef.current = deltaPhi * 0.65
    thetaRef.current = Math.max(-0.55, Math.min(0.65, thetaRef.current + dy * 0.0045))
  }

  const handlePointerUp = () => {
    pointerDownRef.current = null
    setIsDragging(false)
  }

  const handleRegionSelect = (region) => {
    setActiveRegionId(region.id)
    velocityXRef.current = 0
    targetPhiRef.current = lngToPhi(region.coords[1])
  }

  return (
    <section
      id="global-reach"
      ref={sectionRef}
      className="bg-[#FAF8F5] py-20 sm:py-24 border-b border-[#1B3A63]/10 overflow-hidden"
    >
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8252A]">
            GLOBAL ENGINEERING STANDARDS
          </p>

          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.08] tracking-tight">
            BUILT IN INDIA.
            <br />
            WORKING <span className="text-[#B8252A]">WORLDWIDE.</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-md leading-relaxed">
            From local clinics and hospitality brands in India to fast-growing
            startups globally — we engineer fast, reliable software that scales
            anywhere.
          </p>

          {/* 6 Region / Client Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 max-w-xl">
            {GLOBAL_REGIONS.map((region) => {
              const isActive = region.id === activeRegionId
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => handleRegionSelect(region)}
                  className={cn(
                    'cursor-pointer bg-white border rounded-lg px-4 py-2.5 shadow-sm flex items-center gap-2 font-medium text-sm text-[#1B3A63] transition-all duration-200 hover:-translate-y-0.5',
                    isActive
                      ? 'border-[#1B3A63] ring-1 ring-[#1B3A63]/20'
                      : 'border-slate-200 hover:border-[#1B3A63]/40'
                  )}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {region.flag}
                  </span>
                  <span className="truncate">{region.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Interactive 3D Globe */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <div
            ref={globeWrapRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              'relative w-full max-w-[480px] aspect-square touch-none select-none',
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            )}
          >
            {/* Soft warm backdrop halo behind globe */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#1B3A63]/8 via-transparent to-transparent"
              aria-hidden="true"
            />
            <canvas
              ref={canvasRef}
              aria-label="Interactive 3D globe showing SCALE engineering presence across India, United States, United Kingdom, UAE, Ireland, and Singapore"
              className="w-full h-full block"
            />
          </div>
          <p className="text-xs font-medium text-slate-500 mt-2">
            Drag to rotate globe · Select a region to focus
          </p>
        </div>
      </div>
    </section>
  )
}
