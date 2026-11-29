import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../shared/fonts.css'
import './v1.css'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import Chapters from './Chapters.jsx'
import Series from './Series.jsx'
import { About, Capabilities, Contact, Events, Faq, Footer, Journey, Partners } from './Sections.jsx'

gsap.registerPlugin(ScrollTrigger)

const HEADER_OFFSET = 72

export default function V1() {
  const root = useRef(null)
  const lenisRef = useRef(null)
  const [stream, setStream] = useState('commerce')

  const scrollToEl = useCallback((el) => {
    if (!el) return
    const lenis = lenisRef.current
    if (lenis) lenis.scrollTo(el, { offset: -HEADER_OFFSET, duration: 1.4 })
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET })
    el.focus?.({ preventScroll: true })
  }, [])

  // Smooth scrolling, anchor navigation and font-load refresh.
  useEffect(() => {
    const node = root.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let tick = null
    let alive = true

    if (!reduce) {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)
      tick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || !node.contains(a)) return
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      if (id === 'top') {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 })
        else window.scrollTo({ top: 0 })
        return
      }
      scrollToEl(el)
    }
    node.addEventListener('click', onClick)

    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh() })

    // Review helper: /v1?shot=<sectionId> jumps straight to a section.
    const shot = new URLSearchParams(window.location.search).get('shot')
    let shotTimer = null
    if (shot) {
      shotTimer = setTimeout(() => {
        const el = document.getElementById(shot)
        if (!el) return
        const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true })
        window.scrollTo(0, y)
        ScrollTrigger.update()
      }, 900)
    }

    return () => {
      alive = false
      clearTimeout(shotTimer)
      node.removeEventListener('click', onClick)
      if (tick) gsap.ticker.remove(tick)
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
        gsap.ticker.lagSmoothing(500, 33)
      }
    }
  }, [scrollToEl])

  // Gentle parallax on the navy fields.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current)
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const d = Number(el.dataset.parallax) || 40
        gsap.fromTo(el, { y: d }, {
          y: -d,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  const openStream = useCallback((id) => {
    setStream(id)
    requestAnimationFrame(() => scrollToEl(document.getElementById('series-explorer')))
  }, [scrollToEl])

  return (
    <div className="v1" ref={root}>
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Chapters onOpenStream={openStream} />
        <Series stream={stream} setStream={setStream} />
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
