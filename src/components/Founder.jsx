import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SEQUENCE_CONFIG = {
  totalFrames: 107,
  getFramePath: (index) =>
    `/founder-frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`,
}

function drawFrameContain(canvas, img) {
  if (!canvas || !img || !img.complete || img.naturalWidth === 0) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const cw = canvas.width
  const ch = canvas.height
  if (cw === 0 || ch === 0) return

  const iw = img.naturalWidth
  const ih = img.naturalHeight

  const scale = Math.min(cw / iw, ch / ih)
  const drawW = iw * scale
  const drawH = ih * scale
  const dx = (cw - drawW) / 2
  const dy = (ch - drawH) / 2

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

  useEffect(() => {
    const section = sectionRef.current
    const pinWrap = pinWrapRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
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
        if (img) drawFrameContain(canvas, img)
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
            drawFrameContain(canvas, img)
            lastDrawnIndex = 0
          }
        }
      }
      frames[i] = img
    }

    const stepSequence = (_time, deltaTimeMs) => {
      if (isDisposed) return
      const dt = Math.min(0.05, (deltaTimeMs || 16.67) / 1000)
      const damping = 1 - Math.exp(-dt * 18)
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
          drawFrameContain(canvas, img)
          lastDrawnIndex = drawIdx
        }
      }
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: pinWrap,
          start: 'top top',
          end: '+=1500',
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          onUpdate: (self) => {
            targetFrame = Math.round(self.progress * (total - 1))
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
        className="h-svh w-full flex items-center justify-center bg-black py-10 sm:py-14 px-4 sm:px-8"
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
      </div>
    </section>
  )
}
