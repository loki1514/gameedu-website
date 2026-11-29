import { useEffect, useRef } from 'react'

// The signature: one continuous route line down the whole page.
// Waypoints are any element inside <main> marked `data-way`. The path is rebuilt from
// their measured centres (so it follows the real layout at every width), then drawn with
// stroke-dashoffset as the reader scrolls. A marker rides the tip of the line; waypoints
// it has passed get `.is-lit` (and so does their closest `[data-lit-scope]`).
const TIP = 0.62 // the "you are here" line sits at 62% of the viewport height
const STEP = 6 // lookup-table resolution in px of path length

export default function RouteLayer({ mainRef }) {
  const svgRef = useRef(null)
  const ghostRef = useRef(null)
  const lineRef = useRef(null)
  const markerRef = useRef(null)

  useEffect(() => {
    const main = mainRef.current
    const svg = svgRef.current
    const ghost = ghostRef.current
    const line = lineRef.current
    const marker = markerRef.current
    if (!main || !svg) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')

    let pts = []
    let total = 0
    let lutX = new Float32Array(0)
    let lutY = new Float32Array(0)
    let mainTop = 0
    let raf = 0
    let buildTimer = 0
    let current = null

    const setLit = (p, v) => {
      if (p.lit === v) return
      p.lit = v
      p.el.classList.toggle('is-lit', v)
      if (p.scope) p.scope.classList.toggle('is-lit', v)
    }

    const update = () => {
      raf = 0
      if (!total) return
      if (mq.matches) {
        line.style.strokeDashoffset = '0'
        marker.style.opacity = '0'
        pts.forEach((p) => setLit(p, true))
        return
      }
      const tip = window.scrollY + window.innerHeight * TIP - mainTop
      const n = lutY.length
      let L, x, y
      if (tip <= lutY[0]) {
        L = 0; x = lutX[0]; y = lutY[0]
      } else if (tip >= lutY[n - 1]) {
        L = total; x = lutX[n - 1]; y = lutY[n - 1]
      } else {
        let lo = 0
        let hi = n - 1
        while (lo < hi) {
          const mid = (lo + hi) >> 1
          if (lutY[mid] < tip) lo = mid + 1
          else hi = mid
        }
        const y0 = lutY[lo - 1]
        const y1 = lutY[lo]
        const t = y1 === y0 ? 0 : (tip - y0) / (y1 - y0)
        L = Math.min(total, (lo - 1 + t) * STEP)
        x = lutX[lo - 1] + (lutX[lo] - lutX[lo - 1]) * t
        y = tip
      }
      line.style.strokeDashoffset = String(total - L)
      marker.style.opacity = '1'
      marker.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      let last = null
      for (const p of pts) {
        const on = p.y <= y + 1
        setLit(p, on)
        if (on) last = p
      }
      const cur = last && last.scope
      if (cur !== current) {
        if (current) current.classList.remove('is-current')
        if (cur) cur.classList.add('is-current')
        current = cur
      }
    }

    const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }

    const build = () => {
      const mr = main.getBoundingClientRect()
      mainTop = mr.top + window.scrollY
      const w = main.clientWidth
      const h = main.scrollHeight
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      svg.setAttribute('width', w)
      svg.setAttribute('height', h)
      pts.forEach((p) => setLit(p, false))
      pts = [...main.querySelectorAll('[data-way]')]
        .map((el) => {
          const r = el.getBoundingClientRect()
          if (!r.width && !r.height) return null // hidden at this breakpoint
          return { el, scope: el.closest('[data-lit-scope]'), x: r.left - mr.left + r.width / 2, y: r.top - mr.top + r.height / 2, lit: null }
        })
        .filter(Boolean)
        .sort((a, b) => a.y - b.y)
      if (pts.length < 2) { total = 0; return }
      // Smooth route: each hop is a cubic with vertical tangents, so straight runs stay
      // straight and side-steps become gentle S-bends. y only ever increases.
      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1]
        const b = pts[i]
        const my = ((a.y + b.y) / 2).toFixed(1)
        d += ` C${a.x.toFixed(1)} ${my} ${b.x.toFixed(1)} ${my} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
      ghost.setAttribute('d', d)
      line.setAttribute('d', d)
      total = line.getTotalLength()
      const n = Math.max(2, Math.ceil(total / STEP) + 1)
      lutX = new Float32Array(n)
      lutY = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        const p = line.getPointAtLength(Math.min(total, i * STEP))
        lutX[i] = p.x
        lutY[i] = p.y
      }
      line.style.strokeDasharray = `${total} ${total}`
      update()
    }

    const scheduleBuild = () => {
      clearTimeout(buildTimer)
      buildTimer = setTimeout(build, 120)
    }

    build()
    const ro = new ResizeObserver(scheduleBuild)
    ro.observe(main)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', scheduleBuild)
    window.addEventListener('load', build)
    mq.addEventListener('change', build)
    let alive = true
    document.fonts?.ready.then(() => { if (alive) build() })
    const late = setTimeout(build, 1400)

    return () => {
      alive = false
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', scheduleBuild)
      window.removeEventListener('load', build)
      mq.removeEventListener('change', build)
      clearTimeout(buildTimer)
      clearTimeout(late)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [mainRef])

  return (
    <>
      <svg ref={svgRef} className="v4-route" aria-hidden="true" focusable="false">
        <path ref={ghostRef} className="v4-route__ghost" />
        <path ref={lineRef} className="v4-route__line" />
      </svg>
      <div ref={markerRef} className="v4-marker" aria-hidden="true"><span /></div>
    </>
  )
}
