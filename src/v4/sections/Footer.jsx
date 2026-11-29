import GameMark from '../../shared/GameMark.jsx'
import { brand, nav } from '../../shared/content.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="v4-footer">
      <div className="v4-wrap v4-footer__inner">
        <div className="v4-footer__brand">
          <GameMark animate={false} className="v4-footer__mark" />
          <p><strong>{brand.initiative}</strong>. {brand.initiativeLine}.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
          </ul>
        </nav>
        <p className="v4-footer__legal">© {YEAR} {brand.long}. {brand.domain}</p>
      </div>
    </footer>
  )
}
