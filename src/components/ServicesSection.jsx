import { useEffect, useRef, useState } from 'react'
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

const CARD_ARTWORK = {
  'website-redesign': {
    gradientClass: 'bg-gradient-to-br from-[#0284C7] via-[#1D4ED8] to-[#F59E0B]',
    orbA: 'radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.85), transparent 58%)',
    orbB: 'radial-gradient(circle at 86% 82%, rgba(251, 191, 36, 0.78), transparent 56%)',
    wavePrimary: 'rgba(255, 255, 255, 0.22)',
    waveSecondary: 'rgba(245, 158, 11, 0.34)',
  },
  'custom-software': {
    gradientClass: 'bg-gradient-to-br from-[#059669] via-[#0D9488] to-[#34D399]',
    orbA: 'radial-gradient(circle at 82% 16%, rgba(167, 243, 208, 0.82), transparent 56%)',
    orbB: 'radial-gradient(circle at 18% 82%, rgba(45, 212, 191, 0.75), transparent 60%)',
    wavePrimary: 'rgba(255, 255, 255, 0.2)',
    waveSecondary: 'rgba(110, 231, 183, 0.35)',
  },
  'web-mobile-apps': {
    gradientClass: 'bg-gradient-to-br from-[#4F46E5] via-[#9333EA] to-[#EC4899]',
    orbA: 'radial-gradient(circle at 22% 20%, rgba(192, 132, 252, 0.82), transparent 56%)',
    orbB: 'radial-gradient(circle at 84% 78%, rgba(244, 114, 182, 0.8), transparent 58%)',
    wavePrimary: 'rgba(255, 255, 255, 0.22)',
    waveSecondary: 'rgba(236, 72, 153, 0.34)',
  },
  'wedding-websites': {
    gradientClass: 'bg-gradient-to-br from-[#BE123C] via-[#F43F5E] to-[#FBBF24]',
    orbA: 'radial-gradient(circle at 78% 18%, rgba(253, 230, 138, 0.82), transparent 54%)',
    orbB: 'radial-gradient(circle at 20% 80%, rgba(253, 164, 175, 0.72), transparent 58%)',
    wavePrimary: 'rgba(255, 255, 255, 0.22)',
    waveSecondary: 'rgba(251, 191, 36, 0.36)',
  },
  'booking-dashboards': {
    gradientClass: 'bg-gradient-to-br from-[#1E40AF] via-[#06B6D4] to-[#FB7185]',
    orbA: 'radial-gradient(circle at 20% 24%, rgba(103, 232, 249, 0.82), transparent 55%)',
    orbB: 'radial-gradient(circle at 84% 80%, rgba(251, 113, 133, 0.78), transparent 58%)',
    wavePrimary: 'rgba(255, 255, 255, 0.22)',
    waveSecondary: 'rgba(34, 211, 238, 0.34)',
  },
  'startup-mvp': {
    gradientClass: 'bg-gradient-to-br from-[#312E81] via-[#7C3AED] to-[#F59E0B]',
    orbA: 'radial-gradient(circle at 80% 20%, rgba(252, 211, 77, 0.78), transparent 54%)',
    orbB: 'radial-gradient(circle at 22% 82%, rgba(167, 139, 250, 0.82), transparent 58%)',
    wavePrimary: 'rgba(255, 255, 255, 0.22)',
    waveSecondary: 'rgba(245, 158, 11, 0.34)',
  },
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

function ServiceCardSurface({ service, onSelectService }) {
  const IconComponent = SERVICE_ICONS[service.iconName] || Globe
  const artwork =
    CARD_ARTWORK[service.id] || CARD_ARTWORK['website-redesign']

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-6 text-left">
      {/* Colourful Fluid-Mesh Gradient & Flowing SVG Artwork */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${artwork.gradientClass} transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform`}
      >
        <div
          className="absolute inset-0"
          style={{ background: artwork.orbA }}
        />
        <div
          className="absolute inset-0"
          style={{ background: artwork.orbB }}
        />
        <svg
          viewBox="0 0 320 280"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-90"
        >
          <path
            d="M-20 140 C 55 60, 145 205, 225 110 C 268 62, 305 85, 340 48 L 340 295 L -20 295 Z"
            fill={artwork.wavePrimary}
          />
          <path
            d="M-20 198 C 72 135, 168 242, 260 154 C 292 124, 315 134, 340 112 L 340 295 L -20 295 Z"
            fill={artwork.waveSecondary}
          />
        </svg>
      </div>

      {/* Smooth Readability Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070D19]/92 via-[#070D19]/50 to-black/15"
      />

      {/* Crisp Foreground Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/35 text-[#F2B705] border border-white/25 shadow-sm">
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </span>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-black/35 border border-white/20 text-white text-[11px] font-semibold">
                {service.tag}
              </span>
              <span className="font-mono text-xs font-bold text-[#F2B705] drop-shadow-xs">
                {service.num}
              </span>
            </div>
          </div>

          <h3 className="font-['Archivo_Black'] uppercase text-lg leading-snug tracking-tight text-white mt-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {service.title}
          </h3>

          <p className="text-sm text-white/85 leading-relaxed mt-2">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectService?.(service.enquiryValue)}
            className="cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F2B705] hover:text-white hover:underline underline-offset-4 transition-colors"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="text-[11px] font-mono text-white/65">
            {service.num} / 06
          </span>
        </div>
      </div>
    </div>
  )
}

function TunnelServiceCard({ service, index, smoothProgress, onSelectService }) {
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
      className="group absolute w-[270px] sm:w-[320px] rounded-2xl overflow-hidden ring-1 ring-white/25 hover:ring-white/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-shadow duration-300 will-change-transform"
    >
      <ServiceCardSurface
        service={service}
        onSelectService={onSelectService}
      />
    </motion.article>
  )
}

function DesktopTunnelServices({ id, onSelectService }) {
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
      className="relative h-[280vh] bg-[#0E1F3B] text-white border-b border-white/10"
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center pt-12"
      >
        {/* Architectural Gold Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(242,183,5,0.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,#000_60%,transparent_100%)]"
        />

        {/* Warm Radial Studio Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,183,5,0.10)_0%,rgba(27,58,99,0.35)_45%,transparent_75%)]"
        />

        {/* Concentric Tunnel Depth Ring Guides */}
        <motion.div
          aria-hidden="true"
          style={{ scale: ringScale }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[46vmin] w-[46vmin] rounded-full border border-[#F2B705]/20" />
          <div className="absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-white/15" />
        </motion.div>

        {/* Central Anchor Typography */}
        <motion.div
          style={{ scale: anchorScale, opacity: anchorOpacity }}
          className="pointer-events-none relative z-[5] flex flex-col items-center text-center px-6 select-none"
        >
          <p className="text-xs font-mono uppercase tracking-[0.32em] text-[#F2B705] mb-3">
            WHAT WE ENGINEER · 6 CORE SERVICES
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
            <span className="block text-white">DESIGNED FOR CLARITY.</span>
            <span className="block text-[#F2B705] mt-1">BUILT TO PERFORM.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-[42ch] mt-4 leading-relaxed">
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
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-white/65">
            Scroll to Explore Services
          </span>
          <div className="w-px h-9 bg-gradient-to-b from-[#F2B705] to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

function MobileAndReducedServices({ id, onSelectService }) {
  return (
    <section
      id={id}
      data-snap-section="true"
      className="relative w-full bg-[#0E1F3B] text-white py-16 px-4 sm:px-6 overflow-hidden border-b border-white/10"
    >
      {/* Matching Architectural Dot Grid & Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(242,183,5,0.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_78%_78%_at_50%_30%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,183,5,0.10)_0%,rgba(27,58,99,0.35)_45%,transparent_75%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.28em] text-[#F2B705] mb-3">
            WHAT WE ENGINEER · 6 CORE SERVICES
          </p>
          <h2 className="font-['Archivo_Black'] uppercase text-3xl sm:text-5xl font-extrabold tracking-tight leading-[0.98]">
            <span className="block text-white">DESIGNED FOR CLARITY.</span>
            <span className="block text-[#F2B705] mt-1">BUILT TO PERFORM.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/75 mt-3.5 leading-relaxed">
            Explore our 6 core engineering capabilities—custom-scoped around
            your exact business workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative rounded-2xl overflow-hidden ring-1 ring-white/25 hover:ring-white/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-all duration-500"
            >
              <ServiceCardSurface
                service={service}
                onSelectService={onSelectService}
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
    return <MobileAndReducedServices id={id} onSelectService={handleSelect} />
  }

  return <DesktopTunnelServices id={id} onSelectService={handleSelect} />
}
