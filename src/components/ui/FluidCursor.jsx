import { useEffect, useRef } from 'react'

const FLUID_CONFIG = {
  SIM_RESOLUTION: 128,
  DYE_RESOLUTION: 1024,
  DENSITY_DISSIPATION: 2.8,
  VELOCITY_DISSIPATION: 1.8,
  PRESSURE: 0.8,
  PRESSURE_ITERATIONS: 20,
  CURL: 5,
  SPLAT_RADIUS: 0.25,
  SPLAT_FORCE: 6000,
  TRANSPARENT: true,
}

// Rich saturated RGB colours (0.25-0.95 range) tuned for light #FAF8F5 + dark sections
const PALETTE = [
  { r: 0.95, g: 0.70, b: 0.08 }, // Vivid Gold
  { r: 0.88, g: 0.18, b: 0.25 }, // Crimson Red
  { r: 0.16, g: 0.42, b: 0.94 }, // Royal Blue
  { r: 0.10, g: 0.78, b: 0.48 }, // Crisp Emerald
  { r: 0.88, g: 0.24, b: 0.76 }, // Vibrant Magenta
]

function scaleByPixelRatio(value) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  return Math.floor(value * dpr)
}

function getSupportedFormat(gl, internalFormat, format, type, filterParam) {
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filterParam)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filterParam)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null)

  const fbo = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    texture,
    0
  )

  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  gl.deleteFramebuffer(fbo)
  gl.deleteTexture(texture)
  return status === gl.FRAMEBUFFER_COMPLETE
}

function getWebGLContext(canvas) {
  const params = {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
    premultipliedAlpha: false,
  }

  let gl = canvas.getContext('webgl2', params)
  const isWebGL2 = Boolean(gl)
  if (!isWebGL2) {
    gl =
      canvas.getContext('webgl', params) ||
      canvas.getContext('experimental-webgl', params)
  }
  if (!gl) return null

  let halfFloatTexType = null
  let supportLinearFiltering = false

  if (isWebGL2) {
    gl.getExtension('EXT_color_buffer_float')
    supportLinearFiltering = Boolean(gl.getExtension('OES_texture_float_linear'))
    halfFloatTexType = gl.HALF_FLOAT
  } else {
    const halfFloat = gl.getExtension('OES_texture_half_float')
    supportLinearFiltering = Boolean(
      gl.getExtension('OES_texture_half_float_linear')
    )
    halfFloatTexType = halfFloat ? halfFloat.HALF_FLOAT_OES : null
  }

  if (!halfFloatTexType) return null

  gl.clearColor(0, 0, 0, 0)

  const filterParam = supportLinearFiltering ? gl.LINEAR : gl.NEAREST
  let formatRGBA = null
  let formatRG = null
  let formatR = null

  if (isWebGL2) {
    if (getSupportedFormat(gl, gl.RGBA16F, gl.RGBA, halfFloatTexType, filterParam)) {
      formatRGBA = { internalFormat: gl.RGBA16F, format: gl.RGBA }
    }
    if (getSupportedFormat(gl, gl.RG16F, gl.RG, halfFloatTexType, filterParam)) {
      formatRG = { internalFormat: gl.RG16F, format: gl.RG }
    } else if (formatRGBA) {
      formatRG = formatRGBA
    }
    if (getSupportedFormat(gl, gl.R16F, gl.RED, halfFloatTexType, filterParam)) {
      formatR = { internalFormat: gl.R16F, format: gl.RED }
    } else if (formatRG) {
      formatR = formatRG
    }
  } else {
    if (getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType, filterParam)) {
      formatRGBA = { internalFormat: gl.RGBA, format: gl.RGBA }
      formatRG = formatRGBA
      formatR = formatRGBA
    }
  }

  if (!formatRGBA || !formatRG || !formatR) return null

  return {
    gl,
    ext: {
      formatRGBA,
      formatRG,
      formatR,
      halfFloatTexType,
      supportLinearFiltering,
    },
  }
}

function compileShader(gl, type, source, keywords = []) {
  const prefix = keywords.map((kw) => `#define ${kw}\n`).join('')
  const shader = gl.createShader(type)
  gl.shaderSource(shader, prefix + source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createProgram(gl, vertexShader, fragmentShader) {
  if (!vertexShader || !fragmentShader) return null
  const program = gl.createProgram()
  gl.attachShader(program, vertexShader)
  gl.attachShader(program, fragmentShader)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }

  const uniforms = {}
  const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS)
  for (let i = 0; i < uniformCount; i++) {
    const info = gl.getActiveUniform(program, i)
    if (info) {
      uniforms[info.name] = gl.getUniformLocation(program, info.name)
    }
  }
  return { program, uniforms }
}

const BASE_VERTEX_SHADER = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`

const CLEAR_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`

const DISPLAY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTexture;

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float a = max(c.r, max(c.g, c.b));
    float alpha = clamp((a - 0.012) * 1.18, 0.0, 0.92);
    gl_FragColor = vec4(c, alpha);
  }
`

const SPLAT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`

const ADVECTION_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform vec2 dyeTexelSize;
  uniform float dt;
  uniform float dissipation;

  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main () {
    #ifdef MANUAL_FILTERING
      vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
      vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
      vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
      vec4 result = texture2D(uSource, coord);
    #endif
    float decay = 1.0 + dissipation * dt;
    gl_FragColor = result / decay;
  }
`

const DIVERGENCE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`

const CURL_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`

const VORTICITY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`

const PRESSURE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`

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

    const context = getWebGLContext(canvas)
    if (!context) return undefined

    const { gl, ext } = context

    const isMobileViewport = window.innerWidth < 768
    const dyeResolution = isMobileViewport ? 512 : FLUID_CONFIG.DYE_RESOLUTION

    const getResolution = (resolution) => {
      let aspectRatio = gl.drawingBufferWidth / Math.max(1, gl.drawingBufferHeight)
      if (aspectRatio < 1) aspectRatio = 1 / aspectRatio
      const min = Math.round(resolution)
      const max = Math.round(resolution * aspectRatio)
      return gl.drawingBufferWidth > gl.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max }
    }

    const createFBO = (w, h, internalFormat, format, type, param) => {
      gl.activeTexture(gl.TEXTURE0)
      const texture = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null)

      const fbo = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      )
      gl.viewport(0, 0, w, h)
      gl.clear(gl.COLOR_BUFFER_BIT)

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach: (id) => {
          gl.activeTexture(gl.TEXTURE0 + id)
          gl.bindTexture(gl.TEXTURE_2D, texture)
          return id
        },
        destroy: () => {
          gl.deleteFramebuffer(fbo)
          gl.deleteTexture(texture)
        },
      }
    }

    const createDoubleFBO = (w, h, internalFormat, format, type, param) => {
      let fbo1 = createFBO(w, h, internalFormat, format, type, param)
      let fbo2 = createFBO(w, h, internalFormat, format, type, param)
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1
        },
        set read(value) {
          fbo1 = value
        },
        get write() {
          return fbo2
        },
        set write(value) {
          fbo2 = value
        },
        swap() {
          const temp = fbo1
          fbo1 = fbo2
          fbo2 = temp
        },
        destroy() {
          fbo1.destroy()
          fbo2.destroy()
        },
      }
    }

    // Fullscreen quad buffers
    const vertexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    )

    const indexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      gl.STATIC_DRAW
    )

    const baseVertexShader = compileShader(gl, gl.VERTEX_SHADER, BASE_VERTEX_SHADER)
    const filteringKeywords = ext.supportLinearFiltering ? [] : ['MANUAL_FILTERING']

    const programs = {
      clear: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, CLEAR_SHADER)
      ),
      display: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, DISPLAY_SHADER)
      ),
      splat: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, SPLAT_SHADER)
      ),
      advection: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, ADVECTION_SHADER, filteringKeywords)
      ),
      divergence: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, DIVERGENCE_SHADER)
      ),
      curl: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, CURL_SHADER)
      ),
      vorticity: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, VORTICITY_SHADER)
      ),
      pressure: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, PRESSURE_SHADER)
      ),
      gradientSubtract: createProgram(
        gl,
        baseVertexShader,
        compileShader(gl, gl.FRAGMENT_SHADER, GRADIENT_SUBTRACT_SHADER)
      ),
    }

    if (Object.values(programs).some((p) => !p)) {
      return undefined
    }

    const blit = (target) => {
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      } else {
        gl.viewport(0, 0, target.width, target.height)
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo)
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0)
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(0)

    const syncCanvasSize = () => {
      const nextW = scaleByPixelRatio(window.innerWidth)
      const nextH = scaleByPixelRatio(window.innerHeight)
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW
        canvas.height = nextH
        return true
      }
      return false
    }

    syncCanvasSize()

    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST
    let simRes = getResolution(FLUID_CONFIG.SIM_RESOLUTION)
    let dyeRes = getResolution(dyeResolution)

    let dye = createDoubleFBO(
      dyeRes.width,
      dyeRes.height,
      ext.formatRGBA.internalFormat,
      ext.formatRGBA.format,
      ext.halfFloatTexType,
      filtering
    )
    let velocity = createDoubleFBO(
      simRes.width,
      simRes.height,
      ext.formatRG.internalFormat,
      ext.formatRG.format,
      ext.halfFloatTexType,
      filtering
    )
    let divergence = createFBO(
      simRes.width,
      simRes.height,
      ext.formatR.internalFormat,
      ext.formatR.format,
      ext.halfFloatTexType,
      gl.NEAREST
    )
    let curl = createFBO(
      simRes.width,
      simRes.height,
      ext.formatR.internalFormat,
      ext.formatR.format,
      ext.halfFloatTexType,
      gl.NEAREST
    )
    let pressure = createDoubleFBO(
      simRes.width,
      simRes.height,
      ext.formatR.internalFormat,
      ext.formatR.format,
      ext.halfFloatTexType,
      gl.NEAREST
    )

    const rebuildFBOs = () => {
      simRes = getResolution(FLUID_CONFIG.SIM_RESOLUTION)
      dyeRes = getResolution(dyeResolution)
      dye.destroy()
      velocity.destroy()
      divergence.destroy()
      curl.destroy()
      pressure.destroy()

      dye = createDoubleFBO(
        dyeRes.width,
        dyeRes.height,
        ext.formatRGBA.internalFormat,
        ext.formatRGBA.format,
        ext.halfFloatTexType,
        filtering
      )
      velocity = createDoubleFBO(
        simRes.width,
        simRes.height,
        ext.formatRG.internalFormat,
        ext.formatRG.format,
        ext.halfFloatTexType,
        filtering
      )
      divergence = createFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      )
      curl = createFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      )
      pressure = createDoubleFBO(
        simRes.width,
        simRes.height,
        ext.formatR.internalFormat,
        ext.formatR.format,
        ext.halfFloatTexType,
        gl.NEAREST
      )
    }

    const pointer = {
      texcoordX: 0,
      texcoordY: 0,
      prevTexcoordX: 0,
      prevTexcoordY: 0,
      deltaX: 0,
      deltaY: 0,
      moved: false,
      initialized: false,
      colorIndex: 0,
      colorBlend: 0,
    }

    const getSmoothPaletteColor = () => {
      const idx = Math.floor(pointer.colorIndex) % PALETTE.length
      const nextIdx = (idx + 1) % PALETTE.length
      const t = pointer.colorBlend
      const a = PALETTE[idx]
      const b = PALETTE[nextIdx]
      const intensity = 0.82
      return {
        r: (a.r + (b.r - a.r) * t) * intensity,
        g: (a.g + (b.g - a.g) * t) * intensity,
        b: (a.b + (b.b - a.b) * t) * intensity,
      }
    }

    const correctRadius = (radius) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height)
      return aspectRatio > 1 ? radius * aspectRatio : radius
    }

    const correctDeltaX = (delta) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height)
      return aspectRatio < 1 ? delta * aspectRatio : delta
    }

    const correctDeltaY = (delta) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height)
      return aspectRatio > 1 ? delta / aspectRatio : delta
    }

    const splat = (x, y, dx, dy, color) => {
      const splatProg = programs.splat
      gl.useProgram(splatProg.program)
      gl.uniform1i(splatProg.uniforms.uTarget, velocity.read.attach(0))
      gl.uniform1f(
        splatProg.uniforms.aspectRatio,
        canvas.width / Math.max(1, canvas.height)
      )
      gl.uniform2f(splatProg.uniforms.point, x, y)
      gl.uniform3f(splatProg.uniforms.color, dx, dy, 0.0)
      gl.uniform1f(
        splatProg.uniforms.radius,
        correctRadius(FLUID_CONFIG.SPLAT_RADIUS / 100.0)
      )
      blit(velocity.write)
      velocity.swap()

      gl.uniform1i(splatProg.uniforms.uTarget, dye.read.attach(0))
      gl.uniform3f(splatProg.uniforms.color, color.r, color.g, color.b)
      blit(dye.write)
      dye.swap()
    }

    const updatePointerPosition = (clientX, clientY) => {
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      const nx = clientX / vw
      const ny = 1.0 - clientY / vh

      if (!pointer.initialized) {
        pointer.initialized = true
        pointer.texcoordX = nx
        pointer.texcoordY = ny
        pointer.prevTexcoordX = nx
        pointer.prevTexcoordY = ny
        return
      }

      pointer.prevTexcoordX = pointer.texcoordX
      pointer.prevTexcoordY = pointer.texcoordY
      pointer.texcoordX = nx
      pointer.texcoordY = ny
      pointer.deltaX = correctDeltaX(pointer.texcoordX - pointer.prevTexcoordX)
      pointer.deltaY = correctDeltaY(pointer.texcoordY - pointer.prevTexcoordY)

      if (Math.abs(pointer.deltaX) > 0 || Math.abs(pointer.deltaY) > 0) {
        pointer.moved = true
        pointer.colorBlend += 0.08
        if (pointer.colorBlend >= 1) {
          pointer.colorBlend -= 1
          pointer.colorIndex = (pointer.colorIndex + 1) % PALETTE.length
        }
      }
    }

    const onMouseMove = (e) => {
      updatePointerPosition(e.clientX, e.clientY)
    }

    const onTouchMove = (e) => {
      const touch = e.targetTouches?.[0]
      if (touch) {
        updatePointerPosition(touch.clientX, touch.clientY)
      }
    }

    const onResize = () => {
      if (syncCanvasSize()) {
        rebuildFBOs()
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    let lastTime = Date.now()
    let rafId = 0

    const step = (dt) => {
      gl.disable(gl.BLEND)

      const curlProg = programs.curl
      gl.useProgram(curlProg.program)
      gl.uniform2f(curlProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(curlProg.uniforms.uVelocity, velocity.read.attach(0))
      blit(curl)

      const vortProg = programs.vorticity
      gl.useProgram(vortProg.program)
      gl.uniform2f(vortProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(vortProg.uniforms.uVelocity, velocity.read.attach(0))
      gl.uniform1i(vortProg.uniforms.uCurl, curl.attach(1))
      gl.uniform1f(vortProg.uniforms.curl, FLUID_CONFIG.CURL)
      gl.uniform1f(vortProg.uniforms.dt, dt)
      blit(velocity.write)
      velocity.swap()

      const divProg = programs.divergence
      gl.useProgram(divProg.program)
      gl.uniform2f(divProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(divProg.uniforms.uVelocity, velocity.read.attach(0))
      blit(divergence)

      const clearProg = programs.clear
      gl.useProgram(clearProg.program)
      gl.uniform1i(clearProg.uniforms.uTexture, pressure.read.attach(0))
      gl.uniform1f(clearProg.uniforms.value, FLUID_CONFIG.PRESSURE)
      blit(pressure.write)
      pressure.swap()

      const pressProg = programs.pressure
      gl.useProgram(pressProg.program)
      gl.uniform2f(pressProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(pressProg.uniforms.uDivergence, divergence.attach(0))
      for (let i = 0; i < FLUID_CONFIG.PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(pressProg.uniforms.uPressure, pressure.read.attach(1))
        blit(pressure.write)
        pressure.swap()
      }

      const gradProg = programs.gradientSubtract
      gl.useProgram(gradProg.program)
      gl.uniform2f(gradProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(gradProg.uniforms.uPressure, pressure.read.attach(0))
      gl.uniform1i(gradProg.uniforms.uVelocity, velocity.read.attach(1))
      blit(velocity.write)
      velocity.swap()

      const advProg = programs.advection
      gl.useProgram(advProg.program)
      gl.uniform2f(advProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      if (!ext.supportLinearFiltering) {
        gl.uniform2f(advProg.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY)
      }
      const velId = velocity.read.attach(0)
      gl.uniform1i(advProg.uniforms.uVelocity, velId)
      gl.uniform1i(advProg.uniforms.uSource, velId)
      gl.uniform1f(advProg.uniforms.dt, dt)
      gl.uniform1f(advProg.uniforms.dissipation, FLUID_CONFIG.VELOCITY_DISSIPATION)
      blit(velocity.write)
      velocity.swap()

      if (!ext.supportLinearFiltering) {
        gl.uniform2f(advProg.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY)
      }
      gl.uniform1i(advProg.uniforms.uVelocity, velocity.read.attach(0))
      gl.uniform1i(advProg.uniforms.uSource, dye.read.attach(1))
      gl.uniform1f(advProg.uniforms.dissipation, FLUID_CONFIG.DENSITY_DISSIPATION)
      blit(dye.write)
      dye.swap()
    }

    const render = () => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.clearColor(0.0, 0.0, 0.0, 0.0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
      const dispProg = programs.display
      gl.useProgram(dispProg.program)
      gl.uniform1i(dispProg.uniforms.uTexture, dye.read.attach(0))
      blit(null)
    }

    const update = () => {
      const now = Date.now()
      const dt = Math.min((now - lastTime) / 1000, 0.016666)
      lastTime = now

      if (pointer.moved) {
        pointer.moved = false
        splat(
          pointer.texcoordX,
          pointer.texcoordY,
          pointer.deltaX * FLUID_CONFIG.SPLAT_FORCE,
          pointer.deltaY * FLUID_CONFIG.SPLAT_FORCE,
          getSmoothPaletteColor()
        )
      }

      step(dt)
      render()
      rafId = requestAnimationFrame(update)
    }

    rafId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('resize', onResize)
      dye.destroy()
      velocity.destroy()
      divergence.destroy()
      curl.destroy()
      pressure.destroy()
      gl.deleteBuffer(vertexBuffer)
      gl.deleteBuffer(indexBuffer)
      Object.values(programs).forEach((p) => {
        if (p?.program) gl.deleteProgram(p.program)
      })
      if (baseVertexShader) gl.deleteShader(baseVertexShader)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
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
