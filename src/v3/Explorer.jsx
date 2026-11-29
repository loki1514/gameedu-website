import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { BookOpen, Award, Wrench, Plus } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COURSES, STREAMS, SUBJECTS } from './subjects.js'
import { KineticLine } from './Kinetic.jsx'

const ALL = 'All'
const spring = { type: 'spring', stiffness: 420, damping: 38 }

function Tile({ c, open, onToggle, subject }) {
  const id = `v3-c-${c.key}`
  return (
    <motion.li layout className={`tile tile-${c.stream}${open ? ' is-open' : ''}`}
      initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
      transition={spring}>
      <button type="button" className="tile-btn" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <motion.span layout="position" className="tile-stream">{c.streamName}</motion.span>
        <motion.span layout="position" className="tile-title">{c.title}</motion.span>
        <span className="tile-plus" aria-hidden="true"><Plus size={20} /></span>
      </button>
      <motion.ul layout="position" className="tile-subjects" aria-label="Board subjects">
        {c.subjects.map((s) => <li key={s} className={s === subject ? 'is-match' : undefined}>{s}</li>)}
      </motion.ul>
      <AnimatePresence initial={false}>
        {open && (
          <motion.dl id={id} className="tile-detail" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.35 } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}>
            <div><dt><BookOpen size={18} aria-hidden="true" />From your board syllabus</dt><dd>{c.board}</dd></div>
            <div><dt><Wrench size={18} aria-hidden="true" />In the 1-hour practical</dt><dd>{c.practical}</dd></div>
            <div><dt><Award size={18} aria-hidden="true" />You leave with</dt><dd>{c.cert}</dd></div>
          </motion.dl>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default function Explorer() {
  const [subject, setSubject] = useState(ALL)
  const [stream, setStream] = useState(ALL)
  const [open, setOpen] = useState(null)

  const inStream = useMemo(() => COURSES.filter((c) => stream === ALL || c.stream === stream), [stream])
  const list = inStream.filter((c) => subject === ALL || c.subjects.includes(subject))
  const count = (s) => inStream.filter((c) => c.subjects.includes(s)).length
  const otherStream = STREAMS.find((s) => s.id !== stream)

  // The page grows and shrinks as tiles come and go; re-measure pinned sections below.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => clearTimeout(t)
  }, [subject, stream, open])

  const n = list.length
  const lineA = subject === ALL ? 'Start with a subject you already study.' : `You study ${subject}.`
  const lineB = subject === ALL
    ? `${n} free courses, each built on a Class XII board topic.`
    : n
      ? `${n === 1 ? 'One free course turns' : `${n} free courses turn`} it into a career skill.`
      : 'No course in this stream uses it yet.'

  return (
    <section id="courses" className="xp" aria-labelledby="v3-xp-h" tabIndex={-1}>
      <div className="wrap">
        <h2 id="v3-xp-h" className="sr-only">Pick your subject: explore all 20 courses</h2>
        <p className="sr-only" aria-live="polite">{lineA} {lineB}</p>
        <div className="xp-head disp" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${subject}-${stream}`} className="xp-lines">
              <KineticLine as="p" text={lineA} className="xp-a" step={0.014} />
              <KineticLine as="p" text={lineB} className="xp-b" base={0.12} step={0.008} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="xp-controls">
          <div className="xp-group" role="group" aria-label="Subjects you study">
            <p className="xp-label" aria-hidden="true">I study</p>
            <div className="chips">
              {[ALL, ...SUBJECTS.map((s) => s.id)].map((s) => {
                const k = s === ALL ? inStream.length : count(s)
                return (
                  <button key={s} type="button" className={`chip${subject === s ? ' is-on' : ''}`} aria-pressed={subject === s}
                    onClick={() => { setSubject(s); setOpen(null) }}>
                    {subject === s && <motion.span layoutId="v3-chip-bg" className="chip-bg" transition={spring} />}
                    <span className="chip-t">{s === ALL ? 'Everything' : s}</span>
                    <span className="chip-n" aria-label={`${k} courses`}>{k}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="xp-group" role="group" aria-label="Stream">
            <p className="xp-label" aria-hidden="true">Heading to</p>
            <div className="seg">
              {[{ id: ALL, name: 'Either stream' }, ...STREAMS].map((s) => (
                <button key={s.id} type="button" className={`seg-b${stream === s.id ? ' is-on' : ''}`} aria-pressed={stream === s.id}
                  onClick={() => { setStream(s.id); setOpen(null) }}>
                  {stream === s.id && <motion.span layoutId="v3-seg-bg" className="seg-bg" transition={spring} />}
                  <span>{s.id === ALL ? s.name : s.id === 'commerce' ? 'BBA / B.Com' : 'BCA'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <LayoutGroup>
          <motion.ul layout className="tiles">
            <AnimatePresence mode="popLayout">
              {list.map((c) => (
                <Tile key={c.key} c={c} subject={subject} open={open === c.key}
                  onToggle={() => setOpen((o) => (o === c.key ? null : c.key))} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        {n === 0 && (
          <div className="xp-empty">
            <p>{subject} shows up in the {otherStream?.name} stream instead.</p>
            <button type="button" className="btn btn-blue" onClick={() => setStream(otherStream.id)}>Show {otherStream?.name} courses</button>
          </div>
        )}
      </div>
    </section>
  )
}
