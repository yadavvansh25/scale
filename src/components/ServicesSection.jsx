import { useEffect, useId, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowRight,
  CalendarCheck,
  Globe,
  HeartHandshake,
  Rocket,
  Settings2,
  Smartphone,
} from 'lucide-react'
import { CORE_SERVICES } from '../data/siteData'

const SERVICE_ICONS = {
  Globe,
  Settings2,
  Smartphone,
  HeartHandshake,
  CalendarCheck,
  Rocket,
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const FAR_Z = -1600
const NEAR_Z = 480

function useCameraParallax(enabled) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.6 })
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.6 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5])
  const panX = useTransform(smoothX, [-0.5, 0.5], [-24, 24])
  const panY = useTransform(smoothY, [-0.5, 0.5], [-16, 16])

  const handlePointerMove = (e) => {
    if (!enabled) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(Math.max(-0.5, Math.min(0.5, nx)))
    rawY.set(Math.max(-0.5, Math.min(0.5, ny)))
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return {
    rotateX,
    rotateY,
    panX,
    panY,
    handlePointerMove,
    handlePointerLeave,
  }
}

function getSpiralCoordinates(index) {
  const theta = index * GOLDEN_ANGLE + 0.45
  const radiusX = 325 + (index % 2) * 55
  const radiusY = 165 + ((index + 1) % 2) * 25
  return {
    x: Math.round(Math.cos(theta) * radiusX),
    y: Math.round(Math.sin(theta) * radiusY),
  }
}

function CrimsonPaperBackdrop() {
  const filterId = useId()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#7F1D1D]"
    >
      {/* Local Crumpled Red Paper Image (scaled 110% so any edge watermark is cleanly cropped) */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 opacity-90"
        style={{ backgroundImage: "url('/red-paper-bg.jpg')" }}
      />

      {/* Procedural Wrinkled Paper Fold & Crease Texture (Always Razor-Sharp at 60fps) */}
      <svg className="absolute inset-0 w-full h-full opacity-45 mix-blend-multiply">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="5"
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            lightingColor="#fff4e6"
            surfaceScale="2.4"
          >
            <feDistantLight azimuth="45" elevation="58" />
          </feDiffuseLighting>
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {/* Soft-Light Paper Grain Lift */}
      <div
        className="absolute inset-0 opacity-45 mix-blend-soft-light"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 228, 200, 0.35) 0%, rgba(153, 27, 27, 0.15) 60%, rgba(45, 4, 8, 0.4) 100%)',
        }}
      />

      {/* Edge Atmospheric Vignette for 3D Tunnel Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(45,4,8,0.55)_100%)]" />
    </div>
  )
}

function ServiceCardSurface({ service, onSelectService, onNavigate }) {
  const IconComponent = SERVICE_ICONS[service.iconName] || Globe

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-6 text-left bg-[#FAF6F0] text-[#2A150B]">
      {/* Subtle Paper Sheen Accent along Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2A150B] via-[#B91C1C] to-[#FFE047]"
      />

      {/* Crisp Foreground Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between gap-2.5">
            <span className="inline-flex items-center justify-center bg-[#2A150B] text-[#FFE047] rounded-xl p-2.5 shadow-xs">
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </span>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#F3E5C8] text-[#6B3A10] text-[11px] font-semibold">
                {service.tag}
              </span>
              <span className="font-mono text-xs font-bold text-[#B91C1C]">
                {service.num}
              </span>
            </div>
          </div>

          <h3 className="font-['Archivo_Black'] uppercase text-lg leading-snug tracking-tight text-[#241108] font-extrabold mt-5">
            {service.title}
          </h3>

          <p className="text-sm text-[#4A2C1D] font-medium leading-relaxed mt-2">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E6D5B8] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectService?.(service.enquiryValue)}
            className="cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2A150B] text-[#FFE047] text-[11px] font-bold tracking-wide hover:bg-[#B91C1C] hover:text-white transition-colors shadow-xs whitespace-nowrap"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <a
            href={`/services/${service.slug}`}
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.(`/services/${service.slug}`)
            }}
            className="min-h-[44px] inline-flex items-center gap-1 text-[11px] font-bold text-[#2A150B] hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            <span>View Full Details</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}

function TunnelServiceCard({
  service,
  index,
  smoothProgress,
  onSelectService,
  onNavigate,
}) {
  const { x, y } = getSpiralCoordinates(index)

  // Stagger 6 cards evenly across [0, 1] so Card 01 enters near start and Card 06 exits near 1
  const flightStart = index * 0.11 - 0.08
  const flightSpan = 0.52

  const localProgress = useTransform(smoothProgress, (p) => {
    const raw = (p - flightStart) / flightSpan
    return Math.max(0, Math.min(1, raw))
  })

  const z = useTransform(localProgress, [0, 1], [FAR_Z, NEAR_Z])
  const scale = useTransform(localProgress, [0, 0.45, 0.85, 1], [0.68, 0.94, 1.06, 1.15])
  const opacity = useTransform(
    localProgress,
    [0, 0.14, 0.28, 0.78, 0.93, 1],
    [0, 0.45, 1, 1, 0.4, 0]
  )
  const zIndex = useTransform(localProgress, (v) => 10 + Math.round(v * 100))
  const pointerEvents = useTransform(localProgress, (v) =>
    v >= 0.15 && v <= 0.88 ? 'auto' : 'none'
  )

  return (
    <motion.article
      style={{
        x,
        y,
        z,
        scale,
        opacity,
        zIndex,
        pointerEvents,
        transformStyle: 'preserve-3d',
      }}
      className="group absolute w-[270px] sm:w-[320px] bg-[#FAF6F0] text-[#2A150B] rounded-2xl overflow-hidden border-2 border-[#E6D5B8] shadow-[0_28px_65px_-12px_rgba(28,2,5,0.88)] hover:border-[#FFE047] hover:shadow-[0_32px_75px_-10px_rgba(255,224,71,0.35)] transition-[box-shadow,border-color] duration-300 will-change-transform"
    >
      <ServiceCardSurface
        service={service}
        onSelectService={onSelectService}
        onNavigate={onNavigate}
      />
    </motion.article>
  )
}

function DesktopTunnelServices({ id, onSelectService, onNavigate }) {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.0005,
  })

  const { rotateX, rotateY, panX, panY, handlePointerMove, handlePointerLeave } =
    useCameraParallax(true)

  const anchorScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 0.94, 0.86])
  const anchorOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0.92, 0.18])
  const ringScale = useTransform(smoothProgress, [0, 1], [1, 1.24])
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0])

  return (
    <section
      id={id}
      ref={sectionRef}
      data-snap-section="true"
      data-snap-hold="true"
      className="relative h-[280vh] bg-[#991B1B] text-[#FFFBF5] border-b border-white/15"
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center pt-12"
      >
        <CrimsonPaperBackdrop />

        {/* Concentric Tunnel Depth Ring Guides */}
        <motion.div
          aria-hidden="true"
          style={{ scale: ringScale }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[46vmin] w-[46vmin] rounded-full border border-[#FDE68A]/25" />
          <div className="absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-white/20" />
        </motion.div>

        {/* Central Anchor Typography with Readability Backdrop Halo */}
        <motion.div
          style={{ scale: anchorScale, opacity: anchorOpacity }}
          className="pointer-events-none relative z-[5] flex flex-col items-center text-center bg-[radial-gradient(circle_at_center,rgba(28,3,6,0.72)_0%,rgba(28,3,6,0.35)_45%,transparent_72%)] px-8 py-10 rounded-3xl select-none"
        >
          <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1F0407]/90 border border-[#FFE047]/60 text-[#FFE047] text-[11px] font-mono uppercase tracking-[0.26em] shadow-lg mb-4">
            WHAT WE ENGINEER · 6 CORE SERVICES
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
            <span className="block text-[#FFFFFF] drop-shadow-[0_4px_20px_rgba(20,2,4,0.9)]">
              DESIGNED FOR CLARITY.
            </span>
            <span className="block text-[#FFE047] drop-shadow-[0_4px_20px_rgba(20,2,4,0.9)] mt-1">
              BUILT TO PERFORM.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#FFFDF9] font-normal max-w-[42ch] mt-4 leading-relaxed drop-shadow-[0_2px_10px_rgba(20,2,4,0.85)]">
            Scroll to fly through our 6 core engineering capabilities—custom-scoped
            around your business workflow.
          </p>
        </motion.div>

        {/* 3D Z-Space Perspective Corridor */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              x: panX,
              y: panY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {CORE_SERVICES.map((service, index) => (
              <TunnelServiceCard
                key={service.id}
                service={service}
                index={index}
                smoothProgress={smoothProgress}
                onSelectService={onSelectService}
                onNavigate={onNavigate}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-none absolute bottom-6 inset-x-0 z-10 flex flex-col items-center gap-2.5"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#FFE047] drop-shadow-[0_2px_10px_rgba(20,2,4,0.85)]">
            Scroll to Explore Services
          </span>
          <div className="w-px h-9 bg-gradient-to-b from-[#FFE047] to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

function MobileAndReducedServices({ id, onSelectService, onNavigate }) {
  return (
    <section
      id={id}
      data-snap-section="true"
      className="relative w-full bg-[#991B1B] text-[#FFFDF9] py-16 px-4 sm:px-6 overflow-hidden border-b border-white/15"
    >
      <CrimsonPaperBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 bg-[radial-gradient(circle_at_center,rgba(28,3,6,0.72)_0%,rgba(28,3,6,0.35)_48%,transparent_76%)] px-4 py-7 rounded-3xl">
          <p className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1F0407]/90 border border-[#FFE047]/60 text-[#FFE047] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.24em] shadow-lg mb-4">
            WHAT WE ENGINEER · 6 CORE SERVICES
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-3xl sm:text-5xl font-extrabold tracking-tight leading-[0.98]">
            <span className="block text-[#FFFFFF] drop-shadow-[0_4px_20px_rgba(20,2,4,0.9)]">
              DESIGNED FOR CLARITY.
            </span>
            <span className="block text-[#FFE047] drop-shadow-[0_4px_20px_rgba(20,2,4,0.9)] mt-1">
              BUILT TO PERFORM.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#FFFDF9] font-normal mt-3.5 leading-relaxed drop-shadow-[0_2px_10px_rgba(20,2,4,0.85)]">
            Explore our 6 core engineering capabilities—custom-scoped around
            your exact business workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative bg-[#FAF6F0] text-[#2A150B] rounded-2xl overflow-hidden border-2 border-[#E6D5B8] shadow-[0_28px_65px_-12px_rgba(28,2,5,0.88)] hover:border-[#FFE047] hover:shadow-[0_32px_75px_-10px_rgba(255,224,71,0.35)] transition-all duration-300"
            >
              <ServiceCardSurface
                service={service}
                onSelectService={onSelectService}
                onNavigate={onNavigate}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ServicesSection({
  id = 'services',
  onRequestQuote,
  onSelectService,
  onNavigate,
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

  const handleSelect = onSelectService || onRequestQuote

  if (!isDesktop || shouldReduceMotion) {
    return (
      <MobileAndReducedServices
        id={id}
        onSelectService={handleSelect}
        onNavigate={onNavigate}
      />
    )
  }

  return (
    <DesktopTunnelServices
      id={id}
      onSelectService={handleSelect}
      onNavigate={onNavigate}
    />
  )
}
