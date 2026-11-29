import { useCallback, useEffect, useMemo, useRef } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../shared/fonts.css'
import './v3.css'
import { SmoothCtx } from './smooth.js'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import Marquee from './Marquee.jsx'
import Series from './Series.jsx'
import Explorer from './Explorer.jsx'
import Journey from './Journey.jsx'
import { About, Capabilities, Programs } from './Sections.jsx'
import { Partners, Events, Faq, Contact, Footer } from './Rest.jsx'
import Cursor from './Cursor.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function V3() {
  const reduce = useReducedMotion()
  const lenisRef = useRef(null)

  // Smooth scroll, driven by GSAP's ticker so pinned ScrollTriggers stay in sync.
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduce])

  // Re-measure once web fonts land. ?shot=<id> jumps to a section (used for review screenshots).
  useEffect(() => {
    let alive = true
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh() })
    const shot = new URLSearchParams(window.location.search).get('shot')
    let t
    if (shot) {
      t = setTimeout(() => {
        const el = document.getElementById(shot)
        if (!el) return
        const y = el.getBoundingClientRect().top + window.scrollY
        if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true })
        else window.scrollTo(0, y)
      }, 900)
    }
    return () => { alive = false; clearTimeout(t) }
  }, [])

  const go = useCallback((id) => {
    const lenis = lenisRef.current
    const el = id === 'top' ? null : document.getElementById(id)
    if (id !== 'top' && !el) return
    if (lenis) lenis.scrollTo(el ?? 0, { offset: el ? -8 : 0, duration: 1.3 })
    else if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    if (el) el.focus({ preventScroll: true })
    window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`)
  }, [reduce])

  const smooth = useMemo(() => ({
    go,
    lock: () => lenisRef.current?.stop(),
    unlock: () => lenisRef.current?.start(),
  }), [go])

  return (
    <MotionConfig reducedMotion="user">
      <SmoothCtx.Provider value={smooth}>
        <div className="v3" id="top">
          <a className="skip" href="#courses">Skip to the course explorer</a>
          <Header />
          <main>
            <Hero />
            <Marquee />
            <Series />
            <Explorer />
            <Journey />
            <About />
            <Capabilities />
            <Programs />
            <Partners />
            <Events />
            <Faq />
            <Contact />
          </main>
          <Footer />
          <Cursor />
        </div>
      </SmoothCtx.Provider>
    </MotionConfig>
  )
}
