import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils'

const SEG = 24
const HALF = 12

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

/**
 * Recursive nested strip tree for one half of the card.
 * Strips on the right half (indices 12..23) hinge from their left edge (`origin-left`).
 * Strips on the left half (indices 11..0) hinge from their right edge (`origin-right`).
 */
function NestedStrip({
  index,
  direction,
  remaining,
  cardContent,
  tint,
  tintInk,
  radius,
  cardKey,
}) {
  const isRight = direction === 'right'
  const isRootStrip =
    (isRight && index === HALF) || (!isRight && index === HALF - 1)
  const stripWidthPct = isRootStrip ? 100 / SEG : 100

  const clipLeft = (index / SEG) * 100
  const clipRight = ((SEG - 1 - index) / SEG) * 100

  const clipPath = `inset(-1px calc(${clipRight.toFixed(4)}% - 1px) -1px calc(${clipLeft.toFixed(4)}% - 1px))`

  const nextIndex = isRight ? index + 1 : index - 1
  const edgeShadeVar = isRight ? 'var(--edge-r, 0)' : 'var(--edge-l, 0)'

  return (
    <div
      className={cn(
        'absolute top-0 bottom-0 [transform-style:preserve-3d] pointer-events-none',
        isRight ? 'origin-left' : 'origin-right'
      )}
      style={{
        width: `${stripWidthPct}%`,
        left:
          isRight && index === HALF
            ? '50%'
            : isRight
              ? '100%'
              : undefined,
        right:
          !isRight && index === HALF - 1
            ? '50%'
            : !isRight
              ? '100%'
              : undefined,
        transform: isRight
          ? 'rotateY(calc(var(--r, 0) * 1deg))'
          : 'rotateY(calc(var(--l, 0) * 1deg))',
      }}
    >
      {/* Strip Face: full card width shifted & clipped to slice `index` */}
      <div
        className="absolute top-0 bottom-0"
        style={{
          width: `${SEG * 100}%`,
          left: `${-index * 100}%`,
          clipPath,
          WebkitClipPath: clipPath,
        }}
      >
        {/* Inner full-card rounded container so outer corners clip cleanly across all 24 strips */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ borderRadius: `${radius}px` }}
        >
          {/* In-Flight Tinted Card Face */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: tint,
              color: tintInk,
              '--deal-bg': tint,
              '--deal-ink': tintInk,
              '--deal-mute': 'rgba(250, 248, 245, 0.82)',
              '--deal-badge-bg': 'rgba(250, 248, 245, 0.16)',
              '--deal-badge-ink': tintInk,
            }}
          >
            {cardContent}
          </div>

          {/* Settled Warm White Face revealed via radial-gradient --fill mask from top-right (100% 0%) */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: '#FAF8F5',
              color: '#1B3A63',
              '--deal-bg': '#FAF8F5',
              '--deal-ink': '#1B3A63',
              '--deal-mute': '#475569',
              '--deal-badge-bg': 'rgba(27, 58, 99, 0.08)',
              '--deal-badge-ink': '#1B3A63',
              maskImage:
                'radial-gradient(circle at 100% 0%, #000 calc(var(--fill, 0) * 145%), transparent calc(var(--fill, 0) * 145% + 14%))',
              WebkitMaskImage:
                'radial-gradient(circle at 100% 0%, #000 calc(var(--fill, 0) * 145%), transparent calc(var(--fill, 0) * 145% + 14%))',
            }}
          >
            {cardContent}
          </div>

          {/* Dynamic Curl Shading & Edge Highlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(${isRight ? '90deg' : '270deg'}, rgba(8, 19, 38, calc(var(--sh, 0) * 0.55)) 0%, rgba(255, 255, 255, calc(${edgeShadeVar} * 0.14)) 55%, rgba(8, 19, 38, calc(${edgeShadeVar} * 0.45)) 100%)`,
            }}
          />
        </div>
      </div>

      {/* Recurse outward to remaining strips in this half */}
      {remaining > 1 && (
        <NestedStrip
          key={`${cardKey}-${nextIndex}`}
          index={nextIndex}
          direction={direction}
          remaining={remaining - 1}
          cardContent={cardContent}
          tint={tint}
          tintInk={tintInk}
          radius={radius}
          cardKey={cardKey}
        />
      )}
    </div>
  )
}

export default function CardDeal({
  cards = [],
  columns = 2,
  aspect = 0.62,
  radius = 22,
  length = 3.6,
  tint = '#B8252A',
  tintInk = '#FAF8F5',
  curl = 100,
  shade = '#081326',
  children,
  className,
}) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const gridRef = useRef(null)
  const cardFlightRefs = useRef([])
  const flatStateRef = useRef(cards.map(() => false))
  const [flatCards, setFlatCards] = useState(() => cards.map(() => false))
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        const allFlat = Array.from({ length: cards.length }, () => true)
        flatStateRef.current = allFlat
        setFlatCards(allFlat)
      }
    }
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [cards.length])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return undefined

    if (reducedMotion) {
      stage.style.setProperty('--p', '1')
      stage.style.setProperty('--form', '1')
      stage.style.setProperty('--pan', '1')
      cardFlightRefs.current.forEach((el) => {
        if (!el) return
        el.style.opacity = '1'
        el.style.transform = 'translate3d(0px, 0px, 0px)'
        el.style.setProperty('--fill', '1')
        el.style.setProperty('--r', '0')
        el.style.setProperty('--l', '0')
        el.style.setProperty('--sh', '0')
        el.style.setProperty('--edge-r', '0')
        el.style.setProperty('--edge-l', '0')
      })
      return undefined
    }

    let isVisible = true
    let rafId = 0
    let viewportW = window.innerWidth
    let viewportH = window.innerHeight

    const updateViewportSize = () => {
      viewportW = window.innerWidth
      viewportH = window.innerHeight
    }

    const resizeObserver = new ResizeObserver(updateViewportSize)
    resizeObserver.observe(stage)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { rootMargin: '120px 0px' }
    )
    intersectionObserver.observe(section)

    const totalCards = cards.length || 4
    const staggerSpan = 0.44
    const staggerStep = totalCards > 1 ? (0.86 - staggerSpan) / (totalCards - 1) : 0

    const updateFrame = () => {
      if (isVisible) {
        const rect = section.getBoundingClientRect()
        const maxScroll = Math.max(1, rect.height - viewportH)
        const p = clamp(-rect.top / maxScroll, 0, 1)
        const form = clamp((p - 0.65) / 0.35, 0, 1)
        const pan = clamp(p / 0.85, 0, 1)

        stage.style.setProperty('--p', p.toFixed(4))
        stage.style.setProperty('--form', form.toFixed(4))
        stage.style.setProperty('--pan', pan.toFixed(4))

        let flatChanged = false
        const nextFlat = [...flatStateRef.current]

        cardFlightRefs.current.forEach((el, idx) => {
          if (!el) return

          const start = idx * staggerStep
          const cardP = clamp((p - start) / staggerSpan, 0, 1)
          const t = easeOutCubic(cardP)

          // Quadratic Bezier flight path from bottom-left / bottom-right corners
          const fromLeft = idx % 2 === 0
          const sx = (fromLeft ? -1 : 1) * viewportW * 0.52
          const sy = viewportH * 0.82
          const cx = sx * 0.32
          const cy = -viewportH * 0.24

          const oneMinusT = 1 - t
          const bx = oneMinusT * oneMinusT * sx + 2 * oneMinusT * t * cx
          const by = oneMinusT * oneMinusT * sy + 2 * oneMinusT * t * cy

          const rotZ = oneMinusT * (fromLeft ? -16 : 16)
          const rotX = oneMinusT * 24
          const scale = 0.72 + 0.28 * t
          const opacity = cardP <= 0.001 ? 0 : clamp(cardP * 6, 0, 1)

          // Dynamic 3D paper-curl bend angle and shading
          const bend =
            cardP >= 0.995
              ? 0
              : Math.pow(1 - cardP, 1.08) * (0.62 + 0.52 * Math.sin(cardP * Math.PI))

          const perStripAngle = (bend * curl) / HALF
          const sh = clamp(bend * 0.52, 0, 0.55)
          const edge = clamp(bend * 0.65, 0, 0.75)

          // Radial fill mask reveals Warm White card as it lands
          const fill = clamp((cardP - 0.52) / 0.44, 0, 1)

          el.style.opacity = opacity.toFixed(3)
          el.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`
          el.style.setProperty('--fill', fill.toFixed(4))
          el.style.setProperty('--r', perStripAngle.toFixed(3))
          el.style.setProperty('--l', (-perStripAngle * 0.88).toFixed(3))
          el.style.setProperty('--sh', sh.toFixed(3))
          el.style.setProperty('--edge-r', edge.toFixed(3))
          el.style.setProperty('--edge-l', (edge * 0.85).toFixed(3))

          const shouldBeFlat = bend < 0.25 && cardP > 0.88
          if (nextFlat[idx] !== shouldBeFlat) {
            nextFlat[idx] = shouldBeFlat
            flatChanged = true
          }
        })

        if (flatChanged) {
          flatStateRef.current = nextFlat
          setFlatCards(nextFlat)
        }
      }

      rafId = requestAnimationFrame(updateFrame)
    }

    rafId = requestAnimationFrame(updateFrame)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [cards.length, curl, reducedMotion])

  const handlePointerMove = (e) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const gx = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100)
    const gy = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100)
    stage.style.setProperty('--gx', `${gx.toFixed(2)}%`)
    stage.style.setProperty('--gy', `${gy.toFixed(2)}%`)
  }

  return (
    <div
      ref={sectionRef}
      data-snap-hold="true"
      className={cn('relative w-full', className)}
      style={{
        height: reducedMotion ? 'auto' : `${length * 100}svh`,
        '--shade': shade,
        '--deal-r': `${radius}px`,
      }}
    >
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className={cn(
          'relative w-full overflow-hidden flex items-center justify-center',
          reducedMotion ? 'py-20 min-h-screen' : 'sticky top-0 h-[100svh]'
        )}
        style={{
          '--p': reducedMotion ? '1' : '0',
          '--form': reducedMotion ? '1' : '0',
          '--pan': reducedMotion ? '1' : '0',
          '--gx': '50%',
          '--gy': '50%',
          perspective: '1600px',
        }}
      >
        {/* Custom Stage Background, Blooms & Pinned Intro Headline */}
        {children}

        {/* Pointer-Tracking Studio Cursor Glow shining between gaps */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: 'calc(0.25 + var(--form, 0) * 0.75)',
            background:
              'radial-gradient(540px circle at var(--gx, 50%) var(--gy, 50%), rgba(242, 183, 5, 0.16), rgba(184, 37, 42, 0.14) 38%, transparent 72%)',
          }}
        />

        {/* Landed Cards Grid */}
        <div
          ref={gridRef}
          className={cn(
            'relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-4 sm:gap-6 [transform-style:preserve-3d]',
            columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
          )}
        >
          {cards.map((cardContent, idx) => {
            const isFlat = flatCards[idx]

            return (
              <div
                key={idx}
                className="relative w-full max-h-[19svh] sm:max-h-[34svh] [transform-style:preserve-3d]"
                style={{
                  aspectRatio: `${1 / aspect}`,
                }}
              >
                <div
                  ref={(el) => {
                    cardFlightRefs.current[idx] = el
                  }}
                  className="relative w-full h-full [transform-style:preserve-3d] will-change-transform"
                  style={{
                    opacity: reducedMotion ? 1 : 0,
                  }}
                >
                  {isFlat ? (
                    <div
                      className="w-full h-full overflow-hidden shadow-[0_24px_55px_rgba(8,19,38,0.34)]"
                      style={{
                        borderRadius: `${radius}px`,
                        backgroundColor: '#FAF8F5',
                        color: '#1B3A63',
                        '--deal-bg': '#FAF8F5',
                        '--deal-ink': '#1B3A63',
                        '--deal-mute': '#475569',
                        '--deal-badge-bg': 'rgba(27, 58, 99, 0.08)',
                        '--deal-badge-ink': '#1B3A63',
                      }}
                    >
                      {cardContent}
                    </div>
                  ) : (
                    <div className="relative w-full h-full [transform-style:preserve-3d]">
                      {/* Left Half: Strips 11 down to 0 */}
                      <NestedStrip
                        index={HALF - 1}
                        direction="left"
                        remaining={HALF}
                        cardContent={cardContent}
                        tint={tint}
                        tintInk={tintInk}
                        radius={radius}
                        cardKey={`c${idx}-l`}
                      />

                      {/* Right Half: Strips 12 up to 23 */}
                      <NestedStrip
                        index={HALF}
                        direction="right"
                        remaining={HALF}
                        cardContent={cardContent}
                        tint={tint}
                        tintInk={tintInk}
                        radius={radius}
                        cardKey={`c${idx}-r`}
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
