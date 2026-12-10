import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { cn } from '../../lib/utils'

const RADIUS = 0.16
const FOLD_ANGLE = -0.4

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_currTex;
uniform sampler2D u_nextTex;
uniform float u_aspect;
uniform float u_currAspect;
uniform float u_nextAspect;
uniform vec2 u_dir;
uniform float u_fold;
uniform float u_radius;
uniform float u_turning;
uniform float u_shade;
uniform vec3 u_paper;

const float PI = 3.14159265359;

bool inBounds(vec2 p) {
  return abs(p.x) <= 0.5 * u_aspect && abs(p.y) <= 0.5;
}

vec2 toSheetUV(vec2 p) {
  return p / vec2(u_aspect, 1.0) + 0.5;
}

vec2 coverUV(vec2 uv, float boxAspect, float imgAspect) {
  vec2 c = uv - 0.5;
  if (boxAspect > imgAspect) {
    c.y *= imgAspect / boxAspect;
  } else {
    c.x *= boxAspect / imgAspect;
  }
  return c + 0.5;
}

vec4 sampleNextWithShadow(vec2 uv, float d) {
  vec3 nextCol = texture2D(u_nextTex, coverUV(uv, u_aspect, u_nextAspect)).rgb;
  // Soft cylindrical drop shadow + contact occlusion cast onto next sheet
  float distToCyl = max(0.0, d - u_radius * 0.35);
  float drop = exp(-distToCyl * 10.5) * 0.42 * u_turning * u_shade;
  float creaseShadow = exp(-max(0.0, d) * 28.0) * 0.25 * u_turning * u_shade;
  nextCol *= (1.0 - clamp(drop + creaseShadow, 0.0, 0.58));
  return vec4(nextCol, 1.0);
}

void main() {
  vec2 p = (v_uv - 0.5) * vec2(u_aspect, 1.0);

  if (u_turning < 0.5) {
    vec2 uv = coverUV(v_uv, u_aspect, u_currAspect);
    gl_FragColor = vec4(texture2D(u_currTex, uv).rgb, 1.0);
    return;
  }

  float d = dot(p, u_dir) - u_fold;
  float R = u_radius;

  // 1. To the top-left of the fold crease (d < 0): either flipped-back paper tail or flat front page
  if (d < 0.0) {
    // Flipped-back tail sitting at z = 2R
    float sTail = PI * R - d;
    vec2 pOrigTail = p + (sTail - d) * u_dir;
    if (inBounds(pOrigTail)) {
      float rollShade = 0.88 + 0.12 * smoothstep(-0.08, 0.0, d);
      float edgeGlow = 0.04 * exp(d * 18.0);
      vec3 backCol = u_paper * rollShade + vec3(edgeGlow);
      gl_FragColor = vec4(clamp(backCol, 0.0, 1.0), 1.0);
      return;
    }

    // Flat uncurled front sheet
    if (inBounds(p)) {
      vec2 uv = coverUV(toSheetUV(p), u_aspect, u_currAspect);
      gl_FragColor = vec4(texture2D(u_currTex, uv).rgb, 1.0);
      return;
    }

    gl_FragColor = sampleNextWithShadow(v_uv, d);
    return;
  }

  // 2. Inside cylindrical curl strip (0 <= d <= R)
  if (d <= R) {
    float xRatio = clamp(d / R, 0.0, 1.0);
    float angle = asin(xRatio);

    // Upper half of cylinder (theta = PI - angle -> z > R): paper backing #FAF6F0
    float sTop = (PI - angle) * R;
    vec2 pOrigTop = p + (sTop - d) * u_dir;
    if (inBounds(pOrigTop)) {
      // Cylindrical diffuse shading + smooth roll specular highlight near cylinder crest
      float cosT = cos(angle);
      float light = 0.72 + 0.28 * cosT;
      float highlight = pow(max(0.0, sin(angle)), 3.0) * 0.16;
      // Gutter occlusion subtly darkens very inner crease
      float gutter = 1.0 - 0.14 * exp(-d * 40.0);
      vec3 backCol = u_paper * light * gutter + vec3(highlight);
      gl_FragColor = vec4(clamp(backCol, 0.0, 1.0), 1.0);
      return;
    }

    // Lower front half of cylinder (theta = angle -> z < R): front artwork curving into shadow
    float sFront = angle * R;
    vec2 pOrigFront = p + (sFront - d) * u_dir;
    if (inBounds(pOrigFront)) {
      vec2 uv = coverUV(toSheetUV(pOrigFront), u_aspect, u_currAspect);
      vec3 col = texture2D(u_currTex, uv).rgb;
      float shade = 0.65 + 0.35 * cos(angle);
      gl_FragColor = vec4(col * shade, 1.0);
      return;
    }

    // Cylinder ends do not cover this pixel -> next sheet with cylinder shadow
    gl_FragColor = sampleNextWithShadow(v_uv, d);
    return;
  }

  // 3. Past cylinder outer silhouette (d > R): reveal next sheet with trailing cylinder shadow
  gl_FragColor = sampleNextWithShadow(v_uv, d);
}
`

function hexToRgbNorm(hex) {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return [0.98, 0.965, 0.941]
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255]
}

function foldDir(angleRad) {
  return [Math.cos(angleRad), Math.sin(angleRad)]
}

function foldEnds(dir, aspect, radius) {
  const hw = 0.5 * aspect
  const hh = 0.5
  const corners = [
    [-hw, -hh],
    [hw, -hh],
    [-hw, hh],
    [hw, hh],
  ]
  let lo = Infinity
  let hi = -Infinity
  for (const [cx, cy] of corners) {
    const proj = cx * dir[0] + cy * dir[1]
    if (proj < lo) lo = proj
    if (proj > hi) hi = proj
  }
  return {
    lo,
    hi,
    rest: hi + 0.015,
    gone: lo - Math.PI * radius - 0.03,
  }
}

function shadeFor(fold, lo, radius) {
  const span = Math.max(0.001, Math.PI * radius)
  const distPastLo = Math.max(0, fold - (lo - span))
  return Math.max(0, Math.min(1, distPastLo / span))
}

function mapScrollProgress(p, totalSheets) {
  if (totalSheets <= 1) {
    return { currIdx: 0, nextIdx: 0, t: 0, activeIdx: 0 }
  }
  // Exact 2-transition schedule for 3 sheets:
  // Transition 0 -> 1 across 0.05..0.48
  // Transition 1 -> 2 across 0.52..0.95
  if (totalSheets === 3) {
    if (p <= 0.05) return { currIdx: 0, nextIdx: 1, t: 0, activeIdx: 0 }
    if (p < 0.48) {
      const t = (p - 0.05) / (0.48 - 0.05)
      return {
        currIdx: 0,
        nextIdx: 1,
        t,
        activeIdx: t >= 0.55 ? 1 : 0,
      }
    }
    if (p <= 0.52) return { currIdx: 1, nextIdx: 2, t: 0, activeIdx: 1 }
    if (p < 0.95) {
      const t = (p - 0.52) / (0.95 - 0.52)
      return {
        currIdx: 1,
        nextIdx: 2,
        t,
        activeIdx: t >= 0.55 ? 2 : 1,
      }
    }
    return { currIdx: 2, nextIdx: 2, t: 0, activeIdx: 2 }
  }

  // Generic N-sheet mapping fallback
  const maxStep = totalSheets - 1
  const scaled = Math.max(0, Math.min(maxStep, p * maxStep))
  const currIdx = Math.min(maxStep - 1, Math.floor(scaled))
  const nextIdx = currIdx + 1
  const t = scaled - currIdx
  return {
    currIdx,
    nextIdx,
    t,
    activeIdx: t >= 0.55 ? nextIdx : currIdx,
  }
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function PaperCurlCarousel({
  items = [],
  scrollProgress,
  activeIndex: controlledIndex,
  onActiveChange,
  paper = '#FAF6F0',
  className,
}) {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const touchRef = useRef(null)

  const [internalIndex, setInternalIndex] = useState(0)
  const activeEmitRef = useRef(0)

  const interactiveIndex = controlledIndex ?? internalIndex

  // WebGL persistent engine state
  const glStateRef = useRef(null)
  const animStateRef = useRef({
    currIdx: 0,
    nextIdx: items.length > 1 ? 1 : 0,
    t: 0,
    rafId: 0,
    turning: false,
  })

  const drawStateRef = useRef(null)

  const emitActive = useCallback(
    (idx) => {
      if (idx !== activeEmitRef.current) {
        activeEmitRef.current = idx
        onActiveChange?.(idx)
      }
    },
    [onActiveChange]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const animState = animStateRef.current
    if (!canvas || !container || items.length === 0) return undefined

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    })

    if (!gl) {
      canvas.style.display = 'none'
      return undefined
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) {
      canvas.style.display = 'none'
      return undefined
    }

    const prog = gl.createProgram()
    if (!prog) {
      canvas.style.display = 'none'
      return undefined
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      canvas.style.display = 'none'
      return undefined
    }

    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const locs = {
      currTex: gl.getUniformLocation(prog, 'u_currTex'),
      nextTex: gl.getUniformLocation(prog, 'u_nextTex'),
      aspect: gl.getUniformLocation(prog, 'u_aspect'),
      currAspect: gl.getUniformLocation(prog, 'u_currAspect'),
      nextAspect: gl.getUniformLocation(prog, 'u_nextAspect'),
      dir: gl.getUniformLocation(prog, 'u_dir'),
      fold: gl.getUniformLocation(prog, 'u_fold'),
      radius: gl.getUniformLocation(prog, 'u_radius'),
      turning: gl.getUniformLocation(prog, 'u_turning'),
      shade: gl.getUniformLocation(prog, 'u_shade'),
      paper: gl.getUniformLocation(prog, 'u_paper'),
    }

    const textures = items.map((item) => {
      const tex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      // 1x1 warm ivory placeholder pixel until PNG finishes decoding
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([250, 246, 240, 255])
      )
      return { tex, aspect: 4 / 3, loaded: false, src: item.src }
    })

    const paperRgb = hexToRgbNorm(paper)
    const dir = foldDir(FOLD_ANGLE)

    const state = {
      gl,
      prog,
      vs,
      fs,
      buf,
      locs,
      textures,
      aspect: 4 / 3,
      dir,
      paperRgb,
      disposed: false,
    }
    glStateRef.current = state

    const drawFrame = (currIdx, nextIdx, t) => {
      if (state.disposed) return
      const currItem = state.textures[currIdx] || state.textures[0]
      const nextItem = state.textures[nextIdx] || currItem
      if (!currItem || !nextItem) return

      const clampedT = Math.max(0, Math.min(1, t))
      const ends = foldEnds(state.dir, state.aspect, RADIUS)
      const fold = ends.rest + (ends.gone - ends.rest) * clampedT
      const isTurning = clampedT > 0.002 && clampedT < 0.998 ? 1 : 0
      const shade = shadeFor(fold, ends.lo, RADIUS)

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(state.paperRgb[0], state.paperRgb[1], state.paperRgb[2], 1)
      gl.clear(gl.COLOR_BUFFER_BIT)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, currItem.tex)
      gl.uniform1i(locs.currTex, 0)

      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, nextItem.tex)
      gl.uniform1i(locs.nextTex, 1)

      gl.uniform1f(locs.aspect, state.aspect)
      gl.uniform1f(locs.currAspect, currItem.aspect)
      gl.uniform1f(locs.nextAspect, nextItem.aspect)
      gl.uniform2f(locs.dir, state.dir[0], state.dir[1])
      gl.uniform1f(locs.fold, fold)
      gl.uniform1f(locs.radius, RADIUS)
      gl.uniform1f(locs.turning, isTurning)
      gl.uniform1f(locs.shade, shade)
      gl.uniform3f(locs.paper, ...state.paperRgb)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    drawStateRef.current = drawFrame

    const syncSize = () => {
      if (state.disposed) return
      const rect = container.getBoundingClientRect()
      const w = Math.max(1, rect.width)
      const h = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      state.aspect = w / h

      const cur = animStateRef.current
      drawFrame(cur.currIdx, cur.nextIdx, cur.t)
    }

    syncSize()
    const ro = new ResizeObserver(syncSize)
    ro.observe(container)

    let imageObjs = []
    let texturesStarted = false

    const startTextureLoad = () => {
      if (texturesStarted || state.disposed) return
      texturesStarted = true
      imageObjs = items.map((item, idx) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (state.disposed) return
          const entry = state.textures[idx]
          if (!entry) return
          entry.aspect =
            img.naturalWidth && img.naturalHeight
              ? img.naturalWidth / img.naturalHeight
              : 4 / 3
          entry.loaded = true

          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
          gl.bindTexture(gl.TEXTURE_2D, entry.tex)
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            img
          )

          const cur = animStateRef.current
          drawFrame(cur.currIdx, cur.nextIdx, cur.t)
        }
        img.src = item.src
        return img
      })
    }

    let io = null
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startTextureLoad()
            io?.disconnect()
          }
        },
        { rootMargin: '500px 0px' }
      )
      io.observe(container)
    } else {
      startTextureLoad()
    }

    return () => {
      state.disposed = true
      ro.disconnect()
      io?.disconnect()
      imageObjs.forEach((img) => {
        img.onload = null
      })
      if (animState.rafId) {
        cancelAnimationFrame(animState.rafId)
      }
      state.textures.forEach((entry) => gl.deleteTexture(entry.tex))
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      glStateRef.current = null
      drawStateRef.current = null
    }
  }, [items, paper])

  // Continuous Scroll-Driven Fold Mode (supports either number or Framer MotionValue)
  useEffect(() => {
    if (scrollProgress === undefined || scrollProgress === null) return undefined

    const applyProgress = (rawVal) => {
      const p = Math.max(0, Math.min(1, Number(rawVal) || 0))
      const mapped = mapScrollProgress(p, items.length)
      animStateRef.current.currIdx = mapped.currIdx
      animStateRef.current.nextIdx = mapped.nextIdx
      animStateRef.current.t = shouldReduceMotion ? 0 : mapped.t

      const drawIdx = shouldReduceMotion ? mapped.activeIdx : mapped.currIdx
      drawStateRef.current?.(drawIdx, mapped.nextIdx, animStateRef.current.t)
      emitActive(mapped.activeIdx)
    }

    if (typeof scrollProgress === 'number') {
      applyProgress(scrollProgress)
      return undefined
    }

    if (typeof scrollProgress?.get === 'function' && typeof scrollProgress?.on === 'function') {
      applyProgress(scrollProgress.get())
      const unsubscribe = scrollProgress.on('change', applyProgress)
      return () => unsubscribe?.()
    }

    return undefined
  }, [scrollProgress, items.length, shouldReduceMotion, emitActive])

  // Interactive Tap / Swipe Spring Curl Mode (when scrollProgress is omitted, e.g. Mobile)
  const prevInteractiveRef = useRef(interactiveIndex)
  useEffect(() => {
    if (scrollProgress !== undefined && scrollProgress !== null) return undefined
    const animState = animStateRef.current
    const prevIdx = prevInteractiveRef.current
    const targetIdx = interactiveIndex
    prevInteractiveRef.current = targetIdx

    if (prevIdx === targetIdx || shouldReduceMotion) {
      if (animState.rafId) {
        cancelAnimationFrame(animState.rafId)
      }
      animState.currIdx = targetIdx
      animState.nextIdx = targetIdx
      animState.t = 0
      drawStateRef.current?.(targetIdx, targetIdx, 0)
      return undefined
    }

    const forward =
      targetIdx > prevIdx && !(prevIdx === 0 && targetIdx === items.length - 1)
    const isWrapForward = prevIdx === items.length - 1 && targetIdx === 0

    const animateForward = forward || isWrapForward
    if (animState.rafId) {
      cancelAnimationFrame(animState.rafId)
    }

    const durationMs = 560
    const startTime = performance.now()

    const step = (now) => {
      const raw = Math.min(1, (now - startTime) / durationMs)
      // Smooth easeInOutCubic
      const eased =
        raw < 0.5
          ? 4 * raw * raw * raw
          : 1 - Math.pow(-2 * raw + 2, 3) / 2

      if (animateForward) {
        animState.currIdx = prevIdx
        animState.nextIdx = targetIdx
        animState.t = eased
        drawStateRef.current?.(prevIdx, targetIdx, eased)
      } else {
        // Reverse uncurl when going backward
        animState.currIdx = targetIdx
        animState.nextIdx = prevIdx
        animState.t = 1 - eased
        drawStateRef.current?.(targetIdx, prevIdx, 1 - eased)
      }

      if (raw < 1) {
        animState.rafId = requestAnimationFrame(step)
      } else {
        animState.currIdx = targetIdx
        animState.nextIdx = targetIdx
        animState.t = 0
        drawStateRef.current?.(targetIdx, targetIdx, 0)
      }
    }

    animState.rafId = requestAnimationFrame(step)
    return () => {
      if (animState.rafId) {
        cancelAnimationFrame(animState.rafId)
      }
    }
  }, [interactiveIndex, items.length, scrollProgress, shouldReduceMotion])

  const stepInteractive = useCallback(
    (delta) => {
      if (items.length <= 1) return
      if (scrollProgress !== undefined && scrollProgress !== null) return
      const next = (interactiveIndex + delta + items.length) % items.length
      if (controlledIndex === undefined) {
        setInternalIndex(next)
      }
      onActiveChange?.(next)
    },
    [controlledIndex, interactiveIndex, items.length, onActiveChange, scrollProgress]
  )

  const handleTouchStart = (e) => {
    if (scrollProgress !== undefined && scrollProgress !== null) return
    const touch = e.touches[0]
    if (!touch) return
    touchRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e) => {
    if (!touchRef.current) return
    const touch = e.changedTouches[0]
    if (!touch) {
      touchRef.current = null
      return
    }
    const dx = touch.clientX - touchRef.current.x
    const dy = touch.clientY - touchRef.current.y
    touchRef.current = null
    if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy)) {
      stepInteractive(dx < 0 ? 1 : -1)
    }
  }

  const fallbackItem = items[interactiveIndex] || items[0]

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn(
        'relative w-full h-full overflow-hidden touch-pan-y select-none',
        className
      )}
      style={{ backgroundColor: paper }}
    >
      {fallbackItem && (
        <img
          src={fallbackItem.src}
          alt={fallbackItem.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover block"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-label={
          fallbackItem
            ? `${fallbackItem.title} industry showcase`
            : 'Industry showcase'
        }
        className="absolute inset-0 z-10 w-full h-full block"
      />
    </div>
  )
}
