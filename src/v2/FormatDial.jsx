import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award } from 'lucide-react'
import { series } from '../shared/content.js'
import { useReduced } from './hooks.js'

gsap.registerPlugin(ScrollTrigger)

const R = 150
const C = 2 * Math.PI * R
const GAP = 6
const MASTER_LEN = C * 0.75 - GAP
const PRACT_LEN = C * 0.25 - GAP
// Scroll progress budget: 3 hours of master class, 1 hour of practical, then the seal.
const P_MASTER = 0.58
const P_PRACT = 0.8

const ticks = [0, 1, 2, 3].map((h) => {
  const a = (h / 4) * Math.PI * 2 - Math.PI / 2
  return { h, x: 200 + Math.cos(a) * 186, y: 200 + Math.sin(a) * 186, x1: 200 + Math.cos(a) * 136, y1: 200 + Math.sin(a) * 136, x2: 200 + Math.cos(a) * 164, y2: 200 + Math.sin(a) * 164 }
})
const sealDots = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2
  return { x: 200 + Math.cos(a) * 112, y: 200 + Math.sin(a) * 112 }
})

export default function FormatDial() {
  const reduce = useReduced()
  const trackRef = useRef(null)
  const masterRef = useRef(null)
  const masterGlowRef = useRef(null)
  const practRef = useRef(null)
  const practGlowRef = useRef(null)
  const numRef = useRef(null)
  const [stage, setStage] = useState(0) // 0 master, 1 practical, 2 certificate
  const stageRef = useRef(-1)

  useEffect(() => {
    const render = (p) => {
      const m = Math.min(1, p / P_MASTER)
      const pr = Math.min(1, Math.max(0, (p - P_MASTER) / (P_PRACT - P_MASTER)))
      const mOff = MASTER_LEN * (1 - m)
      const pOff = PRACT_LEN * (1 - pr)
      masterRef.current?.setAttribute('stroke-dashoffset', mOff)
      masterGlowRef.current?.setAttribute('stroke-dashoffset', mOff)
      practRef.current?.setAttribute('stroke-dashoffset', pOff)
      practGlowRef.current?.setAttribute('stroke-dashoffset', pOff)
      const hours = Math.min(4, Math.floor(m * 3 + pr * 1 + 1e-6))
      if (numRef.current && numRef.current.textContent !== String(hours)) numRef.current.textContent = String(hours)
      const s = p >= P_PRACT + 0.04 ? 2 : p > P_MASTER ? 1 : 0
      if (s !== stageRef.current) { stageRef.current = s; setStage(s) }
    }
    if (reduce) { render(1); return }
    render(0)
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      })
    }, trackRef)
    return () => ctx.revert()
  }, [reduce])

  const { blocks } = series.format
  const caption = ['Master class', 'Practical workshop', 'Certificate'][stage]

  return (
    <div ref={trackRef} className={`dial-track ${reduce ? 'is-static' : ''}`}>
      <div className="dial-stage wrap">
        <div className="dial-copy">
          <h3 className="h2 dial-copy__h">Four hours, one certificate</h3>
          <p className="sec__sub">Every course is a single {series.format.totalHours}-hour session. Scroll to fill the clock.</p>
          <ol className="dial-steps">
            {blocks.map((b, i) => (
              <li key={b.label} className={`dstep ${i === stage ? 'is-on' : ''} ${i < stage ? 'is-done' : ''}`}
                aria-current={i === stage ? 'step' : undefined}>
                <span className="dstep__hrs">{b.hours ? `${b.hours}h` : <Award size={18} strokeWidth={1.6} aria-hidden="true" />}</span>
                <div>
                  <h4 className="dstep__label">{b.label}</h4>
                  <p className="dstep__text">{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={`dial stage-${stage}`} role="img"
          aria-label="Clock of a four-hour course: three hours of master class, one hour of practical workshop, then the certificate.">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <linearGradient id="v2-dial-m" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3D6BFF" />
                <stop offset="1" stopColor="#A9C3FF" />
              </linearGradient>
              <linearGradient id="v2-dial-p" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#6FE0FF" />
                <stop offset="1" stopColor="#E7F6FF" />
              </linearGradient>
              <radialGradient id="v2-dial-core" cx="0.5" cy="0.4" r="0.6">
                <stop offset="0" stopColor="#1A2C7A" />
                <stop offset="1" stopColor="#081036" />
              </radialGradient>
              <radialGradient id="v2-dial-ember" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0.55" stopColor="#E3120B" stopOpacity="0.5" />
                <stop offset="1" stopColor="#E3120B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle className="dial__ember" cx="200" cy="200" r="150" fill="url(#v2-dial-ember)" />
            <circle cx="200" cy="200" r={R} fill="none" stroke="rgba(190,210,255,.10)" strokeWidth="16" />
            {ticks.map((t) => (
              <g key={t.h}>
                <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="rgba(207,224,255,.35)" strokeWidth="1.5" />
                <text x={t.x} y={t.y} className="dial__tick" textAnchor="middle" dominantBaseline="middle">{t.h === 0 ? '0 / 4h' : `${t.h}h`}</text>
              </g>
            ))}
            <g transform="rotate(-90 200 200)">
              <circle ref={masterGlowRef} cx="200" cy="200" r={R} fill="none" stroke="#3D6BFF" strokeOpacity=".28" strokeWidth="30"
                strokeLinecap="round" strokeDasharray={`${MASTER_LEN} ${C}`} strokeDashoffset={MASTER_LEN} transform={`rotate(${(GAP / 2 / C) * 360} 200 200)`} />
              <circle ref={masterRef} cx="200" cy="200" r={R} fill="none" stroke="url(#v2-dial-m)" strokeWidth="14"
                strokeLinecap="round" strokeDasharray={`${MASTER_LEN} ${C}`} strokeDashoffset={MASTER_LEN} transform={`rotate(${(GAP / 2 / C) * 360} 200 200)`} />
              <circle ref={practGlowRef} cx="200" cy="200" r={R} fill="none" stroke="#6FE0FF" strokeOpacity=".25" strokeWidth="30"
                strokeLinecap="round" strokeDasharray={`${PRACT_LEN} ${C}`} strokeDashoffset={PRACT_LEN} transform={`rotate(${270 + (GAP / 2 / C) * 360} 200 200)`} />
              <circle ref={practRef} cx="200" cy="200" r={R} fill="none" stroke="url(#v2-dial-p)" strokeWidth="14"
                strokeLinecap="round" strokeDasharray={`${PRACT_LEN} ${C}`} strokeDashoffset={PRACT_LEN} transform={`rotate(${270 + (GAP / 2 / C) * 360} 200 200)`} />
            </g>
            <circle cx="200" cy="200" r="100" fill="url(#v2-dial-core)" stroke="rgba(207,224,255,.16)" />
            <g className="dial__seal">
              {sealDots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2.4" />)}
            </g>
          </svg>
          <div className="dial__centre">
            <div className="dial__face dial__face--hours">
              <span className="dial__num"><span ref={numRef}>0</span><small>h</small></span>
              <span className="dial__cap">{caption}</span>
            </div>
            <div className="dial__face dial__face--seal">
              <Award className="dial__award" size={44} strokeWidth={1.3} aria-hidden="true" />
              <span className="dial__cap">Certificate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
