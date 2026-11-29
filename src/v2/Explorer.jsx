import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, FlaskConical, Award, Plus } from 'lucide-react'
import { series } from '../shared/content.js'
import { useMedia, useReduced } from './hooks.js'

// Short names shown beside each star. Each is a substring of the full title,
// so the visible label is always part of the button's accessible name.
const SHORT = {
  commerce: ['Linear Programming', 'National Income', 'Predictive Analytics', 'Corporate Valuation', 'Modern Startups', 'Brand Building', 'Leadership Metrics', 'Digital Banking', 'E-Commerce Channels', 'Capital Structure'],
  computing: ['Artificial Intelligence', 'Machine Learning', 'Generative AI', 'Cyber Security', 'Quantum Computing', 'Data Analytics', 'Game Design', 'Deep Tech', 'Computer Vision', 'Computing Careers'],
}

const W = 1120
const H = 720
const CX = W / 2
const CY = H / 2
const RX = 372
const RY = 300
const LENS_W = 0.375 * W

function layoutStars() {
  const stars = []
  series.streams.forEach((s, si) => {
    s.courses.forEach((c, i) => {
      const deg = si === 0 ? 105 + i * (150 / 9) : 75 - i * (150 / 9)
      const a = (deg * Math.PI) / 180
      stars.push({
        key: `${s.id}-${i}`, stream: s, si, i, course: c, short: SHORT[s.id][i],
        x: CX + RX * Math.cos(a), y: CY - RY * Math.sin(a),
        side: si === 0 ? 'left' : 'right',
        drift: { d: 7 + ((i * 37 + si * 13) % 6), delay: -((i * 1.7 + si * 2.3) % 7) },
      })
    })
  })
  return stars
}
const STARS = layoutStars()

function CourseDetail({ star, headingId }) {
  const { course, stream, i } = star
  return (
    <>
      <p className={`lens__stream lens__stream--${stream.id}`}>
        <span className="lens__dot" aria-hidden="true" />{stream.name}<span className="lens__count">Course {i + 1} of {stream.courses.length}</span>
      </p>
      <h4 id={headingId} className="lens__title">{course.title}</h4>
      <dl className="lens__rows">
        <div><dt><BookOpen size={16} strokeWidth={1.6} aria-hidden="true" />Board syllabus link</dt><dd>{course.board}</dd></div>
        <div><dt><FlaskConical size={16} strokeWidth={1.6} aria-hidden="true" />In the practical hour</dt><dd>{course.practical}</dd></div>
        <div><dt><Award size={16} strokeWidth={1.6} aria-hidden="true" />You leave with</dt><dd>{course.cert}</dd></div>
      </dl>
    </>
  )
}

function Constellation() {
  const reduce = useReduced()
  const [sel, setSel] = useState(STARS[10].key)
  const btns = useRef([])
  const headingId = useId()
  const star = STARS.find((s) => s.key === sel)

  const onKeyDown = (e) => {
    const idx = btns.current.indexOf(document.activeElement)
    if (idx < 0) return
    let next = -1
    if (e.key === 'ArrowDown') next = (idx + 1) % 20
    else if (e.key === 'ArrowUp') next = (idx + 19) % 20
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') next = (idx + 10) % 20
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = 19
    if (next >= 0) { e.preventDefault(); btns.current[next]?.focus() }
  }

  const beamX = star.side === 'left' ? CX - LENS_W / 2 : CX + LENS_W / 2
  const beamY = CY + (star.y - CY) * 0.32

  return (
    <div className="const">
      <div className="const__legend">
        {series.streams.map((s) => (
          <div key={s.id} className={`legend legend--${s.id}`}>
            <span className="legend__name"><span className="lens__dot" aria-hidden="true" />{s.name}</span>
            <span className="legend__for">{s.for}</span>
          </div>
        ))}
      </div>

      <div className="const__sky" onKeyDown={onKeyDown}>
        <svg className="const__lines" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="v2-arc-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9DB8FF" stopOpacity=".05" />
              <stop offset=".5" stopColor="#9DB8FF" stopOpacity=".45" />
              <stop offset="1" stopColor="#9DB8FF" stopOpacity=".05" />
            </linearGradient>
            <linearGradient id="v2-arc-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7FE3FF" stopOpacity=".05" />
              <stop offset=".5" stopColor="#7FE3FF" stopOpacity=".45" />
              <stop offset="1" stopColor="#7FE3FF" stopOpacity=".05" />
            </linearGradient>
          </defs>
          <ellipse cx={CX} cy={CY} rx={RX + 46} ry={RY + 34} fill="none" stroke="rgba(157,184,255,.08)" strokeDasharray="2 9" vectorEffect="non-scaling-stroke" />
          <ellipse cx={CX} cy={CY} rx={RX - 70} ry={RY - 60} fill="none" stroke="rgba(157,184,255,.05)" vectorEffect="non-scaling-stroke" />
          <path d={`M ${STARS[0].x} ${STARS[0].y} A ${RX} ${RY} 0 0 0 ${STARS[9].x} ${STARS[9].y}`} fill="none" stroke="url(#v2-arc-l)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <path d={`M ${STARS[10].x} ${STARS[10].y} A ${RX} ${RY} 0 0 1 ${STARS[19].x} ${STARS[19].y}`} fill="none" stroke="url(#v2-arc-r)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <motion.line key={sel} x1={star.x} y1={star.y} x2={beamX} y2={beamY}
            className={`const__beam const__beam--${star.stream.id}`}
            initial={reduce ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} />
        </svg>

        {series.streams.map((s, si) => (
          <div key={s.id} role="group" aria-label={`${s.name} courses`} className="const__group">
            {STARS.filter((st) => st.si === si).map((st) => (
              <button
                key={st.key}
                ref={(el) => { btns.current[si * 10 + st.i] = el }}
                type="button"
                className={`star star--${st.side} star--${s.id} ${sel === st.key ? 'is-sel' : ''}`}
                style={{ left: `${(st.x / W) * 100}%`, top: `${(st.y / H) * 100}%`, '--d': `${st.drift.d}s`, '--dl': `${st.drift.delay}s` }}
                aria-pressed={sel === st.key}
                aria-controls="v2-lens"
                aria-label={st.course.title}
                onClick={() => setSel(st.key)}
              >
                <span className="star__core" aria-hidden="true" />
                <span className="star__label" aria-hidden="true">{st.short}</span>
              </button>
            ))}
          </div>
        ))}

        <div className="const__centre">
          <motion.section layout={!reduce} id="v2-lens" className="lens glass" aria-labelledby={headingId}
            transition={{ layout: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={sel} layout={false}
                initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}>
                <CourseDetail star={star} headingId={headingId} />
              </motion.div>
            </AnimatePresence>
          </motion.section>
        </div>
      </div>
      <p className="const__hint">Choose any star to open its course. Arrow keys move between stars, Enter opens one.</p>
      <p className="sr-only" aria-live="polite">{`Showing ${star.course.title}`}</p>
    </div>
  )
}

function CourseList() {
  const [stream, setStream] = useState(series.streams[0].id)
  const [open, setOpen] = useState(0)
  const baseId = useId()
  const s = series.streams.find((x) => x.id === stream)

  return (
    <div className="clist">
      <div className="clist__switch" role="group" aria-label="Choose a stream">
        {series.streams.map((x) => (
          <button key={x.id} type="button" aria-pressed={stream === x.id}
            className={`clist__tab clist__tab--${x.id}`} onClick={() => { setStream(x.id); setOpen(0) }}>
            {x.name}
          </button>
        ))}
      </div>
      <p className="clist__for">{s.for}</p>
      <ul className="clist__items">
        {s.courses.map((c, i) => {
          const isOpen = open === i
          const pid = `${baseId}-${stream}-${i}`
          return (
            <li key={c.title} className={`citem citem--${stream} ${isOpen ? 'is-open' : ''}`}>
              <h4 className="citem__h">
                <button type="button" aria-expanded={isOpen} aria-controls={pid} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="star__core" aria-hidden="true" />
                  <span className="citem__title">{c.title}</span>
                  <Plus className="citem__icon" size={18} aria-hidden="true" />
                </button>
              </h4>
              <div id={pid} className="citem__panel" hidden={!isOpen}>
                <dl className="lens__rows">
                  <div><dt><BookOpen size={16} strokeWidth={1.6} aria-hidden="true" />Board syllabus link</dt><dd>{c.board}</dd></div>
                  <div><dt><FlaskConical size={16} strokeWidth={1.6} aria-hidden="true" />In the practical hour</dt><dd>{c.practical}</dd></div>
                  <div><dt><Award size={16} strokeWidth={1.6} aria-hidden="true" />You leave with</dt><dd>{c.cert}</dd></div>
                </dl>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Explorer() {
  const wide = useMedia('(min-width: 1000px)', true)
  return (
    <div className="wrap explorer" id="courses">
      <header className="sec__head sec__head--center">
        <h3 className="h2">Twenty courses, two streams</h3>
        <p className="sec__sub">Each course starts from a topic already in the Class XII board syllabus, then shows where it leads. Open one to see the board link, the practical and the certificate.</p>
      </header>
      {wide ? <Constellation /> : <CourseList />}
    </div>
  )
}
