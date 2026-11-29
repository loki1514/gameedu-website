import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus, Mail, MapPin } from 'lucide-react'
import { brand, contact, events, faqs, nav, partners, series } from '../shared/content.js'
import GameMark from '../shared/GameMark.jsx'
import { anchor, useSmooth } from './smooth.js'

const YEAR = new Date().getFullYear()

export function Partners() {
  return (
    <section id="partners" className="ptn" aria-labelledby="v3-ptn-h" tabIndex={-1}>
      <div className="wrap ptn-grid">
        <h2 id="v3-ptn-h" className="ptn-label">Partners and affiliations</h2>
        <div>
          <p className="ptn-role">University partner, Future Ready Skills Development Series 2027</p>
          <ul className="ptn-list">
            {partners.universities.map((u) => <li key={u} className="disp">{u}</li>)}
          </ul>
          <p className="ptn-note">{partners.note}</p>
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section id="events" className="evt" aria-labelledby="v3-evt-h" tabIndex={-1}>
      <div className="wrap">
        <h2 id="v3-evt-h" className="disp evt-h">Coming up in 2027.</h2>
        <p className="evt-note">Dates are indicative until each batch is confirmed.</p>
        <ul className="evt-list">
          {events.map((e) => (
            <li key={e.title} className="evt-row">
              <p className="evt-when disp">{e.when.replace(' 2027', '')}</p>
              <div className="evt-body">
                <span className={`evt-kind evt-kind-${e.kind === 'Bootcamp' ? 'b' : 'o'}`}>{e.kind}</span>
                <h3>{e.title}</h3>
                <p>{e.where}, {e.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FaqItem({ f }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li className={`faq-item${open ? ' is-open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`${id}-p`} id={`${id}-b`} onClick={() => setOpen((v) => !v)}>
          <span>{f.q}</span>
          <span className="faq-icon" aria-hidden="true"><Plus size={22} /></span>
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-b`} hidden={!open}>
        <AnimatePresence>
          {open && (
            <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>{f.a}</motion.p>
          )}
        </AnimatePresence>
      </div>
    </li>
  )
}

export function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="v3-faq-h" tabIndex={-1}>
      <div className="wrap faq-grid">
        <h2 id="v3-faq-h" className="disp faq-h">Questions students ask first.</h2>
        <ul className="faq-list">
          {faqs.map((f) => <FaqItem key={f.q} f={f} />)}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = `Future Ready 2027 enquiry from ${d.get('name') || 'a student'}`
    const body = [
      `Name: ${d.get('name')}`,
      `I am: ${d.get('role')}`,
      `Interested in: ${d.get('stream')}`,
      `Email: ${d.get('email')}`,
      '',
      d.get('message') || '',
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section id="contact" className="ct" aria-labelledby="v3-ct-h" tabIndex={-1}>
      <div className="wrap ct-grid">
        <div className="ct-copy">
          <h2 id="v3-ct-h" className="disp ct-h">Save a seat for 2027.</h2>
          <p>Tell us who you are and which stream you are heading to. We will reply with batch dates for the Future Ready series at {series.partner}.</p>
          <ul className="ct-meta">
            <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><MapPin size={18} aria-hidden="true" />{contact.city}</li>
          </ul>
        </div>
        <form className="ct-form" onSubmit={onSubmit}>
          <div className="f-row">
            <label htmlFor="v3-name">Your name</label>
            <input id="v3-name" name="name" autoComplete="name" required />
          </div>
          <div className="f-row">
            <label htmlFor="v3-email">Email</label>
            <input id="v3-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="f-2">
            <div className="f-row">
              <label htmlFor="v3-role">I am a</label>
              <select id="v3-role" name="role" defaultValue="Class XII student">
                <option>Class XII student</option>
                <option>Parent</option>
                <option>School teacher or counsellor</option>
                <option>University</option>
              </select>
            </div>
            <div className="f-row">
              <label htmlFor="v3-stream">Interested in</label>
              <select id="v3-stream" name="stream" defaultValue="Not sure yet">
                <option>Commerce & Management (BBA, B.Com)</option>
                <option>Computer Applications (BCA)</option>
                <option>Not sure yet</option>
              </select>
            </div>
          </div>
          <div className="f-row">
            <label htmlFor="v3-msg">Anything else <span>(optional)</span></label>
            <textarea id="v3-msg" name="message" rows={3} />
          </div>
          <button type="submit" className="btn btn-red">Email my enquiry</button>
          <p className="f-help" aria-live="polite">
            {sent ? `Your email app should now open with this enquiry. If it did not, write to ${contact.email}.` : 'This opens your email app with the details filled in.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  const { go } = useSmooth()
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <GameMark animate={false} className="ft-mark" />
          <div className="ft-cta">
            <p className="disp">Twenty free courses. One of them starts with your subject.</p>
            <a className="btn btn-blue" {...anchor(go, 'courses')}>Pick your subject</a>
          </div>
        </div>
        <div className="ft-row">
          <p className="ft-line">{brand.initiative}. {brand.initiativeLine}.</p>
          <nav aria-label="Footer">
            <ul className="ft-nav">
              {nav.map((n) => <li key={n.id}><a {...anchor(go, n.id)}>{n.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="ft-legal">© {YEAR} {brand.long}. {brand.domain}</p>
      </div>
    </footer>
  )
}
