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

    // Smooth state for left/right typography reveal + upward scroll glide
    const typoTarget = { progress: 0 }
    const typoCurrent = { enter: 0, opacity: 0, liftY: 0 }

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
      const e = typoCurrent.enter
      const op = typoCurrent.opacity
      const liftY = typoCurrent.liftY

      if (leftTypo) {
        const xPct = -100 * (1 - e)
        const skew = 8 * (1 - e)
        leftTypo.style.opacity = op.toFixed(3)
        leftTypo.style.transform = `translate3d(${xPct.toFixed(2)}%, ${liftY.toFixed(1)}px, 0) skewX(${skew.toFixed(2)}deg)`
      }

      if (rightTypo) {
        const xPct = 100 * (1 - e)
        const skew = -8 * (1 - e)
        rightTypo.style.opacity = op.toFixed(3)
        rightTypo.style.transform = `translate3d(${xPct.toFixed(2)}%, ${liftY.toFixed(1)}px, 0) skewX(${skew.toFixed(2)}deg)`
      }
    }

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const frameDamp = 1 - Math.exp(-dt * 8.5)
      const typoDamp = 1 - Math.exp(-dt * 12)

      // 1. Frame playhead smoothing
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

      // 2. Typography reveal (progress >= 0.65) + upward glide (0.75 -> 1.0)
      const p = typoTarget.progress
      const enterLinear = clamp01((p - 0.65) / 0.14)
      const targetEnter = 1 - Math.pow(1 - enterLinear, 3)
      const targetOpacity = p >= 0.65 ? Math.min(1, clamp01((p - 0.65) / 0.07)) : 0
      const targetLiftY = p > 0.75 ? -220 * clamp01((p - 0.75) / 0.25) : 0

      typoCurrent.enter += (targetEnter - typoCurrent.enter) * typoDamp
      typoCurrent.opacity += (targetOpacity - typoCurrent.opacity) * typoDamp
      typoCurrent.liftY += (targetLiftY - typoCurrent.liftY) * typoDamp

      applyTypographyStyles()
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Set hidden off-screen start state cleanly before scroll enters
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
            const frameProgress = clamp01(p / 0.75)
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

        {/* Guaranteed Top-Layer Typography Overlay strictly on z-30 */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Left Editorial Typography Block — CO-FOUNDER · VANSH YADAV */}
          <div className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 max-w-[44vw] sm:max-w-[38vw] lg:max-w-[390px]">
            <div
              ref={leftTypoRef}
              className="opacity-0 motion-reduce:opacity-100 will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
            >
              <div className="inline-flex items-center gap-2 bg-[#F2B705] text-[#0E1F3A] px-2.5 py-1 rounded text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] shadow-lg">
                CO-FOUNDER
              </div>

              <h2 className="font-['Archivo_Black'] uppercase text-[clamp(1.35rem,4.3vw,4.1rem)] leading-[0.88] tracking-[-0.03em] text-white mt-2.5">
                VANSH
                <span className="block text-[#F2B705]">YADAV</span>
              </h2>

              <p className="mt-3 text-[11px] sm:text-sm font-medium text-[#FAF8F5] leading-relaxed bg-black/60 backdrop-blur-[3px] border-l-2 border-[#B8252A] pl-3 py-1.5 rounded-r">
                Full-stack builder &amp; AI engineer turning ideas into fast,
                scalable products.
              </p>
            </div>
          </div>

          {/* Right Editorial Typography Block — FOUNDER · UTSAV TRIPATHI */}
          <div className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 max-w-[44vw] sm:max-w-[38vw] lg:max-w-[390px] text-right">
            <div
              ref={rightTypoRef}
              className="opacity-0 motion-reduce:opacity-100 flex flex-col items-end will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
            >
              <div className="inline-flex items-center gap-2 bg-[#B8252A] text-white px-2.5 py-1 rounded text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] shadow-lg">
                FOUNDER
              </div>

              <h2 className="font-['Archivo_Black'] uppercase text-[clamp(1.35rem,4.3vw,4.1rem)] leading-[0.88] tracking-[-0.03em] text-white mt-2.5">
                UTSAV
                <span className="block text-[#FAF8F5]">TRIPATHI</span>
              </h2>
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-16 sm:w-20 rounded-full bg-[#B8252A] shadow-md"
              />

              <p className="mt-3 text-[11px] sm:text-sm font-medium text-[#FAF8F5] leading-relaxed bg-black/60 backdrop-blur-[3px] border-r-2 border-[#F2B705] pr-3 py-1.5 rounded-l">
                Driving vision, partnerships &amp; high-impact execution from
                day one.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
