import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { nav, contact } from '../shared/content.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const btn = useRef(null)
  const menu = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      setScrolled(window.scrollY > 24)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', on, { passive: true })
    return () => {
      window.removeEventListener('scroll', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const first = menu.current?.querySelector('a, button')
    first?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
      if (e.key === 'Tab' && menu.current) {
        const items = [...menu.current.querySelectorAll('a, button')]
        const i = items.indexOf(document.activeElement)
        if (e.shiftKey && i === 0) { e.preventDefault(); items[items.length - 1].focus() }
        if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`hd${scrolled ? ' is-scrolled' : ''}`}>
      <div className="hd-in">
        <a href="#top" className="hd-mark" aria-label="GAME, back to top">
          GAME<span className="hd-tm" aria-hidden="true">™</span>
        </a>
        <nav aria-label="Primary" className="hd-nav">
          <ul>
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-navy btn-sm hd-cta" href="#contact">Enquire</a>
        <button
          ref={btn}
          type="button"
          className="hd-menu"
          aria-expanded={open}
          aria-controls="v1-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="hd-menu-bars" aria-hidden="true"><span /><span /></span>
          Menu
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="v1-menu"
            ref={menu}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="menu-top">
              <span className="hd-mark hd-mark-light" aria-hidden="true">GAME<span className="hd-tm">™</span></span>
              <button type="button" className="menu-close" onClick={() => { setOpen(false); btn.current?.focus() }}>
                Close
              </button>
            </div>
            <nav aria-label="Menu">
              <ul className="menu-list">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="menu-foot">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
