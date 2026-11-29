import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brand } from '../shared/content.js'
import { chapters } from './data.js'
import { MagneticLink } from './ui.jsx'

gsap.registerPlugin(ScrollTrigger)

const LETTERS = ['G', 'A', 'M', 'E']

// Offset of el relative to an ancestor, ignoring CSS transforms (so it can be
// re-measured on refresh while the scroll animation is mid-way).
function offsetTo(el, ancestor) {
  let x = 0
  let y = 0
  let n = el
  while (n && n !== ancestor) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent
  }
  return { x, y }
}

export default function Hero() {
  const root = useRef(null)
  const pin = useRef(null)

  useLayoutEffect(() => {
    const stage = root.current.querySelector('.stage')
    const mm = gsap.matchMedia(root.current)

    // 1. The arrival: letters rise out of their masks, the red rule draws,
    //    the tagline writes itself in, then the supporting line.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.2 })
      tl.from('.hero-glyph', { yPercent: 112, duration: 1.35, ease: 'expo.out', stagger: 0.09 })
        .from('.hero-rule', { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }, 0.55)
        .from('.hero-tm', { opacity: 0, duration: 0.6 }, 0.9)
        .from('.hero-tag-line', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.1, ease: 'power3.inOut', stagger: 0.2 }, 0.85)
        .from('.hero-foot-item', { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', stagger: 0.12 }, 1.45)
        .from('.hero-cue-in', { opacity: 0, duration: 0.8 }, 1.9)
    })

    // 2. On scroll (desktop): the logo pins, the letters separate and each
    //    one becomes the initial of a chapter.
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      stage.classList.add('is-pinned')
      const letters = gsap.utils.toArray('.hero-letter')
      const slots = gsap.utils.toArray('.ix-slot')
      const delta = (i) => {
        const a = offsetTo(letters[i], stage)
        const b = offsetTo(slots[i], stage)
        return { x: b.x - a.x, y: b.y - a.y, s: slots[i].offsetHeight / letters[i].offsetHeight }
      }
      gsap.set(letters, { transformOrigin: '0% 0%' })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=170%',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => stage.classList.toggle('is-indexed', self.progress > 0.55),
        },
      })
      tl.to(['.hero-tagwrap', '.hero-rulewrap', '.hero-tmwrap', '.hero-foot', '.hero-cue'], {
        opacity: 0, y: -40, duration: 0.3, ease: 'power1.in',
      }, 0)
      letters.forEach((l, i) => {
        tl.to(l, {
          x: () => delta(i).x,
          y: () => delta(i).y,
          scale: () => delta(i).s,
          duration: 1,
          ease: 'power3.inOut',
        }, 0.08 + i * 0.05)
      })
      tl.from('.ix-head', { opacity: 0, y: 40, duration: 0.45, ease: 'power2.out' }, 0.75)
      tl.from('.ix-word', { opacity: 0, y: 28, duration: 0.45, stagger: 0.07, ease: 'power2.out' }, 0.95)
      tl.from('.ix-text', { opacity: 0, y: 18, duration: 0.45, stagger: 0.07, ease: 'power2.out' }, 1.05)
      tl.from('.ix-rule', { scaleX: 0, duration: 0.6, stagger: 0.07, ease: 'power2.inOut' }, 0.95)
      tl.to({}, { duration: 0.35 })
      pin.current = tl.scrollTrigger

      return () => {
        pin.current = null
        stage.classList.remove('is-pinned', 'is-indexed')
      }
    })

    return () => mm.revert()
  }, [])

  // Keyboard users tabbing into the (still hidden) index jump to its finished state.
  const revealIndex = () => {
    const st = pin.current
    if (st && window.scrollY < st.end - 2) window.scrollTo(0, st.end)
  }

  return (
    <section id="top" className="hero" ref={root} aria-labelledby="hero-title">
      <div className="stage">
        <div className="lockup">
          <h1 id="hero-title" className="sr-only">GAME, {brand.long}</h1>
          <div className="hero-word" aria-hidden="true">
            {LETTERS.map((l) => (
              <span className="hero-letter glyph-box" key={l}>
                <span className="hero-glyph">{l}</span>
              </span>
            ))}
            <span className="hero-tmwrap"><span className="hero-tm">™</span></span>
          </div>
          <div className="hero-rulewrap" aria-hidden="true"><span className="hero-rule" /></div>
          <p className="hero-tagwrap" aria-hidden="true">
            <span className="hero-tag-line">Global Academy of</span>
            <span className="hero-tag-line">Management and Entrepreneurship</span>
          </p>
        </div>

        <div className="hero-foot">
          <p className="hero-lead hero-foot-item">
            We partner with universities to make next-generation professionals, and in 2027 we are opening
            twenty free certificate courses to Class XII students.
          </p>
          <div className="hero-ctas hero-foot-item">
            <MagneticLink href="#series" className="btn btn-red">Explore the free courses</MagneticLink>
            <a href="#contact" className="btn btn-line">Partner with GAME</a>
          </div>
        </div>
        <p className="hero-cue" aria-hidden="true"><span className="hero-cue-in"><span className="hero-cue-line" />Scroll to read the name</span></p>

        <div className="ix">
          <h2 className="ix-head">Four letters, and what each one promises</h2>
          <ol className="ix-cols">
            {chapters.map((c) => (
              <li className="ix-col" key={c.letter}>
                <a href={`#${c.anchor}`} className="ix-link" onFocus={revealIndex}>
                  <span className="ix-slot glyph-box" aria-hidden="true">{c.letter}</span>
                  <span className="ix-rule" aria-hidden="true" />
                  <span className="ix-word">{c.word}</span>
                  <span className="ix-text">{c.short}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
