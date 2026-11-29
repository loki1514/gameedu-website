import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../shared/fonts.css'
import './v2.css'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import { About, Capabilities, Programs } from './Overview.jsx'
import Series from './Series.jsx'
import Journey from './Journey.jsx'
import { Partners, Events, Faq, Contact, Footer } from './More.jsx'
import { setLenis } from './scroll.js'

gsap.registerPlugin(ScrollTrigger)

// Review helper: ?still (or ?shot) renders the intro in its finished state for screenshots.
const isStill = () => typeof window !== 'undefined' && /[?&](still|shot)\b/.test(window.location.search)

export default function V2() {
  // Smooth scrolling (skipped under reduced motion), wired into GSAP's ticker so
  // ScrollTrigger and Lenis share one clock. Everything is torn down on unmount.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis = null
    let tick = null
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      tick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      setLenis(lenis)
    }

    // Review helper: /v2?shot=<sectionId>[&dy=px] jumps straight to a section on load.
    const params = new URLSearchParams(window.location.search)
    const shot = params.get('shot')
    let shotTimer = 0
    if (shot) {
      shotTimer = window.setTimeout(() => {
        const el = document.getElementById(shot)
        if (!el) return
        const y = el.getBoundingClientRect().top + window.scrollY - 70 + Number(params.get('dy') || 0)
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
        else window.scrollTo(0, y)
        ScrollTrigger.update()
      }, 600)
    } else if (window.location.hash) {
      const id = window.location.hash.slice(1)
      shotTimer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300)
    }

    // Review hook for scripted screenshots: jump to a y position through Lenis.
    window.__v2scrollTo = (y) => {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
      else window.scrollTo(0, y)
      ScrollTrigger.update()
      return window.scrollY
    }

    let alive = true
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh() })

    return () => {
      alive = false
      delete window.__v2scrollTo
      window.clearTimeout(shotTimer)
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <div className={`v2 ${isStill() ? 'v2--still' : ''}`}>
      <a href="#v2-main" className="skip">Skip to content</a>
      <Header />
      <main id="v2-main">
        <Hero />
        <About />
        <Capabilities />
        <Programs />
        <Series />
        <Journey />
        <Partners />
        <Events />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
