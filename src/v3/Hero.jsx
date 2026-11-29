import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { series } from '../shared/content.js'
import Mark from './Mark.jsx'
import { KineticLine } from './Kinetic.jsx'
import { anchor, useSmooth } from './smooth.js'

const LINES = series.promise.map((s) => `${s}.`)
const CYCLE = 3600

// A diamond resting on the baseline (y = 900) reads as a mountain peak, like the deck's range.
const peak = (cx, s, base = 900) => `${cx},${base - s} ${cx + s},${base} ${cx},${base + s} ${cx - s},${base}`
const gem = (cx, cy, s) => `${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}`

function Layer({ sx, sy, depth, rise, delay, children }) {
  const x = useTransform(sx, (v) => v * depth)
  const y = useTransform(sy, (v) => v * depth * 0.45)
  return (
    <motion.g style={{ x, y }}>
      <motion.g initial={{ y: rise, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ delay, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.g>
    </motion.g>
  )
}

function Range({ sx, sy }) {
  return (
    <svg className="hero-range" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="v3-rainbow" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FF4FB8" />
          <stop offset=".45" stopColor="#FFD84A" />
          <stop offset=".75" stopColor="#7DF5A8" />
          <stop offset="1" stopColor="#58E8FF" />
        </linearGradient>
        <linearGradient id="v3-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <Layer sx={sx} sy={sy} depth={12} rise={160} delay={0.5}>
        {[[60, 400], [360, 300], [650, 450], [960, 330], [1230, 470], [1500, 350]].map(([c, s]) => (
          <polygon key={c} points={peak(c, s)} fill="url(#v3-ice)" />
        ))}
      </Layer>
      <Layer sx={sx} sy={sy} depth={26} rise={200} delay={0.62}>
        {[[140, 150], [1110, 240], [1390, 290]].map(([c, s]) => (
          <polygon key={c} points={peak(c, s)} fill="#5C8DFF" opacity=".5" />
        ))}
        <polygon points={peak(840, 210)} fill="#7FA6FF" opacity=".45" />
        <polygon points={gem(1215, 470, 150)} fill="url(#v3-rainbow)" opacity=".85" />
        <polygon points={gem(1345, 390, 62)} fill="#B892FF" opacity=".75" />
        <polygon points={gem(900, 790, 90)} fill="url(#v3-rainbow)" opacity=".7" />
      </Layer>
      <Layer sx={sx} sy={sy} depth={44} rise={240} delay={0.74}>
        {[[-80, 150], [230, 115], [470, 175], [760, 120], [1020, 160], [1300, 108], [1560, 170]].map(([c, s]) => (
          <polygon key={c} points={peak(c, s)} fill="#fff" />
        ))}
        <rect x="-300" y="896" width="2040" height="300" fill="#fff" />
      </Layer>
    </svg>
  )
}

function Floaters({ sx, sy }) {
  const x = useTransform(sx, (v) => v * -30)
  const y = useTransform(sy, (v) => v * -18)
  return (
    <motion.div className="hero-floaters" style={{ x, y }} aria-hidden="true">
      <span className="fl fl-a" />
      <span className="fl fl-b" />
      <span className="fl fl-c" />
    </motion.div>
  )
}

function PromiseLines() {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  const i = n % LINES.length
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setN((v) => v + 1), CYCLE)
    return () => clearInterval(t)
  }, [reduce])

  if (reduce) {
    return (
      <p className="promise promise-static disp" aria-hidden="true">
        {LINES.map((l) => <span key={l}>{l}</span>)}
      </p>
    )
  }
  return (
    <div className="promise-wrap" aria-hidden="true">
      <div className="promise disp">
        {LINES.map((l) => <span key={l} className="promise-sizer">{l}</span>)}
        <AnimatePresence initial>
          <KineticLine key={n} text={LINES[i]} className="promise-line" base={n === 0 ? 0.95 : 0.18} />
        </AnimatePresence>
      </div>
      <div className="promise-ticks">
        {LINES.map((l, k) => (
          <span key={l} className={k === i ? 'is-on' : undefined}>
            {k === i && <motion.i key={`${n}-bar`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: CYCLE / 1000, ease: 'linear' }} />}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const { go } = useSmooth()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 16 })
  const sy = useSpring(my, { stiffness: 50, damping: 16 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const el = ref.current
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
    }
    const onLeave = () => { mx.set(0); my.set(0) }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) }
  }, [reduce, mx, my])

  return (
    <section className="hero" ref={ref} aria-labelledby="v3-hero-title">
      <Range sx={sx} sy={sy} />
      <Floaters sx={sx} sy={sy} />
      <div className="wrap hero-inner">
        <Mark slam tagline className="hero-mark" delay={0.1} />
        <h1 id="v3-hero-title" className="sr-only">
          GAME Future Ready Skills Development Series 2027: {series.promise.join('. ')}.
        </h1>
        <PromiseLines />
        <motion.div className="hero-foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <p className="hero-sticker">Future Ready Skills Development Series 2027</p>
          <p className="hero-sub">{series.sub}</p>
          <div className="hero-ctas">
            <a className="btn btn-white" {...anchor(go, 'courses')}>Pick your subject</a>
            <a className="btn btn-line" {...anchor(go, 'series')}>How the 4 hours work</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
