import { Check } from 'lucide-react'
import { about, brand } from '../../shared/content.js'
import { Question } from '../ui.jsx'

export default function About() {
  return (
    <section id="about" className="v4-section v4-about" aria-labelledby="about-title">
      <div className="v4-wrap">
        <Question id="about-title">What is GAME?</Question>
        <div className="v4-about__grid">
          <div className="v4-about__answer">
            <p className="v4-lead">
              GAME is short for {brand.long}. {about.summary}
            </p>
            <p className="v4-about__initiative">
              Our work with universities goes by the name <strong>{brand.initiative}</strong>: {brand.initiativeLine.charAt(0).toLowerCase() + brand.initiativeLine.slice(1)}.
            </p>
          </div>
          <div className="v4-about__aims">
            <div className="v4-aim">
              <h3>Our vision</h3>
              <p>{about.vision}</p>
            </div>
            <div className="v4-aim">
              <h3>Our mission</h3>
              <p>{about.mission}</p>
            </div>
          </div>
        </div>
        <div className="v4-objectives">
          <h3>Five things we set out to do</h3>
          <ul>
            {about.objectives.map((o) => (
              <li key={o}><Check size={18} strokeWidth={2.6} aria-hidden="true" /><span>{o}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
