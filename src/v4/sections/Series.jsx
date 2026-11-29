import { Check } from 'lucide-react'
import { series, facts } from '../../shared/content.js'
import { Question } from '../ui.jsx'

export default function Series() {
  const f = series.format
  const details = [
    { term: 'Who can join', def: f.eligibility },
    { term: 'What it costs', def: `${f.cost}. The courses, materials and certificate cost nothing.` },
    { term: 'How it runs', def: `${f.mode}. Attend on campus to also tour the labs and career centre.` },
    { term: 'Who teaches', def: f.faculty },
    { term: 'Run with', def: `${series.partner}, led by ${series.lead}` },
  ]
  return (
    <section id="series" className="v4-section v4-series" aria-labelledby="series-title">
      <div className="v4-wrap">
        <Question id="series-title">What is the Future Ready series?</Question>
        <div className="v4-series__grid">
          <div className="v4-series__answer">
            <p className="v4-lead">
              It is the {series.title}: {series.sub.charAt(0).toLowerCase() + series.sub.slice(1)}
            </p>
            <p className="v4-series__headline">{series.headline}.</p>
            <ul className="v4-promise" aria-label="What it promises">
              {series.promise.map((p) => (
                <li key={p}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </div>
          <dl className="v4-facts" aria-label="The series in four numbers">
            {facts.map((x) => (
              <div key={x.label} className="v4-fact">
                <dt>{x.label}</dt>
                <dd>{x.prefix || ''}{x.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="v4-details">
          <h3 className="v4-details__title">The short version, for parents</h3>
          <dl className="v4-details__list">
            {details.map((d) => (
              <div key={d.term}>
                <dt>{d.term}</dt>
                <dd>{d.def}</dd>
              </div>
            ))}
            <div>
              <dt>What you leave with</dt>
              <dd>
                <ul className="v4-outcomes">
                  {f.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
