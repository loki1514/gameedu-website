import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../shared/content.js'

gsap.registerPlugin(ScrollTrigger)

// Horizontal pinned scroll on wide screens with motion allowed; a plain vertical
// stack everywhere else. The track brightens from navy to electric blue as you go.
export default function Journey() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          pin: true,
          start: 'top top',
          end: () => `+=${dist()}`,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      gsap.fromTo(barRef.current, { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: pinRef.current, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true },
      })
      rootRef.current.querySelectorAll('.jr-word').forEach((el) => {
        gsap.fromTo(el, { xPercent: 35 }, {
          xPercent: 0, ease: 'none',
          scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 100%', end: 'left 45%', scrub: true },
        })
      })
      rootRef.current.querySelectorAll('.jr-num').forEach((el) => {
        gsap.fromTo(el, { xPercent: -40 }, {
          xPercent: 20, ease: 'none',
          scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 100%', end: 'right 0%', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="journey" className="jr" ref={rootRef} aria-labelledby="v3-jr-h" tabIndex={-1}>
      <div className="jr-pin" ref={pinRef}>
        <div className="jr-track" ref={trackRef}>
          <div className="jr-panel jr-intro">
            <h2 id="v3-jr-h" className="disp">From Class XII to a career.</h2>
            <p>Five steps. The first one is free, takes four hours, and starts with a subject you already study.</p>
          </div>
          <ol className="jr-list">
            {journey.map((j, i) => (
              <li key={j.step} className={`jr-panel jr-step jr-s${i + 1}`}>
                <span className="jr-num disp" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="jr-word disp">{j.step}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="jr-progress" aria-hidden="true"><div className="jr-bar" ref={barRef} /></div>
      </div>
    </section>
  )
}
