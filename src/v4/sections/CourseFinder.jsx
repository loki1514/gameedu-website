import { useId, useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { BookOpen, FlaskConical, Award, Search, ChevronDown } from 'lucide-react'
import { series } from '../../shared/content.js'
import { Question } from '../ui.jsx'

const all = series.streams.flatMap((s) => s.courses.map((c) => ({ ...c, stream: s.id, streamName: s.name })))

// Subjects a student might enjoy, matched against each course's board-syllabus link.
const subjects = [
  { id: 'maths', label: 'Mathematics', test: (b) => /math|matrices|probab|statistic/i.test(b) },
  { id: 'economics', label: 'Economics', test: (b) => /econom/i.test(b) },
  { id: 'accounts', label: 'Accountancy', test: (b) => /accountancy/i.test(b) },
  { id: 'business', label: 'Business Studies', test: (b) => /business studies/i.test(b) },
  { id: 'science', label: 'Physics and science', test: (b) => /physics/i.test(b) || /(^|,\s*)science/i.test(b) },
  { id: 'computers', label: 'Computer Science', test: (b) => /computer/i.test(b) },
  { id: 'english', label: 'English', test: (b) => /english/i.test(b) },
]

const streamChoices = [
  { id: 'commerce', label: series.streams[0].name, hint: 'Heading to BBA or B.Com' },
  { id: 'computing', label: series.streams[1].name, hint: 'Heading to BCA' },
  { id: 'any', label: 'Not sure yet', hint: 'Show me both streams' },
]

function CourseCard({ c, showStream = true }) {
  return (
    <article className="v4-course">
      {showStream && <p className={`v4-course__stream v4-course__stream--${c.stream}`}>{c.streamName}</p>}
      <h4 className="v4-course__title">{c.title}</h4>
      <dl className="v4-course__facts">
        <div><dt><BookOpen size={17} aria-hidden="true" />Board link</dt><dd>{c.board}</dd></div>
        <div><dt><FlaskConical size={17} aria-hidden="true" />Practical</dt><dd>{c.practical}</dd></div>
        <div><dt><Award size={17} aria-hidden="true" />Certificate</dt><dd>{c.cert}</dd></div>
      </dl>
    </article>
  )
}

function Choice({ name, value, checked, onChange, label, hint }) {
  return (
    <label className={`v4-choice${checked ? ' is-checked' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="v4-choice__label">{label}</span>
      {hint && <span className="v4-choice__hint">{hint}</span>}
    </label>
  )
}

export default function CourseFinder() {
  const reduce = useReducedMotion()
  const uid = useId()
  const [stream, setStream] = useState(null)
  const [subject, setSubject] = useState(null)
  const [listOpen, setListOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const pool = useMemo(() => (stream && stream !== 'any' ? all.filter((c) => c.stream === stream) : all), [stream])
  const subjectChoices = useMemo(() => subjects.filter((s) => pool.some((c) => s.test(c.board))), [pool])
  const subj = subjects.find((s) => s.id === subject)
  const matches = subj ? pool.filter((c) => subj.test(c.board)) : []

  const listed = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter((c) => (filter === 'all' || c.stream === filter)
      && (!q || [c.title, c.board, c.practical, c.cert, c.streamName].join(' ').toLowerCase().includes(q)))
  }, [query, filter])

  const pickStream = (id) => {
    setStream(id)
    const nextPool = id !== 'any' ? all.filter((c) => c.stream === id) : all
    if (subject && !nextPool.some((c) => subjects.find((s) => s.id === subject).test(c.board))) setSubject(null)
  }

  const reveal = reduce
    ? {}
    : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }

  return (
    <section id="courses" className="v4-section v4-finder" aria-labelledby="courses-title">
      <div className="v4-wrap">
        <Question
          id="courses-title"
          intro="Answer two questions and we will point you to the courses that match. Every course is tied to a board topic, has a hands-on practical and ends with a named certificate."
        >
          Which course fits me?
        </Question>

        <div className="v4-chooser">
          <fieldset className="v4-ask">
            <legend><span className="v4-ask__n" aria-hidden="true">1</span>Which stream are you in, or heading to?</legend>
            <div className="v4-choices v4-choices--stream">
              {streamChoices.map((s) => (
                <Choice key={s.id} name={`${uid}-stream`} value={s.id} checked={stream === s.id}
                  onChange={() => pickStream(s.id)} label={s.label} hint={s.hint} />
              ))}
            </div>
          </fieldset>

          <AnimatePresence initial={false}>
            {stream && (
              <motion.fieldset key="q2" className="v4-ask" {...reveal}>
                <legend><span className="v4-ask__n" aria-hidden="true">2</span>Which subject do you enjoy most?</legend>
                <div className="v4-choices">
                  {subjectChoices.map((s) => (
                    <Choice key={s.id} name={`${uid}-subject`} value={s.id} checked={subject === s.id}
                      onChange={() => setSubject(s.id)} label={s.label} />
                  ))}
                </div>
              </motion.fieldset>
            )}
          </AnimatePresence>

          <div className="v4-results" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {subj && (
                <motion.div key={`${stream}-${subject}`} {...reveal}>
                  <p className="v4-results__count">
                    {matches.length === 1 ? 'One course matches' : `${matches.length} courses match`} {subj.label.toLowerCase()}
                    {stream !== 'any' ? ` in ${streamChoices.find((s) => s.id === stream).label}` : ''}.
                  </p>
                  <div className="v4-results__grid">
                    {matches.map((c, i) => (
                      <motion.div key={c.title}
                        {...(reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.06 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] } })}>
                        <CourseCard c={c} showStream={stream === 'any'} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="v4-all">
          <button type="button" className="v4-all__toggle" aria-expanded={listOpen} aria-controls={`${uid}-all`}
            onClick={() => setListOpen((o) => !o)}>
            <span>{listOpen ? 'Hide the full list' : `See all ${all.length} courses`}</span>
            <ChevronDown size={20} aria-hidden="true" className="v4-all__chev" />
          </button>
          <div id={`${uid}-all`} className="v4-all__panel" hidden={!listOpen}>
            <div className="v4-all__tools">
              <label className="v4-search">
                <Search size={18} aria-hidden="true" />
                <span className="v4-sr">Search courses</span>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by subject or tool, like physics, Excel or AI" />
              </label>
              <div className="v4-seg" role="group" aria-label="Filter by stream">
                {[{ id: 'all', label: 'Both streams' }, { id: 'commerce', label: 'Commerce' }, { id: 'computing', label: 'Computing' }].map((o) => (
                  <button key={o.id} type="button" aria-pressed={filter === o.id} onClick={() => setFilter(o.id)}>{o.label}</button>
                ))}
              </div>
            </div>
            <p className="v4-all__count" aria-live="polite">Showing {listed.length} of {all.length}</p>
            {listed.length ? (
              <ul className="v4-all__list">
                {listed.map((c) => <li key={c.title}><CourseCard c={c} /></li>)}
              </ul>
            ) : (
              <p className="v4-all__empty">No course mentions “{query}”. Try a subject or a tool, like economics, physics or Canva.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
