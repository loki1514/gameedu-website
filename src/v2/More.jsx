import { useId, useState } from 'react'
import { Plus, Mail, Phone, MapPin, Building2 } from 'lucide-react'
import { partners, events, faqs, contact, brand, nav, series } from '../shared/content.js'
import LuminousMark from './LuminousMark.jsx'
import { onAnchorClick } from './scroll.js'

export function Partners() {
  return (
    <section id="partners" className="sec partners" tabIndex={-1} aria-labelledby="v2-partners-h">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="v2-partners-h" className="h2">Partners and affiliations</h2>
          <p className="sec__sub">The universities we work with, and the bodies that recognise them.</p>
        </header>
        <div className="partners__grid">
          {partners.universities.map((u) => (
            <article key={u} className="plaque glass">
              <Building2 size={26} strokeWidth={1.4} aria-hidden="true" />
              <p className="plaque__role">University partner</p>
              <h3 className="plaque__name">{u}</h3>
              <p className="plaque__text">Runs the {series.title} with GAME, on campus and online.</p>
            </article>
          ))}
          <div className="plaque plaque--empty">
            <p>{partners.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function monthParts(when) {
  const [m, y] = when.split(' ')
  return { m, y }
}

export function Events() {
  return (
    <section id="events" className="sec events" tabIndex={-1} aria-labelledby="v2-events-h">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="v2-events-h" className="h2">Upcoming dates</h2>
          <p className="sec__sub">Dates are provisional until each batch is confirmed.</p>
        </header>
        <ul className="events__list">
          {events.map((e) => {
            const { m, y } = monthParts(e.when)
            return (
              <li key={e.title} className="event">
                <p className="event__when"><span className="event__m">{m}</span><span className="event__y">{y}</span></p>
                <div className="event__body">
                  <span className="event__kind">{e.kind}</span>
                  <h3 className="event__title">{e.title}</h3>
                  <p className="event__where"><MapPin size={15} strokeWidth={1.6} aria-hidden="true" />{e.where}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  const base = useId()
  return (
    <section id="faq" className="sec faq" tabIndex={-1} aria-labelledby="v2-faq-h">
      <div className="wrap faq__grid">
        <header className="sec__head">
          <h2 id="v2-faq-h" className="h2">Questions students and parents ask</h2>
          <p className="sec__sub">Anything else, write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
        </header>
        <div className="faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const id = `${base}-faq-${i}`
            return (
              <div key={f.q} className={`qa ${isOpen ? 'is-open' : ''}`}>
                <h3 className="qa__q">
                  <button type="button" aria-expanded={isOpen} aria-controls={id} id={`${id}-b`}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <Plus className="qa__icon" size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div id={id} role="region" aria-labelledby={`${id}-b`} className="qa__a" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', role: 'Class XII student', message: '' })
  const [opened, setOpened] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `Enquiry from ${form.name || 'the website'} (${form.role})`
    const body = `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}\nI am: ${form.role}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }
  return (
    <section id="contact" className="sec contact" tabIndex={-1} aria-labelledby="v2-contact-h">
      <div className="contact__glow" aria-hidden="true" />
      <div className="wrap contact__grid">
        <div className="contact__lead">
          <h2 id="v2-contact-h" className="h2 contact__h">Start with a conversation</h2>
          <p className="lede">Students and parents can ask about the free Future Ready courses. Universities can ask how a partnership with GAME would work on their campus.</p>
          <ul className="contact__ways">
            <li><Mail size={18} strokeWidth={1.6} aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Phone size={18} strokeWidth={1.6} aria-hidden="true" /><span>{contact.phone}</span></li>
            <li><MapPin size={18} strokeWidth={1.6} aria-hidden="true" /><span>{contact.city}</span></li>
          </ul>
        </div>
        <form className="cform glass" onSubmit={onSubmit} aria-describedby="v2-cform-note">
          <div className="cform__row">
            <label htmlFor="v2-name">Your name</label>
            <input id="v2-name" name="name" autoComplete="name" required value={form.name} onChange={set('name')} />
          </div>
          <div className="cform__row">
            <label htmlFor="v2-email">Email</label>
            <input id="v2-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} />
          </div>
          <div className="cform__row">
            <label htmlFor="v2-role">I am</label>
            <select id="v2-role" name="role" value={form.role} onChange={set('role')}>
              <option>Class XII student</option>
              <option>Parent</option>
              <option>University or institution</option>
              <option>Someone else</option>
            </select>
          </div>
          <div className="cform__row">
            <label htmlFor="v2-msg">Your question</label>
            <textarea id="v2-msg" name="message" rows={4} value={form.message} onChange={set('message')} />
          </div>
          <button type="submit" className="btn btn--light cform__send">Write to GAME</button>
          <p id="v2-cform-note" className="cform__note" aria-live="polite">
            {opened ? 'Your email app should now be open with this message ready to send.' : 'This opens your email app with your message filled in.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <LuminousMark className="foot__mark" play={false} />
          <p className="foot__long"><span className="foot__init">{brand.initiative}</span> {brand.initiativeLine}.</p>
        </div>
        <nav aria-label="Footer" className="foot__nav">
          <ul>
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} onClick={(e) => onAnchorClick(e, n.id)}>{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="wrap foot__base">
        <span>© 2026 {brand.short}, {brand.domain}</span>
        <span>{contact.city}</span>
      </div>
    </footer>
  )
}
