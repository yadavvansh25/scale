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

  const leftBlockRef = useRef(null)
  const leftBarRef = useRef(null)
  const leftTextRef = useRef(null)
  const leftNameRef = useRef(null)

  const rightBlockRef = useRef(null)
  const rightBarRef = useRef(null)
  const rightTextRef = useRef(null)
  const rightNameRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const pinWrap = pinWrapRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current

    const leftBlock = leftBlockRef.current
    const leftBar = leftBarRef.current
    const leftText = leftTextRef.current
    const leftName = leftNameRef.current

    const rightBlock = rightBlockRef.current
    const rightBar = rightBarRef.current
    const rightText = rightTextRef.current
    const rightName = rightNameRef.current

    if (!section || !pinWrap || !stage || !canvas) return undefined

    let isDisposed = false
    const total = SEQUENCE_CONFIG.totalFrames
    const frames = new Array(total)
    const playhead = { frame: 0 }
    let targetFrame = 0
    let lastDrawnIndex = -1

    // Scrubbed timeline progress state
    const animTarget = { progress: 0 }
    const animCurrent = { progress: 0 }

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
      const p = animCurrent.progress

      // Phase 2a (0.68 -> 0.74): Vertical Gold & Crimson bar ignition (scaleY 0 -> 1)
      const barT = clamp01((p - 0.68) / 0.06)
      const barScaleY = expoOut(barT)
      const barOpacity = p >= 0.68 ? clamp01((p - 0.68) / 0.02) : 0

      // Phase 2b (0.71 -> 0.85): Outward clip-path wipe + kinetic tracking snap + scale lock-in
      const textT = clamp01((p - 0.71) / 0.14)
      const textEase = expoOut(textT)
      const textOpacity = p >= 0.71 ? clamp01((p - 0.71) / 0.03) : 0
      const textScale = 1.12 - 0.12 * textEase
      const letterSpacingEm = 0.22 - 0.2 * textEase

      const leftClipPct = 100 * (1 - textEase)
      const rightClipPct = 100 * (1 - textEase)

      // Phase 3 (0.85 -> 1.0): Heavy downward scroll drive (y 0 -> +240px)
      const downT = clamp01((p - 0.85) / 0.15)
      const downY = 240 * Math.pow(downT, 1.08)

      if (leftBlock) {
        leftBlock.style.opacity = barOpacity > 0 || textOpacity > 0 ? '1' : '0'
        leftBlock.style.transform = `translate3d(0, ${downY.toFixed(1)}px, 0)`
      }
      if (leftBar) {
        leftBar.style.opacity = barOpacity.toFixed(3)
        leftBar.style.transform = `scaleY(${barScaleY.toFixed(4)})`
      }
      if (leftText) {
        leftText.style.opacity = textOpacity.toFixed(3)
        leftText.style.clipPath = `inset(0 0 0 ${leftClipPct.toFixed(2)}%)`
        leftText.style.transform = `scale(${textScale.toFixed(4)})`
      }
      if (leftName) {
        leftName.style.letterSpacing = `${letterSpacingEm.toFixed(4)}em`
      }

      if (rightBlock) {
        rightBlock.style.opacity = barOpacity > 0 || textOpacity > 0 ? '1' : '0'
        rightBlock.style.transform = `translate3d(0, ${downY.toFixed(1)}px, 0)`
      }
      if (rightBar) {
        rightBar.style.opacity = barOpacity.toFixed(3)
        rightBar.style.transform = `scaleY(${barScaleY.toFixed(4)})`
      }
      if (rightText) {
        rightText.style.opacity = textOpacity.toFixed(3)
        rightText.style.clipPath = `inset(0 ${rightClipPct.toFixed(2)}% 0 0)`
        rightText.style.transform = `scale(${textScale.toFixed(4)})`
      }
      if (rightName) {
        rightName.style.letterSpacing = `${letterSpacingEm.toFixed(4)}em`
      }
    }

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const frameDamp = 1 - Math.exp(-dt * 8.5)
      const animDamp = 1 - Math.exp(-dt * 18)

      // 1. Frame playhead smoothing across 0 -> 0.68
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

      // 2. Smooth timeline progress for bar ignition, tracking snap & downward drive
      const pDiff = animTarget.progress - animCurrent.progress
      if (Math.abs(pDiff) > 0.0005) {
        animCurrent.progress += pDiff * animDamp
      } else {
        animCurrent.progress = animTarget.progress
      }

      applyTypographyStyles()
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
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
            const frameProgress = clamp01(p / 0.68)
            targetFrame = Math.round(frameProgress * (total - 1))
            animTarget.progress = p
          },
        })

        gsap.ticker.add(stepSequence)
        return () => {
          gsap.ticker.remove(stepSequence)
        }
      })

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: pinWrap,
          start: 'top 85%',
          end: 'bottom 20%',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = clamp01(self.progress)
            targetFrame = Math.round(p * (total - 1))
          },
        })

        gsap.ticker.add(stepSequence)
        return () => {
          gsap.ticker.remove(stepSequence)
        }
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
      data-snap-section="true"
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
        className="relative w-full bg-black py-12 px-4 md:h-svh md:py-12 md:px-8 flex flex-col md:flex-row items-center justify-center gap-7 md:gap-0 overflow-hidden isolate"
      >
        {/* z-10: Desktop Typography Overlay Sitting Behind the Founders */}
        <div className="hidden md:block pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {/* Left Block — Tucked Beside/Behind Vansh's Left Shoulder */}
          <div className="absolute left-[3%] sm:left-[5%] top-[42%] sm:top-[44%] max-w-[44vw] sm:max-w-[30vw] text-left">
            <div
              ref={leftBlockRef}
              className="opacity-0 motion-reduce:opacity-100 flex items-stretch gap-3 sm:gap-4 will-change-transform"
            >
              <span
                ref={leftBarRef}
                aria-hidden="true"
                style={{ transformOrigin: 'center' }}
                className="w-1.5 shrink-0 bg-[#F2B705] rounded-full will-change-transform"
              />

              <div
                ref={leftTextRef}
                className="origin-left will-change-transform py-0.5"
              >
                <p className="font-['Montserrat',sans-serif] text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#F2B705]">
                  CO-FOUNDER
                </p>

                <h2
                  ref={leftNameRef}
                  className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase whitespace-nowrap text-[clamp(2.25rem,5.4vw,5.4rem)] leading-[0.92] text-[#FAF8F5] mt-1"
                >
                  VANSH
                  <span className="block text-[#F2B705]">YADAV</span>
                </h2>
              </div>
            </div>
          </div>

          {/* Right Block — Pushed Further Right & Higher Behind Utsav's Silhouette */}
          <div className="absolute right-[2.5%] sm:right-[4%] top-[16%] sm:top-[18%] max-w-[44vw] sm:max-w-[30vw] text-right">
            <div
              ref={rightBlockRef}
              className="opacity-0 motion-reduce:opacity-100 flex items-stretch justify-end gap-3 sm:gap-4 will-change-transform"
            >
              <div
                ref={rightTextRef}
                className="origin-right will-change-transform py-0.5"
              >
                <p className="font-['Montserrat',sans-serif] text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#D92B32]">
                  FOUNDER
                </p>

                <h2
                  ref={rightNameRef}
                  className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase whitespace-nowrap text-[clamp(2.25rem,5.4vw,5.4rem)] leading-[0.92] text-white mt-1"
                >
                  UTSAV
                  <span className="block text-[#C8232C]">TRIPATHI</span>
                </h2>
              </div>

              <span
                ref={rightBarRef}
                aria-hidden="true"
                style={{ transformOrigin: 'center' }}
                className="w-1.5 shrink-0 bg-[#D92B32] rounded-full will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* z-[15]: Desktop Silhouette Occlusion Mask Behind Utsav's Dark Blazer */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 z-[15]"
          style={{
            background:
              'radial-gradient(ellipse 17% 44% at 66% 68%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.82) 55%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* z-20: Canvas Stage */}
        <div
          ref={stageRef}
          style={{ mixBlendMode: 'lighten' }}
          className="relative z-20 w-full aspect-[4/3] max-h-[48svh] rounded-2xl md:aspect-auto md:max-h-none md:rounded-none md:h-full flex items-center justify-center overflow-hidden bg-black"
        >
          <canvas
            ref={canvasRef}
            aria-label="SCALE founders leadership showcase sequence"
            className="w-full h-full block"
          />
        </div>

        {/* Clean Unpinned Mobile Leadership Stack (< 768px) */}
        <div className="md:hidden w-full grid grid-cols-1 gap-4 pt-1">
          <div className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-4 flex items-stretch gap-3.5">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 bg-[#F2B705] rounded-full"
            />
            <div>
              <p className="font-['Montserrat',sans-serif] text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2B705]">
                CO-FOUNDER
              </p>
              <h2 className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase text-3xl leading-[0.95] text-[#FAF8F5] mt-1">
                VANSH <span className="text-[#F2B705]">YADAV</span>
              </h2>
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-4 flex items-stretch gap-3.5">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 bg-[#D92B32] rounded-full"
            />
            <div>
              <p className="font-['Montserrat',sans-serif] text-[11px] font-bold uppercase tracking-[0.22em] text-[#D92B32]">
                FOUNDER
              </p>
              <h2 className="font-['Bebas_Neue','Archivo_Black',sans-serif] uppercase text-3xl leading-[0.95] text-white mt-1">
                UTSAV <span className="text-[#C8232C]">TRIPATHI</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
