import { useEffect, useRef, useState } from 'react'

// Hand-written WebGL aurora for the hero. Raw WebGL 1, one full-screen triangle.
// Cursor gently lifts and brightens the curtains near it; scrolling the hero away
// raises the curtains and dims them. Falls back to a CSS light field when WebGL
// is unavailable. Renders one still frame under prefers-reduced-motion.

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // 0..1, y up
uniform float uScroll; // 0..1 as the hero leaves
uniform float uMouseOn;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

// One curtain of light: a bright folded lower edge with thin rays rising from it.
// Colour runs from ice at the edge to royal blue at the top of the rays.
vec3 curtain(vec2 p, float base, float slope, float amp, float freq, float speed, float seed,
             float t, vec2 m, float mOn, vec3 low, vec3 high) {
  float x = p.x;
  float wave = fbm(vec2(x * freq + seed, t * speed)) - 0.5;
  float edge = base + slope * x + amp * wave * 1.8 + 0.035 * sin(x * freq * 3.0 + t * speed * 4.0 + seed);
  // the cursor lifts the curtain locally, like a hand through light
  float dm = length((p - m) * vec2(0.9, 1.4));
  edge += mOn * 0.09 * exp(-dm * dm * 6.0);
  float above = p.y - edge;
  float fold = x + wave * 2.2;
  float r = noise(vec2(fold * 34.0 + seed * 7.0, t * 0.22)) * 0.65 + noise(vec2(fold * 80.0 - seed, t * 0.35)) * 0.35;
  r = pow(r, 2.2) * 2.4;
  float height = 0.16 + 0.22 * noise(vec2(fold * 5.0 + seed, t * 0.08));
  float body = smoothstep(-0.012, 0.02, above) * exp(-max(above, 0.0) / height);
  float edgeGlow = exp(-abs(above) * 36.0);
  float k = body * (0.22 + r) + edgeGlow * (0.35 + 0.35 * r);
  vec3 c = mix(low, high, smoothstep(0.0, height * 1.1, above));
  return c * k;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((uMouse.x - 0.5) * aspect, uMouse.y - 0.5);
  float t = uTime;

  // slow domain warp so curtains fold
  vec2 w = vec2(fbm(p * 1.1 + vec2(0.0, t * 0.03)), fbm(p * 1.1 + vec2(5.2, -t * 0.025)));
  vec2 pw = p + (w - 0.5) * vec2(0.45, 0.12);

  float rise = uScroll * 0.3;

  // night sky: logo navy at the horizon, deep night above
  vec3 night = vec3(0.024, 0.043, 0.149);
  vec3 navy = vec3(0.059, 0.129, 0.404);
  vec3 col = mix(navy * 0.8, night, smoothstep(-0.5, 0.3, p.y));

  vec3 royal = vec3(0.16, 0.26, 0.85);
  vec3 brand = vec3(0.24, 0.42, 1.0);
  vec3 ice   = vec3(0.70, 0.82, 1.0);
  vec3 teal  = vec3(0.42, 0.86, 1.0);

  col += curtain(pw, -0.02 + rise, 0.13, 0.15, 0.7, 0.05, 1.3, t, m, uMouseOn, mix(ice, teal, 0.3), royal) * 0.46;
  col += curtain(pw, 0.2 + rise, -0.09, 0.11, 1.05, 0.07, 7.1, t, m, uMouseOn * 0.7, ice, brand * 0.8) * 0.28;
  col += curtain(pw, -0.2 + rise, 0.05, 0.1, 0.9, 0.04, 3.7, t, m, uMouseOn * 0.5, brand, royal * 0.6) * 0.22;

  // restrained ember low on the horizon, drifting slowly
  float ex = sin(t * 0.07) * 0.25 + 0.3 * aspect;
  float ember = exp(-length((p - vec2(ex, -0.6)) * vec2(0.8, 2.0)) * 2.6);
  col += vec3(0.89, 0.07, 0.04) * ember * 0.3;

  // cursor halo
  float dm = length(p - m);
  col += ice * exp(-dm * dm * 22.0) * 0.05 * uMouseOn;

  // quiet the band behind the hero copy so text keeps its contrast
  float scrim = smoothstep(0.75, 0.15, abs(p.x)) * smoothstep(0.16, -0.02, p.y) * smoothstep(-0.48, -0.2, p.y);
  col = mix(col, night * 1.1, scrim * 0.55);

  // fade toward the next section and with scroll
  col = mix(col, night, smoothstep(-0.3, -0.5, p.y) * 0.6);
  col *= 1.0 - uScroll * 0.45;

  // gentle tone curve so bright folds glow instead of clipping
  col = 1.0 - exp(-col * 1.35);

  // fine film grain to avoid banding
  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5) * 0.016;
  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s)
    gl.deleteShader(s)
    throw new Error(log || 'shader compile failed')
  }
  return s
}

export default function Aurora({ className }) {
  const hostRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    // A fresh canvas per mount: a context we lose on unmount can never be reused
    // (React StrictMode mounts twice in development).
    const canvas = document.createElement('canvas')
    canvas.className = 'aurora__canvas'
    host.prepend(canvas)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let gl = null
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', premultipliedAlpha: false })
    } catch { gl = null }
    if (!gl) { canvas.remove(); setFailed(true); return }

    let prog, buf
    try {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT)
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
      prog = gl.createProgram()
      gl.attachShader(prog, vs); gl.attachShader(prog, fs)
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link failed')
      gl.deleteShader(vs); gl.deleteShader(fs)
    } catch (e) {
      console.warn('[v2 aurora] falling back to CSS:', e.message)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
      setFailed(true)
      return
    }

    gl.useProgram(prog)
    buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      time: gl.getUniformLocation(prog, 'uTime'),
      mouse: gl.getUniformLocation(prog, 'uMouse'),
      scroll: gl.getUniformLocation(prog, 'uScroll'),
      mouseOn: gl.getUniformLocation(prog, 'uMouseOn'),
    }

    // Aurora is soft, so render below native resolution: cheap and still crisp enough.
    const RENDER_SCALE = 0.55
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr * RENDER_SCALE))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr * RENDER_SCALE))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const target = { x: 0.5, y: 0.62, on: 0 }
    const cur = { x: 0.5, y: 0.62, on: 0, scroll: 0 }
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      target.x = (e.clientX - r.left) / r.width
      target.y = 1 - (e.clientY - r.top) / r.height
      target.on = 1
    }
    const onLeave = () => { target.on = 0 }

    let raf = 0
    let visible = true
    let running = false
    const start = performance.now()
    const seedT = 40 // start mid-flow so the first frame already has shape

    const draw = (now) => {
      resize()
      const r = canvas.getBoundingClientRect()
      const scrollTarget = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)))
      cur.x += (target.x - cur.x) * 0.05
      cur.y += (target.y - cur.y) * 0.05
      cur.on += (target.on - cur.on) * 0.04
      cur.scroll += (scrollTarget - cur.scroll) * 0.12
      gl.uniform2f(u.res, canvas.width, canvas.height)
      gl.uniform1f(u.time, seedT + (now - start) / 1000)
      gl.uniform2f(u.mouse, cur.x, cur.y)
      gl.uniform1f(u.scroll, cur.scroll)
      gl.uniform1f(u.mouseOn, cur.on)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }
    const sync = () => {
      if (visible && !document.hidden) play()
      else pause()
    }

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }, { threshold: 0 })
    io.observe(canvas)
    const onVis = () => sync()
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    const ro = new ResizeObserver(() => { if (!running) draw(performance.now()) })
    ro.observe(canvas)

    const onLost = (e) => { e.preventDefault(); pause(); canvas.style.display = 'none'; setFailed(true) }
    canvas.addEventListener('webglcontextlost', onLost)

    draw(performance.now()) // first still frame (and the only one under reduced motion)
    sync()

    return () => {
      pause()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [])

  return (
    <div ref={hostRef} className={`aurora ${failed ? 'aurora--fallback' : ''} ${className || ''}`} aria-hidden="true">
      <div className="aurora__stars" />
    </div>
  )
}
