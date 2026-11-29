import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { nav } from '../shared/content.js'
import Mark from './Mark.jsx'
import { anchor, useSmooth } from './smooth.js'

export default function Header() {
  const { go, lock, unlock } = useSmooth()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 600)
  })

  useEffect(() => {
    if (!open) return
    lock()
    firstLinkRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); unlock() }
  }, [open, lock, unlock])

  const close = () => setOpen(false)

  return (
    <header className={`hdr${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap hdr-row">
        <a className="hdr-home" {...anchor(go, 'top', close)} aria-label="GAME home">
          <Mark className="hdr-mark" title="GAME" />
        </a>
        <nav className="hdr-nav" aria-label="Sections">
          <ul>
            {nav.map((n) => (
              <li key={n.id}><a {...anchor(go, n.id)}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-white btn-sm hdr-cta" {...anchor(go, 'courses', close)}>Find your free course</a>
        <button ref={toggleRef} type="button" className="hdr-toggle" aria-expanded={open} aria-controls="v3-menu"
          onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="v3-menu" className="menu" aria-label="Menu"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
            <ul className="wrap">
              {nav.map((n, i) => (
                <li key={n.id} className="menu-item">
                  <motion.a ref={i === 0 ? firstLinkRef : undefined} className="disp" {...anchor(go, n.id, close)}
                    initial={{ y: '110%' }} animate={{ y: '0%' }}
                    transition={{ delay: 0.04 * i, duration: 0.55, ease: [0.2, 0.9, 0.1, 1] }}>
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
