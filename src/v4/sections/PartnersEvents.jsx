import { MapPin, Building2 } from 'lucide-react'
import { partners, events, series } from '../../shared/content.js'
import { Question } from '../ui.jsx'

export function Partners() {
  const [uni] = partners.universities
  return (
    <section id="partners" className="v4-section v4-partners" aria-labelledby="partners-title">
      <div className="v4-wrap">
        <Question id="partners-title">Who does GAME work with?</Question>
        <div className="v4-partners__grid">
          <article className="v4-partner">
            <Building2 size={28} strokeWidth={1.8} aria-hidden="true" />
            <h3>{uni}</h3>
            <p>
              Runs the {series.title} with GAME. Courses are taught by {series.format.faculty}, and students who attend on campus tour its labs and career centre.
            </p>
          </article>
          <div className="v4-partners__more">
            <p>{partners.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section id="events" className="v4-section v4-events" aria-labelledby="events-title">
      <div className="v4-wrap">
        <Question id="events-title" intro="The batches and open day below are planned. Dates will be confirmed closer to the time.">
          When can we come?
        </Question>
        <ol className="v4-evts">
          {events.map((e) => {
            const [month, year] = e.when.split(' ')
            return (
              <li key={e.title} className="v4-evt">
                <p className="v4-evt__when"><span className="v4-evt__month">{month}</span> <span className="v4-evt__year">{year}</span></p>
                <div>
                  <p className="v4-evt__kind">{e.kind}</p>
                  <h3>{e.title}</h3>
                  <p className="v4-evt__where"><MapPin size={16} aria-hidden="true" />{e.where}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
