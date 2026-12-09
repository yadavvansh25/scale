import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import gsap from 'gsap'
import { cn } from '../lib/utils'

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function wrap(n, len) {
  if (len <= 0) return 0
  return ((n % len) + len) % len
}

/**
 * Gravity ease-in drop from upright (0deg) to flat on floor (-90deg)
 * with a gentle floor rebound and settle.
 */
function fallAngle(t) {
  const c = clamp01(t)
  if (c <= 0) return 0
  if (c >= 1) return -90

  const dropEnd = 0.78
  if (c <= dropEnd) {
    const u = c / dropEnd
    return -90 * Math.pow(u, 1.85)
  }

  const b = (c - dropEnd) / (1 - dropEnd)
  const bounce = 6.5 * Math.sin(b * Math.PI) * (1 - b * 0.55)
  return -90 + bounce
}

function deckAdvance(progress, virtualIndex) {
  return virtualIndex - progress
}

function cardPose(rel, depth) {
  if (rel >= 0) {
    const z = -rel * 26
    const y = -rel * 11
    const scale = Math.max(0.74, 1 - rel * 0.034)
    const shade = clamp01(rel / (depth + 1)) * 0.42
    const opacity = rel > depth ? clamp01(1 - (rel - depth)) : 1
    const zIndex = Math.round(100 - rel * 10)
    return {
      x: 0,
      y,
      z,
      rotateX: 0,
      scale,
      shade,
      opacity,
      zIndex,
    }
  }

  const fallT = clamp01(-rel)
  const rotateX = fallAngle(fallT)
  const floorDepth = Math.max(0, -rel - 1)
  const y = floorDepth * 5
  const z = floorDepth * -16
  const scale = Math.max(0.86, 1 - floorDepth * 0.03)
  const shade = clamp01(0.08 + fallT * 0.26 + floorDepth * 0.24)
  const opacity = rel < -2.1 ? clamp01(1 - (-rel - 2.1) * 1.15) : 1
  const zIndex = Math.round(120 + rel * 10)

  return {
    x: 0,
    y,
    z,
    rotateX,
    scale,
    shade,
    opacity,
    zIndex,
  }
}

const TumbleDeckShowcase = forwardRef(function TumbleDeckShowcase(
  {
    cards = [],
    depth = 5,
    aspect = 16 / 9,
    onActiveChange,
    onInspectActive,
    className,
  },
  ref
) {
  const containerRef = useRef(null)
  const stageRef = useRef(null)

  const progressRef = useRef(0)
  const targetRef = useRef(0)
  const dragRef = useRef(null)
  const lastClickDraggedRef = useRef(false)
  const activeEmitRef = useRef(0)

  const [renderBase, setRenderBase] = useState(0)
  const slotRefs = useRef(new Map())
  const [reducedMotion, setReducedMotion] = useState(false)

  const len = cards.length
  const pool = depth + 5

  // Sync reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  // Allow external Prev/Next HUD buttons to drive targetRef smoothly
  const stepBy = useCallback(
    (delta) => {
      if (len <= 0) return
      targetRef.current = Math.round(targetRef.current) + delta
      if (reducedMotion) {
        progressRef.current = targetRef.current
        const nextActive = wrap(Math.round(progressRef.current), len)
        setRenderBase(Math.floor(progressRef.current))
        if (nextActive !== activeEmitRef.current) {
          activeEmitRef.current = nextActive
          onActiveChange?.(nextActive)
        }
      }
    },
    [len, onActiveChange, reducedMotion]
  )

  useImperativeHandle(
    ref,
    () => ({
      next: () => stepBy(1),
      prev: () => stepBy(-1),
    }),
    [stepBy]
  )

  // Continuous gsap.ticker loop for buttery 60fps settling & 3D pose updates
  useEffect(() => {
    if (len <= 0) return undefined

    let lastBase = Math.floor(progressRef.current)

    const applyPoses = () => {
      const p = progressRef.current
      const base = Math.floor(p)

      if (base !== lastBase) {
        lastBase = base
        setRenderBase(base)
      }

      const activeIdx = wrap(Math.round(p), len)
      if (activeIdx !== activeEmitRef.current) {
        activeEmitRef.current = activeIdx
        onActiveChange?.(activeIdx)
      }

      for (let k = -3; k <= depth + 1; k++) {
        const virtualIndex = base + k
        const poolSlot = wrap(virtualIndex, pool)
        const el = slotRefs.current.get(poolSlot)
        if (!el) continue

        const rel = deckAdvance(p, virtualIndex)
        const pose = cardPose(rel, depth)

        el.style.opacity = pose.opacity.toFixed(3)
        el.style.zIndex = String(pose.zIndex)
        el.style.transform = `translate3d(${pose.x}px, ${pose.y.toFixed(2)}px, ${pose.z.toFixed(2)}px) scale(${pose.scale.toFixed(4)}) rotateX(${pose.rotateX.toFixed(2)}deg)`
        el.style.setProperty('--td-shade', pose.shade.toFixed(3))
      }
    }

    const tick = () => {
      if (!dragRef.current) {
        const diff = targetRef.current - progressRef.current
        if (Math.abs(diff) > 0.0008) {
          progressRef.current += diff * (reducedMotion ? 1 : 0.14)
        } else {
          progressRef.current = targetRef.current
        }
      }
      applyPoses()
    }

    applyPoses()
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [depth, len, onActiveChange, pool, reducedMotion])

  // Wheel scrubbing with Lenis boundary release (never traps page scroll at ends)
  useEffect(() => {
    const el = containerRef.current
    if (!el || len <= 1) return undefined

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(delta) < 1) return

      const currentTarget = targetRef.current
      const cycleBase = Math.floor((currentTarget + 0.001) / len) * len
      const cycleEnd = cycleBase + (len - 1)
      const scrollingDown = delta > 0
      const canFlipForward = scrollingDown && currentTarget < cycleEnd - 0.01
      const canFlipBackward = !scrollingDown && currentTarget > cycleBase + 0.01

      if (canFlipForward || canFlipBackward) {
        e.preventDefault()
        const next = currentTarget + delta * 0.0032
        targetRef.current = Math.max(cycleBase, Math.min(cycleEnd, next))
      }
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [len])

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    lastClickDraggedRef.current = false
    dragRef.current = {
      pointerType: e.pointerType,
      startY: e.clientY,
      startX: e.clientX,
      startProgress: progressRef.current,
    }
    if (e.pointerType !== 'touch') {
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current) return
    const dy = e.clientY - dragRef.current.startY
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dy) > 6 || Math.abs(dx) > 6) {
      lastClickDraggedRef.current = true
    }
    const primaryDelta =
      dragRef.current.pointerType === 'touch'
        ? dx
        : Math.abs(dy) >= Math.abs(dx)
          ? dy
          : dx
    const next = dragRef.current.startProgress - primaryDelta / 160
    progressRef.current = next
    targetRef.current = next
  }

  const handlePointerUp = () => {
    if (!dragRef.current) return
    dragRef.current = null
    // Settle onto nearest whole card
    targetRef.current = Math.round(progressRef.current)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault()
      stepBy(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      stepBy(-1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      onInspectActive?.()
    }
  }

  const handleCardClick = (virtualIndex) => {
    if (lastClickDraggedRef.current) return
    if (virtualIndex === Math.round(progressRef.current)) {
      stepBy(1)
    }
  }

  const slots = []
  if (len > 0) {
    for (let k = -3; k <= depth + 1; k++) {
      const virtualIndex = renderBase + k
      const poolSlot = wrap(virtualIndex, pool)
      const cardIndex = wrap(virtualIndex, len)
      const card = cards[cardIndex]

      slots.push({
        poolSlot,
        card,
        virtualIndex,
      })
    }
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="interactive 3D card deck"
      aria-label="Interactive 3D project showcase deck. Use arrow keys or space to flip cards, or press Enter to inspect."
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        '--color-background': '#FAF8F5',
        '--color-foreground': '#1B3A63',
        '--color-primary': '#B8252A',
      }}
      className={cn(
        'relative w-full select-none touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A63] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F5] rounded-3xl cursor-grab active:cursor-grabbing',
        className
      )}
    >
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto w-full h-[410px] sm:h-[490px] lg:h-[550px] flex items-center justify-center overflow-hidden rounded-3xl border border-[#E5DFD3] bg-[#F3EFE6]/75"
        style={{
          perspective: '1400px',
          perspectiveOrigin: '50% 44%',
        }}
      >
        {/* Subtle Editorial Floor Shadow & Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E5DFD3]/70 via-[#E5DFD3]/20 to-transparent"
        />

        {/* Deck Stack Anchor (sized for 16:9 landscape covers) */}
        <div
          style={{ aspectRatio: String(aspect) }}
          className="relative w-[290px] sm:w-[460px] lg:w-[580px] -mt-6 sm:-mt-8 [transform-style:preserve-3d]"
        >
          {slots.map(({ poolSlot, card, virtualIndex }) => (
            <div
              key={poolSlot}
              ref={(node) => {
                if (node) slotRefs.current.set(poolSlot, node)
                else slotRefs.current.delete(poolSlot)
              }}
              onClick={() => handleCardClick(virtualIndex)}
              style={{
                transformOrigin: '50% 100%',
                backfaceVisibility: 'hidden',
                '--td-shade': '0',
              }}
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_24px_48px_rgba(27,58,99,0.22)] ring-1 ring-[#1B3A63]/15 will-change-transform bg-[#1B3A63]"
            >
              <img
                src={card.src}
                alt={card.alt}
                draggable={false}
                className="w-full h-full object-cover block pointer-events-none select-none"
              />

              {/* Dynamic --td-shade Atmospheric Depth & Floor Shadow Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#0E1F3A]"
                style={{ opacity: 'var(--td-shade, 0)' }}
              />
            </div>
          ))}
        </div>

        {/* Subtle Top-Right Interaction Hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 hidden sm:inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-[#E5DFD3] px-3 py-1.5 text-[11px] font-semibold text-[#1B3A63] shadow-2xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B8252A]" />
          Drag, scroll, click or use ← → keys
        </div>
      </div>
    </div>
  )
})

export default TumbleDeckShowcase
