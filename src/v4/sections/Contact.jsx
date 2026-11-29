import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { contact, series } from '../../shared/content.js'
import { Question } from '../ui.jsx'

const interests = [
  `${series.streams[0].name} courses`,
  `${series.streams[1].name} courses`,
  'Not sure yet, please advise',
  'A university partnership',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', board: 'CBSE', interest: interests[0], message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // No backend yet: the enquiry opens in the visitor's own email app, ready to send.
  const onSubmit = (e) => {
    e.preventDefault()
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      `Board: ${form.board}`,
      `Interested in: ${form.interest}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean).join('\n')
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${form.interest}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setSent(true)
  }

  return (
    <section id="contact" className="v4-section v4-contact" aria-labelledby="contact-title">
      <div className="v4-wrap">
        <Question id="contact-title" end
          intro="Send us a few details and the admissions team will reply with batch dates and how to register. Universities can use the same form.">
          How do we sign up?
        </Question>
        <div className="v4-contact__grid">
          <form className="v4-form" onSubmit={onSubmit}>
            <div className="v4-field">
              <label htmlFor="c-name">Student’s name</label>
              <input id="c-name" required autoComplete="name" value={form.name} onChange={set('name')} />
            </div>
            <div className="v4-field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
            </div>
            <div className="v4-field">
              <label htmlFor="c-phone">Phone <span>(optional)</span></label>
              <input id="c-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
            </div>
            <div className="v4-field">
              <label htmlFor="c-board">Board</label>
              <select id="c-board" value={form.board} onChange={set('board')}>
                <option>CBSE</option>
                <option>ICSE</option>
                <option>State Board</option>
                <option>Not applicable</option>
              </select>
            </div>
            <div className="v4-field v4-field--wide">
              <label htmlFor="c-interest">Interested in</label>
              <select id="c-interest" value={form.interest} onChange={set('interest')}>
                {interests.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div className="v4-field v4-field--wide">
              <label htmlFor="c-msg">Anything you would like to ask <span>(optional)</span></label>
              <textarea id="c-msg" rows={4} value={form.message} onChange={set('message')} />
            </div>
            <div className="v4-form__foot">
              <button type="submit" className="v4-btn v4-btn--sun">Email my enquiry</button>
              <p className="v4-form__note" aria-live="polite">
                {sent ? 'Your email app should now be open with the enquiry filled in. Press send there.' : 'This opens your email app with everything filled in.'}
              </p>
            </div>
          </form>
          <aside className="v4-reach" aria-label="Other ways to reach us">
            <h3>Prefer to talk?</h3>
            <ul>
              <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Phone size={18} aria-hidden="true" /><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>
              <li><MapPin size={18} aria-hidden="true" /><span>{contact.city}</span></li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
