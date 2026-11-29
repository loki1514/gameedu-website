import { useEffect, useId, useState } from 'react'

// The GAME mark drawn as light: each Bodoni Moda letter traces its outline as a
// luminous stroke, then fills, then the ™ and the red tagline arrive.
// Metrics match the shared GameMark rebuild so the letterforms stay true to the logo.
const LETTERS = ['G', 'A', 'M', 'E']
const XS = [0, 205, 400, 640]
const BODONI = "'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif"

export default function LuminousMark({ className, tagline = true, play = true, title = 'GAME, Global Academy of Management and Entrepreneurship' }) {
  const id = useId().replace(/:/g, '')
  const [go, setGo] = useState(false)

  useEffect(() => {
    if (!play) return
    let done = false
    const fire = () => { if (!done) { done = true; setGo(true) } }
    // Draw only once the real Bodoni outlines are available, never the fallback serif.
    const fonts = document.fonts
    if (fonts && fonts.load) {
      fonts.load("800 232px 'Bodoni Moda'").then(fire, fire)
    } else fire()
    const t = setTimeout(fire, 2500)
    return () => clearTimeout(t)
  }, [play])

  const letterStyle = { fontFamily: BODONI, fontWeight: 800, fontSize: 232, fontVariationSettings: "'opsz' 14" }

  return (
    <svg viewBox="-10 -10 880 345" role="img" aria-label={title}
      className={`lmark ${go ? 'is-go' : ''} ${play ? '' : 'is-static'} ${className || ''}`}>
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#E4ECFF" />
          <stop offset="1" stopColor="#9DB8FF" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <g className="lmark__glow" filter={`url(#glow-${id})`} aria-hidden="true">
        {LETTERS.map((l, i) => (
          <text key={l} x={XS[i]} y="196" fill="#6F95FF" style={letterStyle}>{l}</text>
        ))}
      </g>

      <g aria-hidden="true">
        {LETTERS.map((l, i) => (
          <text key={l} x={XS[i]} y="196" className="lmark__letter"
            style={{ ...letterStyle, '--i': i }}
            fill={`url(#fill-${id})`} stroke="#CFE0FF" strokeWidth="2.2">{l}</text>
        ))}
        <text x="822" y="52" className="lmark__tm" fill="#E4ECFF"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 34 }}>™</text>
      </g>

      {tagline && (
        <g className="lmark__tag" aria-hidden="true"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 44, paintOrder: 'stroke' }} fill="#FF4A3F"
          stroke="#060B26" strokeOpacity=".45" strokeWidth="6" strokeLinejoin="round">
          <text x="430" y="270" textAnchor="middle" className="lmark__tag1">Global Academy of</text>
          <text x="430" y="322" textAnchor="middle" className="lmark__tag2">Management and Entrepreneurship</text>
        </g>
      )}
    </svg>
  )
}
