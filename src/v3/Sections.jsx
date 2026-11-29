import { about, brand, capabilities, programs } from '../shared/content.js'

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="v3-about-h" tabIndex={-1}>
      <div className="wrap">
        <p className="about-kicker">{brand.long}</p>
        <div className="about-top">
          <h2 id="v3-about-h" className="disp about-h">{brand.initiativeLine}.</h2>
          <p className="about-sum">{about.summary}</p>
        </div>
        <div className="about-grid">
          <div className="about-vm">
            <h3>Vision</h3>
            <p className="disp">{about.vision}</p>
          </div>
          <div className="about-vm">
            <h3>Mission</h3>
            <p className="disp">{about.mission}</p>
          </div>
          <div className="about-obj">
            <h3>Objectives</h3>
            <ul>
              {about.objectives.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </div>
        <p className="about-init">
          We call this way of working <strong>{brand.initiative}</strong>: university, industry and GAME building one program together.
        </p>
      </div>
    </section>
  )
}

export function Capabilities() {
  return (
    <section className="caps" aria-labelledby="v3-caps-h">
      <div className="wrap">
        <h2 id="v3-caps-h" className="disp caps-h">Ten things GAME brings to a partner university.</h2>
        <ul className="caps-list">
          {capabilities.map((c) => (
            <li key={c.title}>
              <h3 className="disp">{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Programs() {
  return (
    <section id="programs" className="progs" aria-labelledby="v3-progs-h" tabIndex={-1}>
      <div className="wrap">
        <div className="progs-top">
          <h2 id="v3-progs-h" className="disp progs-h">After Class XII, this is where it goes.</h2>
          <p className="progs-lede">Five program families, from your first degree to a global MBA, all run with partner universities.</p>
        </div>
        <ul className="progs-list">
          {programs.map((p) => (
            <li key={p.title} className="prog">
              <p className="prog-level">{p.level}</p>
              <h3 className="disp prog-title">{p.title}</h3>
              <p className="prog-text">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
