import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../shared/content.js'
import { useReduced } from './hooks.js'

gsap.registerPlugin(ScrollTrigger)

// A beam of light travels down the rail as you scroll; each step lights as the
// beam's head reaches it.
export default function Journey() {
  const reduce = useReduced()
  const listRef = useRef(null)
  const fillRef = useRef(null)
  const headRef = useRef(null)
  const [litState, setLit] = useState(-1)
  const litRef = useRef(-1)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    if (reduce) return
    const steps = Array.from(list.querySelectorAll('.jstep'))
    const beamEl = list.querySelector('.beam')
    const render = (p) => {
      const h = beamEl ? beamEl.offsetHeight : list.offsetHeight
      const y = p * h
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`
      if (headRef.current) headRef.current.style.transform = `translate3d(-50%, ${y}px, 0)`
      let n = -1
      steps.forEach((s, i) => { if (s.offsetTop <= y + 2) n = i })
      if (n !== litRef.current) { litRef.current = n; setLit(n) }
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: list,
        start: 'top 72%',
        end: 'bottom 55%',
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      })
    }, list)
    return () => ctx.revert()
  }, [reduce])

  const lit = reduce ? journey.length - 1 : litState

  return (
    <section id="journey" className="sec journey" aria-labelledby="v2-journey-h">
      <div className="wrap journey__grid">
        <header className="journey__head">
          <h2 id="v2-journey-h" className="h2">From Class{'\u00A0'}XII to a career</h2>
          <p className="sec__sub">How the pieces connect for one student. The free course is the first step, not the whole story.</p>
        </header>
        <div className={`journey__track ${reduce ? 'is-static' : ''}`} ref={listRef}>
          <div className="beam" aria-hidden="true">
            <span className="beam__rail" />
            <span className="beam__fill" ref={fillRef} />
            <span className="beam__head" ref={headRef} />
          </div>
          <ol className="journey__steps">
            {journey.map((j, i) => (
              <li key={j.step} className={`jstep ${i <= lit ? 'is-lit' : ''}`}>
                <span className="jstep__node" aria-hidden="true"><span>{i + 1}</span></span>
                <div className="jstep__body">
                  <h3 className="jstep__title">{j.step}</h3>
                  <p className="jstep__text">{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
