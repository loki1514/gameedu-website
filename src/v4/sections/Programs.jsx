import { programs } from '../../shared/content.js'
import { Question } from '../ui.jsx'

export default function Programs() {
  return (
    <section id="programs" className="v4-section v4-programs" aria-labelledby="programs-title">
      <div className="v4-wrap">
        <Question
          id="programs-title"
          intro="Five program families, run with partner universities. Students who start with the Future Ready series usually go on to the first one."
        >
          What programs does GAME run?
        </Question>
        <ul className="v4-progs">
          {programs.map((p, i) => (
            <li key={p.title} className={`v4-prog${i === 0 ? ' is-next' : ''}`}>
              <p className="v4-prog__level">{p.level}</p>
              <div className="v4-prog__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              {i === 0 && <p className="v4-prog__flag">Next stop after Class XII</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
