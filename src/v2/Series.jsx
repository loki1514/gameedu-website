import { TrendingUp, Telescope, Award, Check } from 'lucide-react'
import { series } from '../shared/content.js'
import FormatDial from './FormatDial.jsx'
import Explorer from './Explorer.jsx'

const promiseIcons = [TrendingUp, Telescope, Award]

export default function Series() {
  const f = series.format
  const titleBase = series.title.replace(/\s*2027$/, '')
  return (
    <section id="series" className="sec series" tabIndex={-1} aria-labelledby="v2-series-h">
      <div className="series__sky" aria-hidden="true" />
      <div className="wrap series__intro">
        <p className="series__name">
          <span className="series__nameText">{titleBase}</span>
          <span className="series__year" aria-hidden="true">2027</span>
          <span className="sr-only">2027</span>
        </p>
        <h2 id="v2-series-h" className="series__headline">{series.headline}</h2>
        <p className="lede series__sub">{series.sub}</p>
        <ul className="promise">
          {series.promise.map((p, i) => {
            const Icon = promiseIcons[i]
            return <li key={p}><Icon size={22} strokeWidth={1.5} aria-hidden="true" />{p}</li>
          })}
        </ul>
      </div>

      <FormatDial />

      <div className="wrap facts">
        <div className="facts__panel glass">
          <h3 className="h3">The details</h3>
          <dl className="facts__dl">
            <div><dt>Who can join</dt><dd>{f.eligibility}</dd></div>
            <div><dt>Mode</dt><dd>{f.mode}</dd></div>
            <div><dt>Cost</dt><dd className="facts__free">{f.cost}</dd></div>
            <div><dt>Taught by</dt><dd>{f.faculty}</dd></div>
            <div><dt>Run with</dt><dd>{series.partner}</dd></div>
            <div><dt>Programme lead</dt><dd>{series.lead}</dd></div>
          </dl>
        </div>
        <div className="facts__outcomes">
          <h3 className="h3">What students take away</h3>
          <ul>
            {f.outcomes.map((o) => <li key={o}><Check size={18} strokeWidth={2} aria-hidden="true" />{o}</li>)}
          </ul>
        </div>
      </div>

      <Explorer />
    </section>
  )
}
