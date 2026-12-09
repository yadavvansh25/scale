import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SEQUENCE_CONFIG = {
  totalFrames: 107,
  fps: 20,
  getFramePath: (index) =>
    `/founder-frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`,
}

const FOUNDER_PILLARS = ['Clean Engineering', 'Fast Delivery', 'Revenue First']

function drawFrameCover(canvas, img) {
  if (!canvas || !img || !img.complete || img.naturalWidth === 0) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const cw = canvas.width
  const ch = canvas.height
  if (cw === 0 || ch === 0) return

  const iw = img.naturalWidth
  const ih = img.naturalHeight

  const scale = Math.max(cw / iw, ch / ih)
  const drawW = iw * scale
  const drawH = ih * scale
  const dx = (cw - drawW) / 2
  const dy = (ch - drawH) / 2

  ctx.clearRect(0, 0, cw, ch)
  ctx.drawImage(img, dx, dy, drawW, drawH)
}

export default function Founder() {
  const sectionRef = useRef(null)
  const textColRef = useRef(null)
  const cardWrapRef = useRef(null)
  const canvasRef = useRef(null)
  const sigPathRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const cardWrap = cardWrapRef.current
    if (!section || !canvas || !cardWrap) return undefined

    let isDisposed = false
    const total = SEQUENCE_CONFIG.totalFrames
    const frames = new Array(total)
    const playhead = { frame: 0 }
    let targetFrame = 0
    let lastDrawnIndex = -1
    let lastRenderTime = 0
    const frameIntervalMs = 1000 / Math.max(1, SEQUENCE_CONFIG.fps)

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
      if (!cardWrap || !canvas) return
      const rect = cardWrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const nextW = Math.max(1, Math.round(rect.width * dpr))
      const nextH = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW
        canvas.height = nextH
        const img = findBestLoadedFrame(Math.round(playhead.frame))
        if (img) drawFrameCover(canvas, img)
      }
    }

    syncCanvasSize()
    const resizeObserver = new ResizeObserver(syncCanvasSize)
    resizeObserver.observe(cardWrap)

    // Preload JPG image sequence (1-based frame_001..frame_N)
    for (let i = 0; i < total; i++) {
      const img = new Image()
      img.decoding = 'async'
      img.src = SEQUENCE_CONFIG.getFramePath(i + 1)
      if (i === 0) {
        img.onload = () => {
          if (!isDisposed && lastDrawnIndex <= 0) {
            drawFrameCover(canvas, img)
            lastDrawnIndex = 0
          }
        }
      }
      frames[i] = img
    }

    const stepSequence = (time) => {
      if (isDisposed) return
      const nowMs = time * 1000
      if (nowMs - lastRenderTime < frameIntervalMs) return

      const currentIdx = Math.round(playhead.frame)
      if (currentIdx !== targetFrame) {
        const diff = targetFrame - playhead.frame
        playhead.frame += Math.abs(diff) < 0.35 ? diff : diff * 0.35
      }

      const drawIdx = Math.max(0, Math.min(total - 1, Math.round(playhead.frame)))
      if (drawIdx !== lastDrawnIndex) {
        const img = findBestLoadedFrame(drawIdx)
        if (img) {
          drawFrameCover(canvas, img)
          lastDrawnIndex = drawIdx
          lastRenderTime = nowMs
        }
      }
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Curtain Wipe Reveal on Sequence Card
        gsap.fromTo(
          cardWrap,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
              refreshPriority: 2,
            },
          }
        )

        // 2. Scroll-Scrubbed 20 FPS Image-Sequence Playhead
        ScrollTrigger.create({
          trigger: section,
          start: 'top 82%',
          end: 'bottom 20%',
          scrub: true,
          refreshPriority: 2,
          onUpdate: (self) => {
            targetFrame = Math.round(self.progress * (total - 1))
          },
        })

        gsap.ticker.add(stepSequence)

        // 3. Line-by-Line Leadership Text Stagger
        const lines = gsap.utils.toArray('.founder-line', textColRef.current)
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                once: true,
                refreshPriority: 2,
              },
            }
          )
        }

        // 4. SVG Signature Draw-On Effect
        if (sigPathRef.current) {
          const totalLength = sigPathRef.current.getTotalLength()
          gsap.set(sigPathRef.current, {
            strokeDasharray: totalLength,
            strokeDashoffset: totalLength,
          })
          gsap.to(sigPathRef.current, {
            strokeDashoffset: 0,
            duration: 1.25,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 74%',
              once: true,
              refreshPriority: 2,
            },
          })
        }
      })
    }, sectionRef)

    return () => {
      isDisposed = true
      gsap.ticker.remove(stepSequence)
      resizeObserver.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="py-24 bg-white border-t border-[#E5DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Leadership Column */}
        <div ref={textColRef} className="lg:col-span-7">
          <p className="founder-line text-xs font-bold uppercase tracking-[0.2em] text-[#B8252A]">
            LEADERSHIP · SCALE
          </p>

          <div className="mt-4 space-y-4">
            {/* Founder Block */}
            <div className="founder-line">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B8252A]">
                FOUNDER
              </p>
              <h2 className="font-['Archivo_Black'] uppercase text-4xl sm:text-5xl text-[#1B3A63] leading-[1.05] tracking-tight mt-1">
                UTSAV TRIPATHI
              </h2>
            </div>

            {/* Co-Founder Block */}
            <div className="founder-line">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1B3A63]/70">
                CO-FOUNDER
              </p>
              <h3 className="font-['Archivo_Black'] uppercase text-3xl sm:text-4xl text-[#1B3A63] leading-[1.05] tracking-tight mt-1">
                VANSH YADAV
              </h3>
            </div>
          </div>

          <blockquote className="founder-line text-xl sm:text-2xl text-[#2C251D] font-medium leading-relaxed mt-6 max-w-2xl">
            “We believe your website and software should be your hardest-working
            salesperson — not just an online brochure.”
          </blockquote>

          <div className="founder-line flex flex-wrap gap-3 mt-8">
            {FOUNDER_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="bg-[#FAF8F5] border border-[#E5DFD3] text-[#1B3A63] px-4 py-2 rounded-md text-sm font-semibold"
              >
                {pillar}
              </span>
            ))}
          </div>

          {/* Dual Credit + Animated SVG Signature Stroke */}
          <div className="founder-line mt-8 flex flex-wrap items-center gap-4">
            <svg
              viewBox="0 0 260 56"
              fill="none"
              aria-hidden="true"
              className="w-44 sm:w-52 h-11 text-[#1B3A63]"
            >
              <path
                ref={sigPathRef}
                d="M12 16 C18 32 23 44 27 46 C31 48 41 18 52 10 C55 24 53 38 56 42 C60 46 68 30 75 28 C82 26 82 39 88 39 C95 39 101 25 108 26 C113 27 113 38 118 38 C124 38 130 25 137 26 C144 27 143 39 150 38 C158 37 166 13 172 10 C176 22 174 37 179 38 C185 39 194 25 202 27 C209 29 211 39 219 37 C227 35 236 27 248 28"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#475569]">
              Utsav Tripathi · Vansh Yadav
            </span>
          </div>
        </div>

        {/* Right Scroll-Scrubbed 20 FPS Image-Sequence Canvas Card */}
        <div className="lg:col-span-5">
          <div
            ref={cardWrapRef}
            className="rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E5DFD3] shadow-xl aspect-[4/5] relative will-change-transform"
          >
            <canvas
              ref={canvasRef}
              aria-label="SCALE founders leadership showcase sequence"
              className="w-full h-full block"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
