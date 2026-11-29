import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { series, facts } from '../shared/content.js'

const F = series.format
const EASE = [0.16, 1, 0.3, 1]

function Free() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const rest = facts.filter((f) => f.value !== 0)
  return (
    <div className="free" ref={ref}>
      <div className="wrap free-grid">
        <p className="free-big disp" aria-label="Zero rupees">
          <motion.span className="free-rupee" initial={{ x: '-40%', opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, ease: EASE }}>₹</motion.span>
          <motion.span className="free-zero" initial={{ scale: 2.6, opacity: 0, rotate: -24 }}
            animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
            transition={{ delay: 0.25, type: 'spring', stiffness: 520, damping: 22, opacity: { delay: 0.25, duration: 0.1 } }}>0</motion.span>
        </p>
        <div className="free-copy">
          <h3 className="disp free-h">That is the whole fee.</h3>
          <p className="free-p">The courses, materials and certificate cost nothing. You bring the subject you already study; we bring the master class, the tools and the certificate.</p>
          <ul className="free-facts">
            {rest.map((f) => (
              <li key={f.label}><span className="disp">{f.value}</span>{f.label}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function FormatBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const [master, practical, cert] = F.blocks
  return (
    <div className="fmt" ref={ref}>
      <div className="wrap">
        <div className="fmt-head">
          <h3 className="disp fmt-h">Four hours, start to certificate.</h3>
          <p className="fmt-lede">Every course runs the same way, in a single day. Here is where the time goes.</p>
        </div>
        <div className="fbar" role="img" aria-label="A 4-hour course: 3 hours of master class, 1 hour of practical workshop, then a certificate.">
          <div className="fbar-track">
            <motion.div className="fbar-fill fbar-master" initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}>
              <span>{master.label}</span><b>{master.hours} h</b>
            </motion.div>
            <motion.div className="fbar-fill fbar-practical" initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}>
              <span>Practical</span><b>{practical.hours} h</b>
            </motion.div>
            {[1, 2, 3].map((h) => <i key={h} className="fbar-tick" style={{ left: `${h * 25}%` }} />)}
          </div>
          <div className="fbar-scale" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((h) => <span key={h} style={{ left: `${h * 25}%` }}>{h}h</span>)}
          </div>
          <motion.div className="stamp" initial={{ scale: 2.8, opacity: 0, rotate: -40 }}
            animate={inView ? { scale: 1, opacity: 1, rotate: -12 } : {}}
            transition={{ delay: 2.2, type: 'spring', stiffness: 600, damping: 16, opacity: { delay: 2.2, duration: 0.08 } }}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="v3-stamp-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <circle cx="60" cy="60" r="57" className="stamp-ring" />
              <circle cx="60" cy="60" r="33" className="stamp-ring stamp-ring-in" />
              <text className="stamp-path"><textPath href="#v3-stamp-path" startOffset="0" textLength="272" lengthAdjust="spacing">Certificate ◆ Emerging Technologies ◆</textPath></text>
              <text x="60" y="68" textAnchor="middle" className="stamp-mid">2027</text>
            </svg>
          </motion.div>
        </div>
        <ol className="fmt-blocks">
          {F.blocks.map((b) => (
            <li key={b.label} className={`fmt-block fmt-${b === master ? 'm' : b === practical ? 'p' : 'c'}`}>
              <h4 className="disp">{b.label}</h4>
              <p className="fmt-hours">{b.hours ? `${b.hours} ${b.hours === 1 ? 'hour' : 'hours'}` : 'On the day'}</p>
              <p>{b.text}</p>
            </li>
          ))}
        </ol>
        <p className="sr-only">{cert.text}</p>
      </div>
    </div>
  )
}

function Details() {
  const rows = [
    ['Who can join', F.eligibility],
    ['How it runs', F.mode],
    ['What it costs', `${F.cost}. No fee for the course, materials or certificate.`],
    ['Who teaches', F.faculty],
    ['Run with', series.partner],
    ['Series lead', series.lead],
  ]
  return (
    <div className="dtl">
      <div className="wrap dtl-grid">
        <div>
          <h3 className="disp dtl-h">The short version.</h3>
          <dl className="dtl-list">
            {rows.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="dtl-out">
          <h3 className="disp dtl-h">What you take home.</h3>
          <ul>
            {F.outcomes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Series() {
  return (
    <section id="series" className="series" aria-labelledby="v3-series-h" tabIndex={-1}>
      <div className="wrap series-head">
        <p className="series-name">{series.title}</p>
        <h2 id="v3-series-h" className="disp series-h">{series.headline}.</h2>
        <p className="series-sub">{series.sub}</p>
      </div>
      <Free />
      <FormatBar />
      <Details />
    </section>
  )
}
