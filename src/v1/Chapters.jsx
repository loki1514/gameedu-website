import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { programs, series, journey } from '../shared/content.js'
import { chapters, capByTitle } from './data.js'

gsap.registerPlugin(ScrollTrigger)

function Caps({ titles, label }) {
  return (
    <div className="ch-caps">
      <p className="ch-label">{label}</p>
      <dl>
        {titles.map((t) => (
          <div className="ch-cap" key={t}>
            <dt>{capByTitle[t].title}</dt>
            <dd>{capByTitle[t].text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function StreamCard({ stream, letter, onOpen, picks }) {
  return (
    <div className="ch-stream">
      <div className="ch-stream-head">
        <span className="ch-stream-letter" aria-hidden="true">{letter}</span>
        <div>
          <h3>{stream.name} stream</h3>
          <p>{stream.for}. Ten free four-hour courses in the Future Ready Skills Development Series 2027.</p>
        </div>
      </div>
      <ul className="ch-stream-list">
        {picks.map((i) => (
          <li key={i}>{stream.courses[i].title}</li>
        ))}
        <li className="ch-stream-more">and {stream.courses.length - picks.length} more</li>
      </ul>
      <button type="button" className="btn btn-line" onClick={() => onOpen(stream.id)}>
        See all ten {stream.id === 'commerce' ? 'commerce' : 'computing'} courses
      </button>
    </div>
  )
}

export default function Chapters({ onOpenStream }) {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const [commerce, computing] = series.streams
  const startup = commerce.courses.find((c) => c.title.includes('Startups'))
  const career = journey[journey.length - 1]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.chapter').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => { if (self.isActive) setActive(i) },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="chapters" ref={root} aria-label="What each letter of GAME stands for">
      <div className="ch-rail" aria-hidden="true">
        <div className="ch-rail-in">
          <div className="ch-big-wrap">
            {chapters.map((c, i) => (
              <span
                key={c.letter}
                className={`ch-big glyph-box${i === active ? ' is-on' : ''}${i < active ? ' is-past' : ''}`}
              >
                {c.letter}
              </span>
            ))}
          </div>
          <div className="ch-rail-foot">
            <div className="ch-rail-words">
              {chapters.map((c, i) => (
                <span key={c.letter} className={`ch-rail-word${i === active ? ' is-on' : ''}`}>{c.word}</span>
              ))}
            </div>
            <ol className="ch-ticks">
              {chapters.map((c, i) => (
                <li key={c.letter} className={i === active ? 'is-on' : ''}>{c.letter}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="ch-body">
        {/* G — Global */}
        <article id={chapters[0].anchor} className="chapter" tabIndex={-1} aria-labelledby="ch-g-title">
          <header className="ch-head">
            <span className="ch-drop glyph-box" aria-hidden="true">G</span>
            <h2 id="ch-g-title" className="ch-title">Global</h2>
            <p className="ch-line">{chapters[0].line}</p>
          </header>
          <Caps titles={chapters[0].caps} label="What GAME brings" />
          <div className="ch-note">
            <p className="ch-label">Where students feel it</p>
            <ul className="ch-plain">
              <li><strong>{programs[3].title}.</strong> {programs[3].text}</li>
              <li><strong>{programs[1].title}.</strong> {programs[1].text}</li>
            </ul>
          </div>
        </article>

        {/* A — Academy (programs) */}
        <article id="programs" className="chapter" tabIndex={-1} aria-labelledby="ch-a-title">
          <header className="ch-head">
            <span className="ch-drop glyph-box" aria-hidden="true">A</span>
            <h2 id="ch-a-title" className="ch-title">Academy</h2>
            <p className="ch-line">{chapters[1].line}</p>
          </header>
          <div className="ch-programs">
            <p className="ch-label">Five program families</p>
            <ul className="prog-list">
              {programs.map((p) => (
                <li className="prog" key={p.title}>
                  <span className="prog-level">{p.level}</span>
                  <div>
                    <h3 className="prog-title">{p.title}</h3>
                    <p className="prog-text">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Caps titles={chapters[1].caps} label="Behind every program" />
        </article>

        {/* M — Management */}
        <article id={chapters[2].anchor} className="chapter" tabIndex={-1} aria-labelledby="ch-m-title">
          <header className="ch-head">
            <span className="ch-drop glyph-box" aria-hidden="true">M</span>
            <h2 id="ch-m-title" className="ch-title">Management</h2>
            <p className="ch-line">{chapters[2].line}</p>
          </header>
          <Caps titles={chapters[2].caps} label="What GAME brings" />
          <StreamCard stream={commerce} letter="M" onOpen={onOpenStream} picks={[0, 3, 7]} />
        </article>

        {/* E — Entrepreneurship */}
        <article id={chapters[3].anchor} className="chapter" tabIndex={-1} aria-labelledby="ch-e-title">
          <header className="ch-head">
            <span className="ch-drop glyph-box" aria-hidden="true">E</span>
            <h2 id="ch-e-title" className="ch-title">Entrepreneurship</h2>
            <p className="ch-line">{chapters[3].line}</p>
          </header>
          <Caps titles={chapters[3].caps} label="What GAME brings" />
          <div className="ch-note">
            <p className="ch-label">Startups and careers</p>
            <ul className="ch-plain">
              {startup && (
                <li><strong>{startup.title}.</strong> {startup.practical}</li>
              )}
              <li><strong>{career.step}.</strong> {career.text}</li>
            </ul>
          </div>
          <StreamCard stream={computing} letter="E" onOpen={onOpenStream} picks={[0, 4, 3]} />
        </article>
      </div>
    </section>
  )
}
