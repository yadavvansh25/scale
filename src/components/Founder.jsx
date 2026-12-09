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

const EXTRUDED_3D_STYLE_LEFT = {
  textShadow: [
    '-1px 1px 0 #E05246',
    '-2px 2px 0 #E05246',
    '-3px 3px 0 #D13A34',
    '-4px 4px 0 #B8252A',
    '-5px 5px 0 #B8252A',
    '-6px 6px 0 #8F181D',
    '-7px 7px 0 #660F13',
    '-12px 14px 24px rgba(0, 0, 0, 0.92)',
  ].join(', '),
}

const EXTRUDED_3D_STYLE_RIGHT = {
  textShadow: [
    '1px 1px 0 #E05246',
    '2px 2px 0 #E05246',
    '3px 3px 0 #D13A34',
    '4px 4px 0 #B8252A',
    '5px 5px 0 #B8252A',
    '6px 6px 0 #8F181D',
    '7px 7px 0 #660F13',
    '12px 14px 24px rgba(0, 0, 0, 0.92)',
  ].join(', '),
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

    // Smooth state for top-center outward emergence + upward scroll travel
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

      // Start tucked near top-center (inward offset) and emerge outward to top-center-left & top-center-right
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1200
      const centerShiftPx = Math.min(vw * 0.24, 340) * (1 - e)
      const scale = 0.88 + 0.12 * e

      if (leftTypo) {
        leftTypo.style.opacity = op.toFixed(3)
        leftTypo.style.transform = `translate3d(${centerShiftPx.toFixed(1)}px, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`
      }

      if (rightTypo) {
        rightTypo.style.opacity = op.toFixed(3)
        rightTypo.style.transform = `translate3d(${(-centerShiftPx).toFixed(1)}px, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`
      }
    }

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const frameDamp = 1 - Math.exp(-dt * 8.5)
      const typoDamp = 1 - Math.exp(-dt * 12)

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

      // 2. Phase 2 (0.72 -> 0.86): Emerge from top-center to top-center-left / top-center-right
      //    Phase 3 (0.86 -> 1.0): Travel smoothly upward as page scroll continues
      const p = typoTarget.progress
      const enterLinear = clamp01((p - 0.72) / 0.14)
      const targetEnter = 1 - Math.pow(1 - enterLinear, 3)
      const targetOpacity = p >= 0.72 ? Math.min(1, clamp01((p - 0.72) / 0.06)) : 0
      const targetLiftY = p > 0.86 ? -200 * clamp01((p - 0.86) / 0.14) : 0

      typoCurrent.enter += (targetEnter - typoCurrent.enter) * typoDamp
      typoCurrent.opacity += (targetOpacity - typoCurrent.opacity) * typoDamp
      typoCurrent.liftY += (targetLiftY - typoCurrent.liftY) * typoDamp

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

        {/* Guaranteed Top-Layer 3D Isometric Typography Overlay strictly on z-30 */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Left Block (Top-Center-Left): CO-FOUNDER / VANSH YADAV */}
          <div className="absolute left-[4%] sm:left-[7%] lg:left-[10%] top-[11%] sm:top-[13%] max-w-[42vw] sm:max-w-[26vw] lg:max-w-[300px] text-left">
            <div
              ref={leftTypoRef}
              className="opacity-0 motion-reduce:opacity-100 will-change-transform origin-center"
            >
              <p className="font-['Montserrat','Plus_Jakarta_Sans',sans-serif] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#E05246] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                CO-FOUNDER
              </p>

              <h2
                style={EXTRUDED_3D_STYLE_LEFT}
                className="font-['Montserrat','Archivo_Black',sans-serif] font-black uppercase text-[clamp(1.35rem,3.6vw,3.5rem)] leading-[0.9] tracking-[-0.02em] text-[#FAF8F5] mt-1.5"
              >
                VANSH
                <span className="block">YADAV</span>
              </h2>
            </div>
          </div>

          {/* Right Block (Top-Center-Right): FOUNDER / UTSAV TRIPATHI */}
          <div className="absolute right-[4%] sm:right-[7%] lg:right-[10%] top-[11%] sm:top-[13%] max-w-[42vw] sm:max-w-[26vw] lg:max-w-[300px] text-right">
            <div
              ref={rightTypoRef}
              className="opacity-0 motion-reduce:opacity-100 will-change-transform origin-center"
            >
              <p className="font-['Montserrat','Plus_Jakarta_Sans',sans-serif] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#E05246] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                FOUNDER
              </p>

              <h2
                style={EXTRUDED_3D_STYLE_RIGHT}
                className="font-['Montserrat','Archivo_Black',sans-serif] font-black uppercase text-[clamp(1.35rem,3.6vw,3.5rem)] leading-[0.9] tracking-[-0.02em] text-[#FAF8F5] mt-1.5"
              >
                UTSAV
                <span className="block">TRIPATHI</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
