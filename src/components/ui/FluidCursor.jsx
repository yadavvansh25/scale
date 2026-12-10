import { useEffect, useRef, useState } from 'react'

const PIXEL_SIZE = 16
const CELL_GAP = 2
const DRAW_SIZE = PIXEL_SIZE - CELL_GAP
const FADE_DURATION_SEC = 0.4

// Espresso Brown (#3E2212) trailing cells + Sandstone Gold (#D99B38) leading spark
const ESPRESSO = [62, 34, 18]
const SANDSTONE_GOLD = [217, 155, 56]

function mixChannel(a, b, t) {
  return Math.round(a + (b - a) * t)
}

function isDesktopFinePointer() {
  if (typeof window === 'undefined') return false
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const isTouchOrMobile =
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches ||
    window.innerWidth < 768
  return !reducedMotion && !isTouchOrMobile
}

export default function FluidCursor() {
  const canvasRef = useRef(null)
  const [enabled, setEnabled] = useState(isDesktopFinePointer)

  useEffect(() => {
    const syncAvailability = () => {
      setEnabled(isDesktopFinePointer())
    }
    window.addEventListener('resize', syncAvailability, { passive: true })
    return () => window.removeEventListener('resize', syncAvailability)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    if (!isDesktopFinePointer()) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let vw = window.innerWidth
    let vh = window.innerHeight

    // Render crisp 14px-16px grid squares at dpr = 1 (75% less GPU fill work on Retina)
    const syncCanvasSize = () => {
      vw = Math.max(1, window.innerWidth)
      vh = Math.max(1, window.innerHeight)
      canvas.width = vw
      canvas.height = vh
      ctx.setTransform(1, 0, 0, 1, 0, 0)
    }

    syncCanvasSize()

    const activeCells = new Map()
    const prevCell = { col: 0, row: 0, initialized: false }
    let lastTime = performance.now()
    let rafId = 0

    const activateCell = (col, row) => {
      const key = `${col},${row}`
      activeCells.set(key, { col, row, alpha: 1.0 })
    }

    const traceBresenham = (x0, y0, x1, y1) => {
      let cx = x0
      let cy = y0
      const dx = Math.abs(x1 - cx)
      const dy = Math.abs(y1 - cy)
      const sx = cx < x1 ? 1 : -1
      const sy = cy < y1 ? 1 : -1
      let err = dx - dy

      let guard = 0
      while (guard++ < 120) {
        activateCell(cx, cy)
        if (cx === x1 && cy === y1) break
        const e2 = 2 * err
        if (e2 > -dy) {
          err -= dy
          cx += sx
        }
        if (e2 < dx) {
          err += dx
          cy += sy
        }
      }
    }

    const renderFrame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      ctx.clearRect(0, 0, vw, vh)

      if (activeCells.size > 0) {
        const decay = dt / FADE_DURATION_SEC
        const halfGap = CELL_GAP / 2

        for (const [key, cell] of activeCells) {
          cell.alpha -= decay
          if (cell.alpha <= 0) {
            activeCells.delete(key)
            continue
          }

          const goldWeight = Math.max(0, Math.min(1, (cell.alpha - 0.65) / 0.35))
          const r = mixChannel(ESPRESSO[0], SANDSTONE_GOLD[0], goldWeight)
          const g = mixChannel(ESPRESSO[1], SANDSTONE_GOLD[1], goldWeight)
          const b = mixChannel(ESPRESSO[2], SANDSTONE_GOLD[2], goldWeight)

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(cell.alpha * 0.85).toFixed(3)})`
          ctx.fillRect(
            cell.col * PIXEL_SIZE + halfGap,
            cell.row * PIXEL_SIZE + halfGap,
            DRAW_SIZE,
            DRAW_SIZE
          )
        }
      }

      // Idle-pause RAF loop automatically when no active pixels remain
      if (activeCells.size > 0) {
        rafId = requestAnimationFrame(renderFrame)
      } else {
        rafId = 0
      }
    }

    const startLoopIfIdle = () => {
      if (!rafId) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    const onMouseMove = (e) => {
      const col = Math.floor(e.clientX / PIXEL_SIZE)
      const row = Math.floor(e.clientY / PIXEL_SIZE)

      if (!prevCell.initialized) {
        prevCell.initialized = true
        prevCell.col = col
        prevCell.row = row
        activateCell(col, row)
        startLoopIfIdle()
        return
      }

      if (col === prevCell.col && row === prevCell.row) {
        activateCell(col, row)
        startLoopIfIdle()
        return
      }

      traceBresenham(prevCell.col, prevCell.row, col, row)
      prevCell.col = col
      prevCell.row = row
      startLoopIfIdle()
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('resize', syncCanvasSize, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ background: 'transparent' }}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-50"
    />
  )
}
