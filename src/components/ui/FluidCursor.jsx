import { useEffect, useRef } from 'react'

// Curated SCALE palette: Gold, Sandstone Amber, Crimson, Royal Blue, Violet, Emerald
const PALETTE = [
  [242, 183, 5], // #F2B705 Warm Gold
  [217, 155, 56], // #D99B38 Sandstone Amber
  [184, 37, 42], // #B8252A Crimson
  [27, 58, 99], // #1B3A63 Royal Blue
  [139, 92, 246], // #8B5CF6 Violet
  [16, 185, 129], // #10B981 Emerald
]

const MAX_PARTICLES = 140
const LIFE_DURATION_SEC = 0.65

export default function FluidCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const coarseOnly =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(any-pointer: fine)').matches

    if (reducedMotion || coarseOnly) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let vw = window.innerWidth
    let vh = window.innerHeight

    const syncCanvasSize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(vw * dpr))
      canvas.height = Math.max(1, Math.round(vh * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    syncCanvasSize()

    const particles = []
    const pointer = {
      x: 0,
      y: 0,
      initialized: false,
      colorPos: 0,
    }

    const sampleColor = (pos) => {
      const len = PALETTE.length
      const idx = Math.floor(pos) % len
      const nextIdx = (idx + 1) % len
      const t = pos - Math.floor(pos)
      const a = PALETTE[idx]
      const b = PALETTE[nextIdx]
      return [
        Math.round(a[0] + (b[0] - a[0]) * t),
        Math.round(a[1] + (b[1] - a[1]) * t),
        Math.round(a[2] + (b[2] - a[2]) * t),
      ]
    }

    const spawnRibbonPoints = (clientX, clientY) => {
      if (!pointer.initialized) {
        pointer.initialized = true
        pointer.x = clientX
        pointer.y = clientY
        return
      }

      const dx = clientX - pointer.x
      const dy = clientY - pointer.y
      const dist = Math.hypot(dx, dy)
      if (dist < 1) return

      const steps = Math.max(1, Math.min(18, Math.ceil(dist / 6)))
      const vxBase = (dx / steps) * 0.28
      const vyBase = (dy / steps) * 0.28
      const moveAngle = Math.atan2(dy, dx)

      for (let i = 1; i <= steps; i++) {
        const t = i / steps
        const px = pointer.x + dx * t
        const py = pointer.y + dy * t

        pointer.colorPos = (pointer.colorPos + 0.015) % PALETTE.length
        const [r, g, b] = sampleColor(pointer.colorPos)

        // Offset slightly along alternating curl normal for organic swirling ribbon volume
        const curlSign = i % 2 === 0 ? 1 : -1
        const swirlOffset = (Math.random() - 0.5) * 4

        particles.push({
          x: px + swirlOffset,
          y: py + swirlOffset,
          vx: vxBase + (Math.random() - 0.5) * 0.45,
          vy: vyBase + (Math.random() - 0.5) * 0.45,
          angle: moveAngle + curlSign * (Math.PI * 0.5) + (Math.random() - 0.5) * 0.7,
          spin: curlSign * (1.8 + Math.random() * 1.4),
          startRadius: 16 + Math.random() * 6,
          endRadius: 46 + Math.random() * 16,
          life: 1,
          r,
          g,
          b,
        })
      }

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES)
      }

      pointer.x = clientX
      pointer.y = clientY
    }

    const onMouseMove = (e) => {
      spawnRibbonPoints(e.clientX, e.clientY)
    }

    const onTouchMove = (e) => {
      const touch = e.targetTouches?.[0]
      if (touch) {
        spawnRibbonPoints(touch.clientX, touch.clientY)
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('resize', syncCanvasSize, { passive: true })

    let lastTime = performance.now()
    let rafId = 0

    const renderFrame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      // Guarantee 100% transparent empty pixels on every single frame
      ctx.clearRect(0, 0, vw, vh)

      if (particles.length > 0) {
        const drag = Math.pow(0.06, dt)

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]
          p.life -= dt / LIFE_DURATION_SEC
          if (p.life <= 0) {
            particles.splice(i, 1)
            continue
          }

          // Smooth curl/swirl drift + fluid drag
          p.angle += p.spin * dt
          p.vx = p.vx * drag + Math.cos(p.angle) * (18 * dt)
          p.vy = p.vy * drag + Math.sin(p.angle) * (18 * dt)
          p.x += p.vx * (dt * 60)
          p.y += p.vy * (dt * 60)

          const progress = 1 - p.life
          const radius = p.startRadius + (p.endRadius - p.startRadius) * progress
          // Peak center alpha ~0.40 tapering smoothly to 0.0
          const centerAlpha = Math.pow(p.life, 1.35) * 0.4

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
          grad.addColorStop(0, `rgba(${p.r}, ${p.g}, ${p.b}, ${centerAlpha.toFixed(3)})`)
          grad.addColorStop(
            0.48,
            `rgba(${p.r}, ${p.g}, ${p.b}, ${(centerAlpha * 0.45).toFixed(3)})`
          )
          grad.addColorStop(1, `rgba(${p.r}, ${p.g}, ${p.b}, 0)`)

          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ background: 'transparent' }}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-50"
    />
  )
}
