import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import GameMark from '../shared/GameMark.jsx'
import { nav } from '../shared/content.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let raf = 0
    const check = () => { raf = 0; setScrolled(window.scrollY > window.innerHeight * 0.55) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`v4-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="v4-header__bar">
        <a className="v4-header__home" href="#top" aria-label="GAME, back to top" onClick={() => setOpen(false)}>
          <GameMark tagline={false} animate={false} className="v4-header__mark" title="GAME" />
        </a>
        <nav className="v4-header__nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="v4-btn v4-btn--sun v4-header__cta" href="#contact">Enquire</a>
        <button
          type="button"
          className="v4-header__toggle"
          aria-expanded={open}
          aria-controls="v4-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="v4-sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <nav id="v4-menu" className="v4-menu" aria-label="Main, mobile" hidden={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
