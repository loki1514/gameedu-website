import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, brand } from '../shared/content.js'
import { onAnchorClick } from './scroll.js'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)
  const sheet = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    sheet.current?.querySelector('a')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => { setOpen(false); onAnchorClick(e, id) }
  const links = nav.filter((n) => n.id !== 'contact')

  return (
    <header className={`hdr ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="hdr__bar">
        <a href="#top" className="hdr__brand" onClick={(e) => go(e, 'top')} aria-label={`${brand.short}, back to top`}>
          <span className="hdr__word">GAME<sup>™</sup></span>
          <span className="hdr__long">Global Academy of<br />Management and Entrepreneurship</span>
        </a>
        <nav aria-label="Sections" className="hdr__nav">
          <ul>
            {links.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={(e) => go(e, n.id)}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="btn btn--glass hdr__cta" onClick={(e) => go(e, 'contact')}>Enquire</a>
        <button ref={menuBtn} type="button" className="hdr__menu" aria-expanded={open} aria-controls="v2-menu"
          onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <div id="v2-menu" ref={sheet} className="hdr__sheet" hidden={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={(e) => go(e, n.id)}>{n.label}</a></li>
          ))}
        </ul>
      </div>
    </header>
  )
}
