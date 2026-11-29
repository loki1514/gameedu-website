import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import '../shared/fonts.css'
import './v4.css'
import RouteLayer from './Route.jsx'
import Header from './Header.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Journey from './sections/Journey.jsx'
import Series from './sections/Series.jsx'
import FourHours from './sections/FourHours.jsx'
import CourseFinder from './sections/CourseFinder.jsx'
import Hub from './sections/Hub.jsx'
import Programs from './sections/Programs.jsx'
import { Partners, Events } from './sections/PartnersEvents.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

const HEADER_OFFSET = -76

export default function V4() {
  const rootRef = useRef(null)
  const mainRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis = null
    let raf = 0
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.12, smoothWheel: true })
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
      raf = requestAnimationFrame(loop)
    }

    const goTo = (el, immediate = false) => {
      if (lenis) lenis.scrollTo(el, { offset: HEADER_OFFSET, immediate })
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET, behavior: 'auto' })
    }

    // In-page anchors scroll through Lenis and hand focus to the section for keyboard users.
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || !root.contains(a)) return
      const id = a.getAttribute('href').slice(1)
      const el = id && document.getElementById(id)
      if (!el) return
      e.preventDefault()
      goTo(el)
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
    root.addEventListener('click', onClick)

    // Review helper: /v4?shot=<sectionId> jumps straight to a section on load.
    const shot = new URLSearchParams(window.location.search).get('shot')
    let shotTimer = 0
    if (shot) {
      shotTimer = setTimeout(() => {
        const el = document.getElementById(shot)
        if (el) goTo(el, true)
      }, 700)
    }

    return () => {
      root.removeEventListener('click', onClick)
      clearTimeout(shotTimer)
      if (raf) cancelAnimationFrame(raf)
      if (lenis) lenis.destroy()
    }
  }, [])

  return (
    <div className="v4" ref={rootRef}>
      <a className="v4-skip" href="#about">Skip to content</a>
      <Header />
      <main className="v4-main" ref={mainRef}>
        <RouteLayer mainRef={mainRef} />
        <Hero />
        <About />
        <Journey />
        <Series />
        <FourHours />
        <CourseFinder />
        <Hub />
        <Programs />
        <Partners />
        <Events />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
