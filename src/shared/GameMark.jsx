import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Vector rebuild of the GAME logo: Didone "GAME" + ™ + two-line red tagline.
// Fonts: needs 'Bodoni Moda' (loaded by shared/fonts.css). Falls back to Didot/Georgia.
// Props:
//   color        letter colour (default logo navy)
//   accent       tagline / ™ colour (default logo red)
//   tagline      show "Global Academy of..." lines
//   animate      play the intro (letters rise out of a mask, tagline types in)
//   delay        seconds before the intro starts
export default function GameMark({
  color = '#0F2167', accent = '#E3120B', tagline = true, animate = true, delay = 0,
  className, style, title = 'GAME — Global Academy of Management and Entrepreneurship',
}) {
  const clipId = `gm-clip-${useId().replace(/:/g, '')}`
  const reduce = useReducedMotion()
  const play = animate && !reduce
  const letters = ['G', 'A', 'M', 'E']
  const xs = [0, 205, 400, 640] // hand-tuned advance for the wide Didone caps
  return (
    <svg viewBox="0 0 860 340" role="img" aria-label={title} className={className} style={style}>
      <defs>
        <clipPath id={clipId}><rect x="-20" y="0" width="900" height="208" /></clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {letters.map((l, i) => (
          <motion.text
            key={l}
            x={xs[i]} y="196"
            fill={color}
            style={{ fontFamily: "'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif", fontWeight: 800, fontSize: 232, letterSpacing: 0, fontVariationSettings: "'opsz' 14" }}
            initial={play ? { y: 230 } : false}
            animate={{ y: 0 }}
            transition={{ delay: delay + 0.12 * i, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >{l}</motion.text>
        ))}
      </g>
      <motion.text x="822" y="52" fill={color}
        style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 34 }}
        initial={play ? { opacity: 0 } : false} animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 0.6 }}>™</motion.text>
      {tagline && (
        <g style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 44 }} fill={accent}>
          <motion.text x="430" y="270" textAnchor="middle"
            initial={play ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            Global Academy of
          </motion.text>
          <motion.text x="430" y="322" textAnchor="middle"
            initial={play ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            Management and Entrepreneurship
          </motion.text>
        </g>
      )}
    </svg>
  )
}
