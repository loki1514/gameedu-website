import { useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { Award } from 'lucide-react'
import { series } from '../shared/content.js'
import { Reveal, useMedia } from './ui.jsx'
import { streamLetter } from './data.js'

const ease = [0.16, 1, 0.3, 1]

// The 4-hour format drawn to scale: 3 hours of master class, 1 hour of practical,
// then the certificate presented on the day.
function FormatBar({ compact = false }) {
  const reduce = useReducedMotion()
  const [master, practical, cert] = series.format.blocks
  const grow = (delay) =>
    reduce
      ? {}
      : {
          initial: { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: compact ? 0.8 : 1.3, delay, ease },
        }
  const pop = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.6 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: 0.6, delay, ease },
        }
  return (
    <figure className={`fb${compact ? ' fb-compact' : ''}`}>
      <figcaption className="sr-only">
        Four hours in total: a {master.hours}-hour master class, a {practical.hours}-hour practical workshop, then a certificate.
      </figcaption>
      <div className="fb-bar" aria-hidden="true">
        <div className="fb-track">
          <motion.span className="fb-seg fb-master" {...grow(0.1)} />
          <motion.span className="fb-seg fb-practical" {...grow(compact ? 0.7 : 1.2)} />
        </div>
        <motion.span className="fb-seal" {...pop(compact ? 1.2 : 2.1)}>
          <Award size={compact ? 16 : 22} strokeWidth={1.6} />
        </motion.span>
      </div>
      {!compact && (
        <ol className="fb-hours" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((h) => <li key={h}>{h}h</li>)}
        </ol>
      )}
      <div className="fb-legend">
        <div className="fb-key fb-key-master">
          <p className="fb-key-name">{master.label}<span>{master.hours} hours</span></p>
          {!compact && <p className="fb-key-text">{master.text}</p>}
        </div>
        <div className="fb-key fb-key-practical">
          <p className="fb-key-name">{practical.label}<span>{practical.hours} hour</span></p>
          {!compact && <p className="fb-key-text">{practical.text}</p>}
        </div>
        <div className="fb-key fb-key-cert">
          <p className="fb-key-name">{cert.label}<span>on the day</span></p>
          {!compact && <p className="fb-key-text">{cert.text}</p>}
        </div>
      </div>
    </figure>
  )
}

function Detail({ course, index, stream, id }) {
  return (
    <motion.div layout="position" className="ex-detail" id={id}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={course.title}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.38, ease }}
        >
          <p className="ex-d-meta">
            <span className="ex-d-letter" aria-hidden="true">{streamLetter[stream.id]}</span>
            {stream.name}, course {index + 1} of {stream.courses.length}
          </p>
          <h4 className="ex-d-title">{course.title}</h4>
          <dl className="ex-d-dl">
            <div>
              <dt>Board syllabus link</dt>
              <dd>{course.board}</dd>
            </div>
            <div>
              <dt>Practical workshop</dt>
              <dd>{course.practical}</dd>
            </div>
            <div>
              <dt>Certificate</dt>
              <dd>{course.cert}</dd>
            </div>
          </dl>
          <FormatBar compact />
          <a className="btn btn-navy" href="#contact">Register interest in this course</a>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

function Explorer({ stream, setStream }) {
  const wide = useMedia('(min-width: 980px)', true)
  const s = series.streams.find((x) => x.id === stream)
  // Selection resets to the first course whenever the stream changes.
  const [pick, setPick] = useState({ stream, i: 0 })
  const sel = pick.stream === stream ? pick.i : 0
  const setSel = (i) => setPick({ stream, i })
  const tabs = useRef([])

  const onTabKey = (e, i) => {
    const n = series.streams.length
    let j = null
    if (e.key === 'ArrowRight') j = (i + 1) % n
    if (e.key === 'ArrowLeft') j = (i - 1 + n) % n
    if (j === null) return
    e.preventDefault()
    setStream(series.streams[j].id)
    tabs.current[j]?.focus()
  }

  return (
    <div className="ex" id="series-explorer" tabIndex={-1}>
      <div className="ex-top">
        <h3 className="ex-title">The twenty courses</h3>
        <p className="ex-sub">Pick a stream, then a course, to see which board topic it builds on, what you make in the practical, and the certificate you take home.</p>
      </div>
      <div className="ex-tabs" role="tablist" aria-label="Streams">
        {series.streams.map((st, i) => (
          <button
            key={st.id}
            ref={(el) => { tabs.current[i] = el }}
            role="tab"
            type="button"
            id={`v1-tab-${st.id}`}
            aria-selected={stream === st.id}
            aria-controls="v1-ex-panel"
            tabIndex={stream === st.id ? 0 : -1}
            className={`ex-tab${stream === st.id ? ' is-on' : ''}`}
            onClick={() => setStream(st.id)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            <span className="ex-tab-letter" aria-hidden="true">{streamLetter[st.id]}</span>
            <span className="ex-tab-text">
              <span className="ex-tab-name">{st.name}</span>
              <span className="ex-tab-for">{st.for}</span>
            </span>
            {stream === st.id && <motion.span layoutId="v1-tab-ink" className="ex-tab-ink" transition={{ duration: 0.5, ease }} />}
          </button>
        ))}
      </div>

      <LayoutGroup>
        <div className="ex-grid" id="v1-ex-panel" role="tabpanel" aria-labelledby={`v1-tab-${stream}`}>
          <ol className="ex-list" key={stream}>
            {s.courses.map((c, i) => {
              const on = sel === i
              return (
                <motion.li layout="position" key={c.title} className={`ex-row${on ? ' is-on' : ''}`}>
                  <button
                    type="button"
                    className="ex-item"
                    aria-controls={wide ? 'v1-ex-detail' : `v1-ex-detail-${i}`}
                    {...(wide ? { 'aria-pressed': on } : { 'aria-expanded': on })}
                    onClick={() => setSel(!wide && on ? -1 : i)}
                  >
                    <span className="ex-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ex-t">{c.title}</span>
                    <span className="ex-h" aria-hidden="true">4 h</span>
                  </button>
                  {!wide && on && (
                    <Detail course={c} index={i} stream={s} id={`v1-ex-detail-${i}`} />
                  )}
                </motion.li>
              )
            })}
          </ol>
          {wide && sel >= 0 && (
            <div className="ex-side" aria-live="polite">
              <Detail course={s.courses[sel]} index={sel} stream={s} id="v1-ex-detail" />
            </div>
          )}
        </div>
      </LayoutGroup>
    </div>
  )
}

export default function Series({ stream, setStream }) {
  const f = series.format
  const particulars = [
    ['Who can join', f.eligibility],
    ['Mode', f.mode],
    ['Cost', f.cost + ', including materials and the certificate'],
    ['Taught by', f.faculty],
    ['Run with', series.partner],
    ['Series lead', series.lead],
  ]
  return (
    <section id="series" className="series" tabIndex={-1} aria-labelledby="series-title">
      <div className="wrap">
        <div className="se-head">
          <p className="se-kicker">{series.title}</p>
          <Reveal as="h2" id="series-title" className="se-title" text={series.headline} />
          <p className="se-sub">{series.sub}</p>
        </div>
        <ul className="se-promise">
          {series.promise.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="se-format">
        <div className="wrap se-format-in">
          <div className="se-format-head" data-parallax="50">
            <h3 className="se-format-title">Four hours, one certificate</h3>
            <p>Every course follows the same shape, so students know exactly what the day holds.</p>
          </div>
          <FormatBar />
          <div className="se-facts">
            <dl className="se-dl">
              {particulars.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="se-outcomes">
              <h4>What students leave with</h4>
              <ul>
                {f.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <Explorer stream={stream} setStream={setStream} />
      </div>
    </section>
  )
}
