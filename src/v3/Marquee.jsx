import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react'
import { series } from '../shared/content.js'

// Two rows of all 20 course names. They drift in opposite directions, speed up
// with scroll speed and lean (skew) into it, then settle when scrolling stops.
function Row({ items, speed, outline }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const smooth = useSpring(vel, { damping: 50, stiffness: 300 })
  const boost = useTransform(smooth, (v) => Math.min(Math.abs(v) / 260, 9))
  const skew = useTransform(smooth, [-2600, 0, 2600], [10, 0, -10])
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const v = smooth.get()
    if (v > 40) dir.current = 1
    else if (v < -40) dir.current = -1
    base.set(base.get() + dir.current * speed * (1 + boost.get()) * (delta / 1000))
  })

  const seq = (copy) => items.map((t) => (
    <span className="mq-item" key={`${copy}-${t}`} aria-hidden={copy ? 'true' : undefined}>
      <span>{t}</span>
      <svg className="mq-gem" viewBox="0 0 10 10" aria-hidden="true"><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" /></svg>
    </span>
  ))

  return (
    <div className={`mq-row${outline ? ' mq-outline' : ''}`}>
      <motion.div className="mq-track disp" style={{ x, skewX: reduce ? 0 : skew }}>
        {seq(0)}{seq(1)}
      </motion.div>
    </div>
  )
}

export default function Marquee() {
  const [commerce, computing] = series.streams
  return (
    <section className="mq" aria-label="All 20 course names">
      <Row items={commerce.courses.map((c) => c.title)} speed={-1.1} />
      <Row items={computing.courses.map((c) => c.title)} speed={1.1} outline />
    </section>
  )
}
