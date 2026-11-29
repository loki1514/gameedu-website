import { useEffect, useRef } from 'react'
import {
  Factory, Globe2, BadgeCheck, Languages, PencilRuler, Presentation,
  MonitorSmartphone, BriefcaseBusiness, FlaskConical, LayoutDashboard,
} from 'lucide-react'
import { about, capabilities, programs } from '../shared/content.js'

export function About() {
  return (
    <section id="about" className="sec about" tabIndex={-1} aria-labelledby="v2-about-h">
      <div className="wrap about__grid">
        <div className="about__lead">
          <h2 id="v2-about-h" className="h2">Universities teach. We bring the world of work into the room.</h2>
          <p className="lede">{about.summary}</p>
        </div>
        <div className="about__vm">
          <figure className="vm glass">
            <figcaption>Our vision</figcaption>
            <blockquote>{about.vision}</blockquote>
          </figure>
          <figure className="vm glass">
            <figcaption>Our mission</figcaption>
            <blockquote>{about.mission}</blockquote>
          </figure>
        </div>
      </div>
      <div className="wrap objectives">
        <h3 className="h3">What we set out to do</h3>
        <ul>
          {about.objectives.map((o) => <li key={o}><span className="spark" aria-hidden="true" />{o}</li>)}
        </ul>
      </div>
    </section>
  )
}

const capIcons = [Factory, Globe2, BadgeCheck, Languages, PencilRuler, Presentation, MonitorSmartphone, BriefcaseBusiness, FlaskConical, LayoutDashboard]

// One spotlight shared by the whole grid: a single pointer listener writes each
// card's local cursor position, so the light moves continuously across cards.
export function Capabilities() {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || !window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let last = null
    const apply = () => {
      raf = 0
      if (!last) return
      const cards = grid.children
      for (let i = 0; i < cards.length; i++) {
        const r = cards[i].getBoundingClientRect()
        cards[i].style.setProperty('--sx', `${last.x - r.left}px`)
        cards[i].style.setProperty('--sy', `${last.y - r.top}px`)
      }
    }
    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY }
      grid.classList.add('is-lit')
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onLeave = () => grid.classList.remove('is-lit')
    grid.addEventListener('pointermove', onMove)
    grid.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      grid.removeEventListener('pointermove', onMove)
      grid.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section id="capabilities" className="sec caps" aria-labelledby="v2-caps-h">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="v2-caps-h" className="h2">Ten things GAME brings to a partner university</h2>
          <p className="sec__sub">A university keeps its degrees and its campus. We add the parts that connect teaching to employers, to other countries and to modern classrooms.</p>
        </header>
        <ul className="caps__grid" ref={gridRef}>
          {capabilities.map((c, i) => {
            const Icon = capIcons[i]
            return (
              <li key={c.title} className="cap">
                <Icon className="cap__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="cap__title">{c.title}</h3>
                <p className="cap__text">{c.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Programs() {
  return (
    <section id="programs" className="sec progs" tabIndex={-1} aria-labelledby="v2-progs-h">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="v2-progs-h" className="h2">Five program families</h2>
          <p className="sec__sub">Degrees, short credentials, exchange and the platform that holds them together, each delivered with a partner university.</p>
        </header>
        <ul className="progs__list">
          {programs.map((p) => (
            <li key={p.title} className="prog">
              <span className="prog__level">{p.level}</span>
              <div className="prog__body">
                <h3 className="prog__title">{p.title}</h3>
                <p className="prog__text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
