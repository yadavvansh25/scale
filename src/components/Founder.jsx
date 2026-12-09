import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SEQUENCE_CONFIG = {
  totalFrames: 107,
  focusY: 0.16,
  getFramePath: (index) =>
    `/founder-frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`,
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function expoOut(t) {
  const c = clamp01(t)
  return c === 1 ? 1 : 1 - Math.pow(2, -10 * c)
}

function drawFrameWithHeadroom(canvas, img) {
  if (!canvas || !img || !img.complete || img.naturalWidth === 0) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const cw = canvas.width
  const ch = canvas.height
  if (cw === 0 || ch === 0) return

  const iw = img.naturalWidth
  const ih = img.naturalHeight

  // Balanced cover fit on widescreen, gently capped on tall screens so both subjects stay framed
  const containScale = Math.min(cw / iw, ch / ih)
  const coverScale = Math.max(cw / iw, ch / ih)
  const scale = Math.min(coverScale, containScale * 1.18)

  const drawW = iw * scale
  const drawH = ih * scale
  const dx = (cw - drawW) / 2
  // Vertical focal bias (focusY = 0.16) keeps tops of heads & hair cleanly inside frame
  const dy = drawH > ch ? (ch - drawH) * SEQUENCE_CONFIG.focusY : (ch - drawH) / 2

  ctx.clearRect(0, 0, cw, ch)
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, dx, dy, drawW, drawH)
}

export default function Founder() {
  const sectionRef = useRef(null)
  const pinWrapRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const leftTypoRef = useRef(null)
  const rightTypoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const pinWrap = pinWrapRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const leftTypo = leftTypoRef.current
    const rightTypo = rightTypoRef.current
    if (!section || !pinWrap || !stage || !canvas) return undefined

    let isDisposed = false
    const total = SEQUENCE_CONFIG.totalFrames
    const frames = new Array(total)
    const playhead = { frame: 0 }
    let targetFrame = 0
    let lastDrawnIndex = -1

    // Smooth state for aggressive top-center slam entrance + downward momentum drive
    const typoTarget = { progress: 0 }
    const typoCurrent = { progress: 0 }

    const findBestLoadedFrame = (desiredIdx) => {
      const clamped = Math.max(0, Math.min(total - 1, desiredIdx))
      if (frames[clamped]?.complete && frames[clamped]?.naturalWidth > 0) {
        return frames[clamped]
      }
      for (let offset = 1; offset < total; offset++) {
        const down = clamped - offset
        if (down >= 0 && frames[down]?.complete && frames[down]?.naturalWidth > 0) {
          return frames[down]
        }
        const up = clamped + offset
        if (up < total && frames[up]?.complete && frames[up]?.naturalWidth > 0) {
          return frames[up]
        }
      }
      return null
    }

    const syncCanvasSize = () => {
      if (!stage || !canvas) return
      const rect = stage.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const nextW = Math.max(1, Math.round(rect.width * dpr))
      const nextH = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW
        canvas.height = nextH
        const img = findBestLoadedFrame(Math.round(playhead.frame))
        if (img) drawFrameWithHeadroom(canvas, img)
      }
    }

    syncCanvasSize()

    let resizeTimer = null
    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize()
      if (resizeTimer) clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 100)
    })
    resizeObserver.observe(stage)

    // Preload JPG image sequence (ezgif-frame-001.jpg .. ezgif-frame-107.jpg)
    for (let i = 0; i < total; i++) {
      const img = new Image()
      img.decoding = 'async'
      img.src = SEQUENCE_CONFIG.getFramePath(i + 1)
      if (i === 0) {
        img.onload = () => {
          if (!isDisposed && lastDrawnIndex <= 0) {
            drawFrameWithHeadroom(canvas, img)
            lastDrawnIndex = 0
          }
        }
      }
      frames[i] = img
    }

    const applyTypographyStyles = () => {
      if (!leftTypo && !rightTypo) return
      const p = typoCurrent.progress

      // Phase 2 (0.72 -> 0.86): Fierce top-center slam outward to left/right
      const enterT = clamp01((p - 0.72) / 0.14)
      const enterEase = expoOut(enterT)
      const clipT = clamp01(enterT * 2.1)
      const clipX = 50 * (1 - clipT)
      const clipBottom = 100 * (1 - clipT)
      const clipVal = `inset(0% ${clipX.toFixed(2)}% ${clipBottom.toFixed(2)}% ${clipX.toFixed(2)}%)`

      const opacity = p >= 0.72 ? Math.min(1, clamp01((p - 0.72) / 0.03)) : 0

      // Aggressive two-stage scale settle: 1.35 -> 1.08 -> 1.0
      const enterScale =
        enterT < 0.55
          ? 1.35 - 0.27 * expoOut(enterT / 0.55)
          : 1.08 - 0.08 * clamp01((enterT - 0.55) / 0.45)

      // Brief kinetic horizontal snap-jitter on initial strike
      const jitterPx =
        enterT > 0.01 && enterT < 0.38
          ? Math.sin(enterT * Math.PI * 6) * (1 - enterT / 0.38) * 10
          : 0

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1200
      const centerShiftPx = Math.min(vw * 0.25, 360) * (1 - enterEase)

      // Phase 3 (0.86 -> 1.0): Heavy downward momentum scroll (+240px, forward scale, subtle tilt)
      const downT = clamp01((p - 0.86) / 0.14)
      const downEase = Math.pow(downT, 1.1)
      const downY = 240 * downEase
      const finalScale = enterScale + 0.045 * downEase
      const leftRot = -1.8 * downEase
      const rightRot = 1.8 * downEase

      if (leftTypo) {
        leftTypo.style.opacity = opacity.toFixed(3)
        leftTypo.style.clipPath = clipVal
        leftTypo.style.transform = `translate3d(${(centerShiftPx + jitterPx).toFixed(1)}px, ${downY.toFixed(1)}px, 0) scale(${finalScale.toFixed(4)}) rotate(${leftRot.toFixed(2)}deg)`
      }

      if (rightTypo) {
        rightTypo.style.opacity = opacity.toFixed(3)
        rightTypo.style.clipPath = clipVal
        rightTypo.style.transform = `translate3d(${(-centerShiftPx - jitterPx).toFixed(1)}px, ${downY.toFixed(1)}px, 0) scale(${finalScale.toFixed(4)}) rotate(${rightRot.toFixed(2)}deg)`
      }
    }

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const frameDamp = 1 - Math.exp(-dt * 8.5)
      const typoDamp = 1 - Math.exp(-dt * 20)

      // 1. Frame playhead smoothing across 0 -> 0.72
      const diff = targetFrame - playhead.frame
      if (Math.abs(diff) > 0.05) {
        playhead.frame += diff * frameDamp
      } else {
        playhead.frame = targetFrame
      }

      const drawIdx = Math.max(0, Math.min(total - 1, Math.round(playhead.frame)))
      if (drawIdx !== lastDrawnIndex) {
        const img = findBestLoadedFrame(drawIdx)
        if (img) {
          drawFrameWithHeadroom(canvas, img)
          lastDrawnIndex = drawIdx
        }
      }

      // 2. Crisp responsive progress damping for aggressive brutalist reveal & downward drive
      const pDiff = typoTarget.progress - typoCurrent.progress
      if (Math.abs(pDiff) > 0.0005) {
        typoCurrent.progress += pDiff * typoDamp
      } else {
        typoCurrent.progress = typoTarget.progress
      }

      applyTypographyStyles()
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        applyTypographyStyles()

        ScrollTrigger.create({
          trigger: pinWrap,
          start: 'top top',
          end: '+=1750',
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          onUpdate: (self) => {
            const p = clamp01(self.progress)
            const frameProgress = clamp01(p / 0.72)
            targetFrame = Math.round(frameProgress * (total - 1))
            typoTarget.progress = p
          },
        })

        gsap.ticker.add(stepSequence)
      })
    }, sectionRef)

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      isDisposed = true
      cancelAnimationFrame(raf)
      if (resizeTimer) clearTimeout(resizeTimer)
      gsap.ticker.remove(stepSequence)
      resizeObserver.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="founders"
      ref={sectionRef}
      className="bg-black w-full relative overflow-x-clip"
    >
      <div
        id="founder"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px"
      />
      <div
        ref={pinWrapRef}
        className="relative h-svh w-full flex items-center justify-center bg-black py-8 sm:py-12 px-4 sm:px-8 overflow-hidden"
      >
        {/* Canvas Stage strictly on z-10 */}
        <div
          ref={stageRef}
          className="relative z-10 w-full h-full flex items-center justify-center overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            aria-label="SCALE founders leadership showcase sequence"
            className="w-full h-full block"
          />
        </div>

        {/* Top-Layer Razor-Sharp Brutalist Typography Overlay strictly on z-30 */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Left Block (Top-Center-Left): CO-FOUNDER / VANSH YADAV */}
          <div className="absolute left-[4%] sm:left-[7%] lg:left-[9%] top-[11%] sm:top-[13%] max-w-[43vw] sm:max-w-[28vw] lg:max-w-[340px] text-left">
            <div
              ref={leftTypoRef}
              className="opacity-0 motion-reduce:opacity-100 will-change-transform origin-center border-l-2 border-[#B8252A] pl-3 sm:pl-4"
            >
              <div className="h-[2px] w-10 sm:w-14 bg-[#B8252A] mb-2" />
              <p className="font-['Montserrat',sans-serif] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.28em] text-[#F2B705] [text-shadow:0_4px_16px_rgba(0,0,0,0.95)]">
                CO-FOUNDER
              </p>

              <h2 className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[0.84] tracking-[0.04em] text-white mt-1.5 [text-shadow:0_10px_30px_rgba(0,0,0,0.85)]">
                VANSH
                <span className="block text-[#F2B705]">YADAV</span>
              </h2>
            </div>
          </div>

          {/* Right Block (Top-Center-Right): FOUNDER / UTSAV TRIPATHI */}
          <div className="absolute right-[4%] sm:right-[7%] lg:right-[9%] top-[11%] sm:top-[13%] max-w-[43vw] sm:max-w-[28vw] lg:max-w-[340px] text-right">
            <div
              ref={rightTypoRef}
              className="opacity-0 motion-reduce:opacity-100 flex flex-col items-end will-change-transform origin-center border-r-2 border-[#F2B705] pr-3 sm:pr-4"
            >
              <div className="h-[2px] w-10 sm:w-14 bg-[#F2B705] mb-2" />
              <p className="font-['Montserrat',sans-serif] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF2E36] [text-shadow:0_4px_16px_rgba(0,0,0,0.95)]">
                FOUNDER
              </p>

              <h2 className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[0.84] tracking-[0.04em] text-white mt-1.5 [text-shadow:0_10px_30px_rgba(0,0,0,0.85)]">
                UTSAV
                <span className="block text-[#FF2E36]">TRIPATHI</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
