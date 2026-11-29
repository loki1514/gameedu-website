import { brand, facts } from '../shared/content.js'
import Aurora from './Aurora.jsx'
import LuminousMark from './LuminousMark.jsx'
import { onAnchorClick } from './scroll.js'

export default function Hero() {
  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="v2-hero-title">
      <Aurora />
      <div className="hero__inner">
        <h1 id="v2-hero-title" className="hero__title">
          <LuminousMark className="hero__mark" title={`${brand.short}, ${brand.long}`} />
        </h1>
        <p className="hero__line">
          <span className="hero__init">{brand.initiative}</span>
          <span className="hero__initline">{brand.initiativeLine}</span>
        </p>
        <div className="hero__ctas">
          <a href="#series" className="btn btn--light" onClick={(e) => onAnchorClick(e, 'series')}>Explore the 20 free courses</a>
          <a href="#contact" className="btn btn--glass" onClick={(e) => onAnchorClick(e, 'contact')}>Partner with GAME</a>
        </div>
      </div>
      <ul className="hero__facts" aria-label="Future Ready Series at a glance">
        {facts.map((f) => (
          <li key={f.label}>
            <span className="hero__num">{f.prefix || ''}{f.value}</span>
            <span className="hero__lbl">{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
