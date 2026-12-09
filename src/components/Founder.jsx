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

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const damping = 1 - Math.exp(-dt * 8.5)
      const diff = targetFrame - playhead.frame

      if (Math.abs(diff) > 0.05) {
        playhead.frame += diff * damping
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
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const seqProxy = { frame: 0 }

        if (leftTypo) {
          gsap.set(leftTypo, { xPercent: -110, skewX: 8, opacity: 0, y: 0 })
        }
        if (rightTypo) {
          gsap.set(rightTypo, { xPercent: 110, skewX: -8, opacity: 0, y: 0 })
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrap,
            start: 'top top',
            end: '+=1750',
            pin: true,
            pinSpacing: true,
            scrub: 0.45,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        })

        // Phase 1 (0 -> 0.72): Play full 107-frame sequence (0 .. 106)
        tl.to(
          seqProxy,
          {
            frame: total - 1,
            duration: 0.72,
            ease: 'none',
            onUpdate: () => {
              targetFrame = Math.round(seqProxy.frame)
            },
          },
          0
        )

        // Phase 2 (0.72 -> 0.86): Dramatic left & right editorial typography entrance
        if (leftTypo) {
          tl.fromTo(
            leftTypo,
            { xPercent: -110, skewX: 8, opacity: 0, y: 0 },
            {
              xPercent: 0,
              skewX: 0,
              opacity: 1,
              y: 0,
              duration: 0.14,
              ease: 'power3.out',
            },
            0.72
          )
        }

        if (rightTypo) {
          tl.fromTo(
            rightTypo,
            { xPercent: 110, skewX: -8, opacity: 0, y: 0 },
            {
              xPercent: 0,
              skewX: 0,
              opacity: 1,
              y: 0,
              duration: 0.14,
              ease: 'power3.out',
            },
            0.72
          )
        }

        // Phase 3 (0.86 -> 1.0): Smooth upward scroll glide before unpinning into ParallaxCTA
        const bothBlocks = [leftTypo, rightTypo].filter(Boolean)
        if (bothBlocks.length > 0) {
          tl.to(
            bothBlocks,
            {
              y: -180,
              duration: 0.14,
              ease: 'power1.inOut',
            },
            0.86
          )
        }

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
        <div
          ref={stageRef}
          className="relative w-full h-full flex items-center justify-center overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            aria-label="SCALE founders leadership showcase sequence"
            className="w-full h-full block"
          />
        </div>

        {/* Left Editorial Typography Block — CO-FOUNDER · VANSH YADAV */}
        <div
          ref={leftTypoRef}
          className="pointer-events-none opacity-0 motion-reduce:opacity-100 absolute z-20 top-7 left-4 sm:left-8 md:top-auto md:bottom-14 lg:left-12 lg:bottom-20 max-w-[270px] sm:max-w-[330px] lg:max-w-[390px] will-change-transform"
        >
          <div className="inline-flex items-center gap-2 bg-[#F2B705] text-[#0E1F3A] px-2.5 py-1 rounded text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] shadow-lg">
            CO-FOUNDER
          </div>

          <h2 className="font-['Archivo_Black'] uppercase text-[clamp(2rem,4.5vw,4.3rem)] leading-[0.88] tracking-[-0.03em] text-white mt-2.5 drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]">
            VANSH
            <span className="block text-[#F2B705]">YADAV</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-medium text-[#FAF8F5]/90 leading-relaxed bg-black/55 backdrop-blur-[3px] border-l-2 border-[#B8252A] pl-3 py-1.5 rounded-r drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Full-stack builder &amp; AI engineer turning ideas into fast,
            scalable products.
          </p>
        </div>

        {/* Right Editorial Typography Block — FOUNDER · UTSAV TRIPATHI */}
        <div
          ref={rightTypoRef}
          className="pointer-events-none opacity-0 motion-reduce:opacity-100 absolute z-20 bottom-7 right-4 sm:right-8 md:bottom-14 lg:right-12 lg:bottom-20 max-w-[270px] sm:max-w-[330px] lg:max-w-[390px] text-right flex flex-col items-end will-change-transform"
        >
          <div className="inline-flex items-center gap-2 bg-[#B8252A] text-white px-2.5 py-1 rounded text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] shadow-lg">
            FOUNDER
          </div>

          <h2 className="font-['Archivo_Black'] uppercase text-[clamp(2rem,4.5vw,4.3rem)] leading-[0.88] tracking-[-0.03em] text-white mt-2.5 drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]">
            UTSAV
            <span className="block text-[#FAF8F5]">TRIPATHI</span>
          </h2>
          <span
            aria-hidden="true"
            className="mt-2.5 h-1.5 w-20 rounded-full bg-[#B8252A] shadow-md"
          />

          <p className="mt-3 text-xs sm:text-sm font-medium text-[#FAF8F5]/90 leading-relaxed bg-black/55 backdrop-blur-[3px] border-r-2 border-[#F2B705] pr-3 py-1.5 rounded-l drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Driving vision, partnerships &amp; high-impact execution from day
            one.
          </p>
        </div>
      </div>
    </section>
  )
}
