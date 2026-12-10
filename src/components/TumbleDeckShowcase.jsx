import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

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
    const z = -rel * 24
    const y = -rel * 6
    const scale = Math.max(0.78, 1 - rel * 0.03)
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
  const y = floorDepth * 6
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
    aspect: _aspect = 16 / 9,
    onActiveChange,
    onInspectActive,
    topSlot,
    bottomSlot,
    className,
  },
  ref
) {
  const wrapperRef = useRef(null)
  const stageRef = useRef(null)

  const progressRef = useRef(0)
  const targetRef = useRef(0)
  const scrollBaseRef = useRef(0)
  const manualOffsetRef = useRef(0)
  const dragRef = useRef(null)
  const touchSwipeRef = useRef(null)
  const lastClickDraggedRef = useRef(false)
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  )

  useEffect(() => {
    const syncViewport = () => {
      setIsMobileViewport(window.innerWidth < 768)
    }
    window.addEventListener('resize', syncViewport, { passive: true })
    return () => window.removeEventListener('resize', syncViewport)
  }, [])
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

  // Step deck forward/backward cleanly from Prev/Next, click, or arrow keys
  const stepBy = useCallback(
    (delta) => {
      if (len <= 0) return
      const nextTarget = Math.round(targetRef.current) + delta
      targetRef.current = nextTarget
      manualOffsetRef.current = nextTarget - scrollBaseRef.current

      if (reducedMotion) {
        progressRef.current = nextTarget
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

  // GSAP ScrollTrigger scrub on >= 768px; unpinned swipe/tap on mobile (< 768px)
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper || len <= 1 || reducedMotion) {
      const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(raf)
    }

    const maxIndex = Math.max(1, len - 1)
    let lastProgress = -1

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: wrapper,
          start: () => (window.innerWidth < 640 ? 'top 64px' : 'top 72px'),
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          refreshPriority: 3,
          onUpdate: (self) => {
            const p = self.progress
            if (Math.abs(p - lastProgress) < 0.0001) return
            lastProgress = p

            const scrollTarget = p * maxIndex
            scrollBaseRef.current = scrollTarget

            // At start or end boundaries, release manual offset so scroll stays true
            if (p <= 0.005 || p >= 0.995) {
              manualOffsetRef.current = 0
            }

            if (!dragRef.current) {
              targetRef.current = scrollTarget + manualOffsetRef.current
            }
          },
        })
      }, wrapperRef)

      return () => ctx.revert()
    })

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(raf)
      mm.revert()
    }
  }, [len, reducedMotion])

  // Snappy gsap.ticker damping (1 - Math.exp(-dt * 12)) with tight 5e-3 snap threshold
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

    const tick = (_time, deltaTimeMs) => {
      if (!dragRef.current) {
        const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
        const damping = reducedMotion ? 1 : 1 - Math.exp(-dt * 12)
        const diff = targetRef.current - progressRef.current
        if (Math.abs(diff) > 5e-3) {
          progressRef.current += diff * damping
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

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return
    if (e.button !== 0 && e.pointerType === 'mouse') return
    if (
      e.target instanceof Element &&
      e.target.closest('a, button, input, select, textarea, [data-no-drag]')
    ) {
      return
    }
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
    // Brisk 160px drag distance per card
    const scrollPerCard = 160
    const next = dragRef.current.startProgress - primaryDelta / scrollPerCard
    progressRef.current = next
    targetRef.current = next
    manualOffsetRef.current = next - scrollBaseRef.current
  }

  const handlePointerUp = () => {
    if (!dragRef.current) return
    dragRef.current = null
    const snapped = Math.round(progressRef.current)
    targetRef.current = snapped
    manualOffsetRef.current = snapped - scrollBaseRef.current
  }

  const handleTouchStart = (e) => {
    if (
      e.target instanceof Element &&
      e.target.closest('a, button, input, select, textarea, [data-no-drag]')
    ) {
      touchSwipeRef.current = null
      return
    }
    const touch = e.touches[0]
    if (!touch) return
    touchSwipeRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    }
  }

  const handleTouchEnd = (e) => {
    if (!touchSwipeRef.current) return
    const touch = e.changedTouches[0]
    if (!touch) {
      touchSwipeRef.current = null
      return
    }
    const dx = touch.clientX - touchSwipeRef.current.x
    const dy = touch.clientY - touchSwipeRef.current.y
    touchSwipeRef.current = null

    // Clean horizontal swipe threshold (40px) without interfering with vertical scroll
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      lastClickDraggedRef.current = true
      stepBy(dx < 0 ? 1 : -1)
    } else {
      lastClickDraggedRef.current = false
    }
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

  const runwayFactor =
    len <= 1 ? 1 : Math.min(2.6, Math.max(1.8, 1.3 + len * 0.12))

  const isUnpinnedStage = reducedMotion || isMobileViewport

  return (
    <div
      ref={wrapperRef}
      data-snap-hold={isUnpinnedStage ? undefined : 'true'}
      style={{
        height: isUnpinnedStage ? 'auto' : `calc(${runwayFactor} * 100svh)`,
        '--color-background': '#FAF8F5',
        '--color-foreground': '#1B3A63',
        '--color-primary': '#B8252A',
      }}
      className={cn('relative z-20 w-full', className)}
    >
      {/* Full-Screen Sticky Stage on Desktop/Tablet; Clean Unpinned Swipe Stage on Mobile */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="interactive 3D card deck"
        aria-label="Interactive 3D project showcase deck. Scroll, drag, swipe, click, or use arrow keys to flip cards."
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(
          'w-full bg-[#FAF8F5] overflow-hidden flex flex-col justify-start items-center select-none touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A63] focus-visible:ring-inset md:cursor-grab md:active:cursor-grabbing',
          isUnpinnedStage
            ? 'py-6 px-4'
            : 'sticky top-16 sm:top-[72px] h-[calc(100svh-4rem)] sm:h-[calc(100svh-72px)] px-4 sm:px-8 pt-2 sm:pt-3 pb-4'
        )}
      >
        <div className="w-full flex flex-col items-center justify-start">
          {topSlot && (
            <div className="pointer-events-auto relative z-50 w-[92vw] max-w-[760px] lg:w-[min(86vw,760px,calc(52svh*1.7778))] mx-auto shrink-0 mb-3 sm:mb-4">
              {topSlot}
            </div>
          )}

          {/* Center 3D Perspective Deck (isolated z-10 so card zIndex never overlaps HUD controls) */}
          <div
            className="relative z-10 flex items-center justify-center w-full pt-2 sm:pt-3"
            style={{
              perspective: '1600px',
              perspectiveOrigin: '50% 48%',
            }}
          >
            <div className="relative [transform-style:preserve-3d] w-full max-w-[760px] aspect-video lg:h-auto lg:w-[min(86vw,760px,calc(52svh*1.7778))] lg:aspect-video">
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
                  className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(27,58,99,0.22)] ring-1 ring-[#1B3A63]/15 will-change-transform bg-[#F2EFE9]"
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading={Math.abs(virtualIndex - renderBase) <= 2 ? 'eager' : 'lazy'}
                    decoding="async"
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
          </div>

          {/* Frameless Bottom HUD Slot Aligned Flush to Cover Card Width with Clean Separation */}
          <div className="pointer-events-auto relative z-50 w-[92vw] max-w-[760px] lg:w-[min(86vw,760px,calc(52svh*1.7778))] mx-auto shrink-0 mt-6 sm:mt-9 lg:mt-11">
            {bottomSlot}
          </div>
        </div>
      </div>
    </div>
  )
})

export default TumbleDeckShowcase
