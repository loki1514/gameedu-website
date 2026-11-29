import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion, AnimatePresence } from 'motion/react'
import { Award } from 'lucide-react'
import { series } from '../../shared/content.js'
import { Question } from '../ui.jsx'

const example = series.streams[0].courses[0] // Matrices & Linear Programming
const [master, practical, certificate] = series.format.blocks

// Hour-by-hour walk-through of one real course. `from`/`to` are in hours on the 4-hour dial.
const steps = [
  { from: 0, to: 1.5, tag: `${master.label}, ${master.hours} hours`, title: 'Start from your board topic', text: `${example.board}. Explained properly first, so the master class doubles as revision.` },
  { from: 1.5, to: 3, tag: `${master.label}, ${master.hours} hours`, title: 'See how industry uses it', text: 'The same maths is how companies plan their logistics: what to make, what to move, and where to send it.' },
  { from: 3, to: 4, tag: `${practical.label}, ${practical.hours} hour`, title: 'Do it yourself', text: example.practical },
  { from: 4, to: 99, tag: certificate.label, title: 'Take home a certificate', text: `${example.cert}. ${certificate.text}` },
]

const R = 150
const fmt = (h) => {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60 / 15) * 15
  return mm === 60 ? `${hh + 1}:00` : `${hh}:${String(mm).padStart(2, '0')}`
}

export default function FourHours() {
  const reduce = useReducedMotion()
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  // 0–8% idle, 8–84% the four hours sweep, the rest holds the certificate.
  const hours = useTransform(scrollYProgress, [0.08, 0.84], [0, 4], { clamp: true })
  const masterLen = useTransform(hours, (h) => (reduce ? 0.75 : Math.min(h, 3) / 4))
  const practicalLen = useTransform(hours, (h) => (reduce ? 0.25 : Math.max(0, h - 3) / 4))
  const [h, setH] = useState(reduce ? 4 : 0)
  useMotionValueEvent(hours, 'change', (v) => {
    const q = Math.round(v * 4) / 4
    if (!reduce) setH((prev) => (prev === q ? prev : q))
  })
  const shown = reduce ? 4 : h
  const active = steps.findIndex((s) => shown >= s.from && shown < s.to)
  const done = shown >= 4

  return (
    <section id="four-hours" className={`v4-section v4-hours${reduce ? ' is-static' : ''}`} aria-labelledby="hours-title">
      <div className="v4-wrap">
        <Question
          id="hours-title"
          intro={`Every course has the same shape: a ${master.hours}-hour ${master.label.toLowerCase()}, a ${practical.hours}-hour ${practical.label.toLowerCase()}, then your certificate. Here is one real course, hour by hour: ${example.title}.`}
        >
          What happens in the four hours?
        </Question>
      </div>
      <div className="v4-hours__track" ref={trackRef}>
        <div className="v4-hours__pin">
          <div className="v4-wrap v4-hours__stage">
            <figure className="v4-clock" aria-label={`A four-hour dial: ${master.hours} hours of ${master.label.toLowerCase()} then ${practical.hours} hour of ${practical.label.toLowerCase()}`}>
              <svg viewBox="0 0 400 400" aria-hidden="true">
                <circle className="v4-clock__face" cx="200" cy="200" r="186" />
                <circle className="v4-clock__track" cx="200" cy="200" r={R} />
                {[0, 1, 2, 3].map((i) => {
                  const a = (i * 90 - 90) * Math.PI / 180
                  return (
                    <g key={i}>
                      <line className="v4-clock__tick" x1={200 + Math.cos(a) * 168} y1={200 + Math.sin(a) * 168} x2={200 + Math.cos(a) * 180} y2={200 + Math.sin(a) * 180} />
                      <text className="v4-clock__hour" x={200 + Math.cos(a) * 106} y={200 + Math.sin(a) * 106 + 6} textAnchor="middle">{i === 0 ? '0h' : `${i}h`}</text>
                    </g>
                  )
                })}
                <motion.circle
                  className="v4-clock__master" cx="200" cy="200" r={R}
                  transform="rotate(-90 200 200)"
                  style={{ pathLength: masterLen }}
                />
                <motion.circle
                  className="v4-clock__practical" cx="200" cy="200" r={R}
                  transform="rotate(180 200 200)"
                  style={{ pathLength: practicalLen }}
                />
              </svg>
              <div className="v4-clock__centre">
                <AnimatePresence mode="wait" initial={false}>
                  {done ? (
                    <motion.div key="cert" className="v4-clock__cert"
                      initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                      <Award size={44} strokeWidth={1.8} aria-hidden="true" />
                      <span>Certificate</span>
                    </motion.div>
                  ) : (
                    <motion.div key="time" className="v4-clock__time"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <span className="v4-clock__num">{fmt(shown)}</span>
                      <span className="v4-clock__label">{shown < 3 ? master.label : practical.label.split(' ')[0]}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <figcaption className="v4-clock__legend">
                <span><i className="v4-key v4-key--navy" />{master.label}, {master.hours} h</span>
                <span><i className="v4-key v4-key--sun" />{practical.label}, {practical.hours} h</span>
              </figcaption>
            </figure>

            <div>
            <p className="v4-steps__course">Example course<strong>{example.title}</strong></p>
            <ol className="v4-steps">
              {steps.map((s, i) => (
                <li key={s.title} className={`v4-step${reduce || i === active ? ' is-active' : ''}${reduce || i < active ? ' is-done' : ''}`}>
                  <span className="v4-step__tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
