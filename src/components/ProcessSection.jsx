import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { DELIVERY_PROCESS } from '../data/siteData'
import { cn } from '../lib/utils'

const REST_TILTS = [-2.5, 2, -1.8, 2.4, -2]

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  const half = Math.floor(total / 2)
  if (diff > half) diff -= total
  if (diff < -half) diff += total
  return diff
}

function getStringYForX(centerX, width) {
  if (!width || width <= 0) return 60
  const t = Math.max(0, Math.min(1, centerX / width))
  // Exact vertical Y(t) along quadratic curve M 0,24 Q 720,96 1440,24 inside 120px tall viewBox
  return 24 + 144 * t * (1 - t)
}

function WoodenClothespin() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
    >
      <div className="relative w-3.5 h-8 rounded-[2px] bg-gradient-to-b from-[#D4A36A] via-[#B88246] to-[#8C5B28] border border-[#6E441B]/40 shadow-md">
        {/* Wood Grain Line */}
        <div className="absolute inset-y-1 left-1/2 -translate-x-1/2 w-[1px] bg-[#5C3612]/25" />
        {/* Metallic Spring Coil Notch in the Middle */}
        <div className="absolute top-[44%] -inset-x-[1.5px] h-[3.5px] rounded-[1px] bg-gradient-to-r from-[#7C8594] via-[#E5E9F0] to-[#687182] border-y border-[#3F4654]/60 shadow-2xs" />
      </div>
    </div>
  )
}

function PolaroidPhoto({ item, isPriority = false }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F2EFE9]">
      <img
        src={item.posterSrc}
        alt={item.title}
        draggable={false}
        loading={isPriority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
      />
    </div>
  )
}

function HangingPolaroidCard({
  item,
  index,
  isActive,
  absOffset,
  dx,
  pinY,
  swayState,
  shouldReduceMotion,
  onSelect,
}) {
  const restTilt = REST_TILTS[index % REST_TILTS.length]
  const swayControls = useAnimationControls()

  useEffect(() => {
    if (shouldReduceMotion || swayState.id === 0) {
      swayControls.set({ rotateZ: restTilt })
      return
    }

    const amplitude = isActive ? 6.5 : absOffset === 1 ? 4.4 : 2.5
    swayControls.start({
      rotateZ: [
        restTilt,
        restTilt - swayState.dir * amplitude,
        restTilt + swayState.dir * (amplitude * 0.48),
        restTilt,
      ],
      transition: { duration: 0.75, ease: 'easeOut' },
    })
  }, [swayState, isActive, absOffset, restTilt, shouldReduceMotion, swayControls])

  const targetScale = isActive ? 1.05 : absOffset === 1 ? 0.9 : 0.78
  const targetOpacity = isActive ? 1 : absOffset === 1 ? 0.6 : 0.25
  const zIndex = isActive ? 20 : absOffset === 1 ? 10 : 5

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`${item.caption}: ${item.title}`}
      aria-pressed={isActive}
      initial={false}
      animate={{
        x: dx,
        y: pinY,
        scale: targetScale,
        opacity: targetOpacity,
      }}
      transition={{
        x: { type: 'spring', stiffness: 220, damping: 26 },
        y: { type: 'spring', stiffness: 220, damping: 26 },
        scale: { type: 'spring', stiffness: 240, damping: 26 },
        opacity: { duration: 0.28 },
      }}
      style={{
        left: '50%',
        top: 0,
        transformOrigin: '50% 0%',
        zIndex,
      }}
      className={cn(
        'group absolute -ml-[112.5px] sm:-ml-[127.5px] md:-ml-[137.5px] w-[225px] sm:w-[255px] md:w-[275px] select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A63] will-change-transform'
      )}
    >
      {/* Inner Pendulum Wrapper Pivoting Smoothly Around the Wooden Clothespin */}
      <motion.div
        animate={swayControls}
        initial={{ rotateZ: restTilt }}
        style={{ transformOrigin: '50% 0%' }}
        className={cn(
          'relative w-full bg-white p-3 pb-4 rounded-[3px] shadow-[0_22px_48px_-14px_rgba(38,22,10,0.28)] border border-stone-200/90',
          isActive && 'ring-1 ring-[#3E2212]/15'
        )}
      >
        <WoodenClothespin />

        <PolaroidPhoto item={item} isPriority={isActive || absOffset <= 1} />

        <div className="pt-3 px-0.5 flex items-center justify-between gap-2 text-left">
          <span className="tabular-nums text-[11px] font-semibold tracking-wide text-[#4A2C1D] truncate">
            {item.caption}
          </span>
          <span
            className={cn(
              'h-2 w-2 rounded-full shrink-0 transition-colors',
              isActive ? 'bg-[#B91C1C]' : 'bg-[#D99B38]/40'
            )}
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </motion.button>
  )
}

export default function ProcessSection({ id = 'process' }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const [swayState, setSwayState] = useState({ id: 0, dir: 1 })
  const [stageWidth, setStageWidth] = useState(1120)

  const total = DELIVERY_PROCESS.length

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const updateWidth = () => {
      setStageWidth(stage.clientWidth || 1120)
    }

    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(stage)

    return () => observer.disconnect()
  }, [])

  const goToIndex = useCallback(
    (nextIndex, forcedDir) => {
      const normalized = ((nextIndex % total) + total) % total
      if (normalized === activeIndex) return
      const offset = getCircularOffset(normalized, activeIndex, total)
      const dir = forcedDir ?? (offset >= 0 ? 1 : -1)
      setActiveIndex(normalized)
      setSwayState((prev) => ({ id: prev.id + 1, dir }))
    },
    [activeIndex, total]
  )

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1, -1)
  }, [activeIndex, goToIndex])

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1, 1)
  }, [activeIndex, goToIndex])

  const handlePanEnd = (_event, info) => {
    if (Math.abs(info.offset.x) > 36) {
      if (info.offset.x < 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    }
  }

  const slotSpacing =
    stageWidth >= 960
      ? 295
      : stageWidth >= 640
        ? 255
        : stageWidth >= 420
          ? 228
          : 206
  const activeStep = DELIVERY_PROCESS[activeIndex]

  return (
    <section
      id={id}
      data-snap-section="true"
      ref={sectionRef}
      className="relative bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 px-4 sm:px-6 border-b border-[#E5DFD3] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8252A]">
              HOW WE WORK — 5-STEP DELIVERY PROCESS
            </p>
            <h2 className="font-['Cinzel',serif] font-bold uppercase text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.08] tracking-[0.02em] text-[#1B3A63] mt-3">
              ZERO GUESSWORK.{' '}
              <span className="text-[#B8252A]">CLEAR HANDOVER.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            From locked scope documents to QA testing and live deployment—you
            see and approve every stage before we ship.
          </p>
        </div>

        {/* Hanging Polaroid Clothesline Carousel */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="5-step delivery process clothesline carousel. Use arrow buttons, swipe horizontally, or click any Polaroid card."
          onKeyDown={handleKeyDown}
          className="relative w-full h-[360px] sm:h-[395px] md:h-[420px] overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A63]/35 rounded-2xl"
        >
          {/* Full-Width Curved Catenary Clothesline String */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-[120px] z-10 overflow-visible"
            style={{ filter: 'drop-shadow(0px 4px 5px rgba(62, 34, 18, 0.22))' }}
          >
            <path
              d="M 0,24 Q 720,96 1440,24"
              fill="none"
              stroke="#7C5332"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Subtle Side Fade Vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 z-30 bg-gradient-to-r from-[#FAF8F5] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 z-30 bg-gradient-to-l from-[#FAF8F5] to-transparent"
          />

          {/* Interactive Draggable Track */}
          <motion.div
            onPanEnd={handlePanEnd}
            className="relative w-full h-full touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {DELIVERY_PROCESS.map((item, index) => {
              const offset = getCircularOffset(index, activeIndex, total)
              const absOffset = Math.abs(offset)
              const isActive = offset === 0

              const dx = offset * slotSpacing
              const centerX = stageWidth / 2 + dx
              const pinY = getStringYForX(centerX, stageWidth)

              return (
                <HangingPolaroidCard
                  key={item.step}
                  item={item}
                  index={index}
                  isActive={isActive}
                  absOffset={absOffset}
                  dx={dx}
                  pinY={pinY}
                  swayState={swayState}
                  shouldReduceMotion={shouldReduceMotion}
                  onSelect={() => goToIndex(index)}
                />
              )
            })}
          </motion.div>
        </div>

        {/* Bottom Active Step Details & Navigation Bar */}
        <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-[#3E2212]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="tabular-nums text-xs font-bold uppercase tracking-[0.2em] text-[#B91C1C]">
                    STEP {activeStep.step}
                  </span>
                  <span className="text-[#3E2212]/35" aria-hidden="true">
                    /
                  </span>
                  <span className="text-xs font-medium text-[#4A2C1D]/75">
                    {activeStep.caption.replace(/^Step \d+ · /, '')}
                  </span>
                </div>

                <h3 className="font-['Cinzel',serif] font-bold uppercase text-2xl sm:text-3xl text-[#1B3A63] tracking-tight leading-tight">
                  {activeStep.title}
                </h3>

                <p className="text-sm sm:text-base text-[#4A2C1D]/85 max-w-xl mt-1.5 leading-relaxed">
                  {activeStep.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Counter + Circular Arrow Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <div className="tabular-nums text-sm font-semibold tracking-wider text-[#3E2212]/70">
              <span className="text-[#B91C1C] font-bold">
                {activeStep.step}
              </span>{' '}
              / {String(total).padStart(2, '0')}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous delivery step"
                className="cursor-pointer w-11 h-11 rounded-full border border-[#3E2212]/25 text-[#3E2212] hover:bg-[#3E2212] hover:text-white transition-colors flex items-center justify-center"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next delivery step"
                className="cursor-pointer w-11 h-11 rounded-full border border-[#3E2212]/25 text-[#3E2212] hover:bg-[#3E2212] hover:text-white transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
