import { useId, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { about, brand, contact, events, faqs, journey, nav, partners, series } from '../shared/content.js'
import GameMark from '../shared/GameMark.jsx'
import { chapters, capByTitle } from './data.js'
import { MagneticLink, Reveal } from './ui.jsx'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  return (
    <section id="about" className="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap about-grid">
        <h2 id="about-title" className="about-h">About GAME</h2>
        <p className="about-summary">{about.summary}</p>
        <div className="about-vm">
          <div>
            <h3 className="about-label">Vision</h3>
            <p className="about-vm-text">{about.vision}</p>
          </div>
          <div>
            <h3 className="about-label">Mission</h3>
            <p className="about-vm-text">{about.mission}</p>
          </div>
        </div>
        <div className="about-obj">
          <h3 className="about-label">What we set out to do</h3>
          <ul>
            {about.objectives.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Capabilities() {
  return (
    <section id="capabilities" className="caps" aria-labelledby="caps-title">
      <div className="wrap">
        <div className="caps-head" data-parallax="60">
          <Reveal as="h2" id="caps-title" className="caps-title" text="Ten things GAME brings to a partner university" />
          <p className="caps-sub">Each one sits under a letter of our name. Choose a letter to read how it works.</p>
        </div>
        <div className="caps-cols">
          {chapters.map((c) => (
            <a className="caps-col" href={`#${c.anchor}`} key={c.letter}>
              <span className="caps-letter glyph-box" aria-hidden="true">{c.letter}</span>
              <span className="caps-word">{c.word}</span>
              <ul>
                {c.caps.map((t) => <li key={t}>{capByTitle[t].title}</li>)}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  const root = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current)
    mm.add({
      wide: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
      narrow: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
    }, (ctx) => {
      const prop = ctx.conditions.wide ? 'scaleX' : 'scaleY'
      gsap.fromTo('.jr-fill', { [prop]: 0 }, {
        [prop]: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.jr-list', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
      })
      gsap.utils.toArray('.jr-step').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          onEnter: () => el.classList.add('is-reached'),
          onLeaveBack: () => el.classList.remove('is-reached'),
        })
      })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.utils.toArray('.jr-step').forEach((el) => el.classList.add('is-reached'))
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="journey" className="journey" ref={root} aria-labelledby="journey-title">
      <div className="wrap">
        <div className="jr-head">
          <Reveal as="h2" id="journey-title" className="jr-title" text="From Class XII to a career, step by step" />
          <p className="jr-sub">How a student moves through GAME, from a free course in Class XII to a job.</p>
        </div>
        <div className="jr-body">
          <div className="jr-line" aria-hidden="true"><span className="jr-fill" /></div>
          <ol className="jr-list">
            {journey.map((j, i) => (
              <li className="jr-step" key={j.step}>
                <span className="jr-n" aria-hidden="true">{i + 1}</span>
                <h3 className="jr-step-title">{j.step}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Partners() {
  return (
    <section id="partners" className="partners" tabIndex={-1} aria-labelledby="partners-title">
      <div className="wrap pa-grid">
        <div>
          <h2 id="partners-title" className="pa-title">Partners and affiliations</h2>
          <p className="pa-intro">
            Through its {brand.initiative} initiative, GAME partners with universities in making next-generation professionals.
          </p>
        </div>
        <div className="pa-list">
          {partners.universities.map((u) => (
            <div className="pa-uni" key={u}>
              <p className="pa-uni-name">{u}</p>
              <p className="pa-uni-role">
                Runs the {series.title} with GAME. Faculty teach the master classes and students visit the campus, labs and career centre.
              </p>
            </div>
          ))}
          <p className="pa-pending">{partners.note}</p>
          <a className="btn btn-line" href="#contact">Become a partner university</a>
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section id="events" className="events" tabIndex={-1} aria-labelledby="events-title">
      <div className="wrap">
        <div className="ev-head">
          <h2 id="events-title" className="ev-title">Dates for 2027</h2>
          <p className="ev-note">Provisional. Exact dates will be confirmed with schools and the university.</p>
        </div>
        <ol className="ev-list">
          {events.map((e) => {
            const [month, year] = e.when.split(' ')
            return (
              <li className="ev" key={e.title}>
                <p className="ev-when"><span className="ev-month">{month}</span><span className="ev-year">{year}</span></p>
                <div className="ev-main">
                  <h3 className="ev-name">{e.title}</h3>
                  <p className="ev-where">{e.where}</p>
                </div>
                <p className="ev-kind">{e.kind}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const reduce = useReducedMotion()
  return (
    <li className={`faq-item${open ? ' is-open' : ''}`}>
      <h3 className="faq-q">
        <button type="button" aria-expanded={open} aria-controls={`${id}-a`} id={`${id}-q`} onClick={() => setOpen((o) => !o)}>
          <span>{q}</span>
          <Plus className="faq-icon" size={22} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="faq-a" hidden={!open}>
        {open && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {a}
          </motion.p>
        )}
      </div>
    </li>
  )
}

export function Faq() {
  return (
    <section id="faq" className="faq" tabIndex={-1} aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <h2 id="faq-title" className="faq-title">Questions parents and students ask</h2>
          <p>Anything else, write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
        </div>
        <ul className="faq-list">
          {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = `Enquiry from ${d.get('name') || 'the website'} (${d.get('role')})`
    const body = `${d.get('message') || ''}\n\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nI am: ${d.get('role')}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap ct-grid">
        <div className="ct-side" data-parallax="40">
          <Reveal as="h2" id="contact-title" className="ct-title" text="Talk to us about a course or a partnership" />
          <p className="ct-text">
            Students and parents: ask about the free Future Ready courses. Universities: ask how GAME works with your campus.
          </p>
          <dl className="ct-dl">
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Based in</dt><dd>{contact.city}</dd></div>
          </dl>
        </div>
        <form className="ct-form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="v1-name">Your name</label>
            <input id="v1-name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="v1-email">Email</label>
            <input id="v1-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="v1-role">I am</label>
            <select id="v1-role" name="role" defaultValue="A Class XII student">
              <option>A Class XII student</option>
              <option>A parent</option>
              <option>From a university or college</option>
              <option>From a company</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="v1-msg">Your question</label>
            <textarea id="v1-msg" name="message" rows={4} />
          </div>
          <div className="ct-actions">
            <MagneticLink as="button" type="submit" className="btn btn-red">
              Write to GAME
            </MagneticLink>
            <p className="ct-hint" role="status">
              {sent ? `Your email app should open with this message. If it does not, write to ${contact.email}.` : 'Opens your email app with the message filled in.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <GameMark className="ft-mark" color="#FFFFFF" accent="#E3120B" animate={false} />
          <nav aria-label="Footer" className="ft-nav">
            <ul>
              {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <div className="ft-bottom">
          <p>© 2026 {brand.long}</p>
          <p>{brand.domain}</p>
        </div>
      </div>
    </footer>
  )
}
