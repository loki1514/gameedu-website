import { motion, useReducedMotion } from 'motion/react'

// The GAME wordmark, letterforms true to the logo (Bodoni Moda 800, opsz 14).
// mode="slam": each capital drops in oversized and lands hard, then the mark shakes once.
const LETTERS = ['G', 'A', 'M', 'E']
const XS = [0, 205, 400, 640]
const DIDONE = { fontFamily: "'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif", fontWeight: 800, fontSize: 232, fontVariationSettings: "'opsz' 14" }

export default function Mark({ color = '#fff', accent = '#fff', tagline = false, slam = false, delay = 0, className, title = 'GAME, Global Academy of Management and Entrepreneurship' }) {
  const reduce = useReducedMotion()
  const play = slam && !reduce
  const land = delay + 0.12 + 0.09 * 3 + 0.16
  return (
    <motion.svg
      viewBox={tagline ? '0 0 860 330' : '0 0 860 212'}
      role="img"
      aria-label={title}
      className={className}
      initial={false}
      animate={play ? { x: [0, -9, 7, -4, 2, 0] } : undefined}
      transition={{ delay: land, duration: 0.42, ease: 'easeOut' }}
      style={{ overflow: 'visible' }}
    >
      {LETTERS.map((l, i) => (
        <motion.text
          key={l}
          x={XS[i]}
          y="196"
          fill={color}
          style={{ ...DIDONE, transformBox: 'fill-box', transformOrigin: '50% 60%' }}
          initial={play ? { opacity: 0, scale: 3.2, y: -70, rotate: i % 2 ? 9 : -9 } : false}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          transition={{
            delay: delay + 0.12 + 0.09 * i,
            type: 'spring', stiffness: 620, damping: 32, mass: 1.2,
            opacity: { delay: delay + 0.12 + 0.09 * i, duration: 0.12 },
          }}
        >{l}</motion.text>
      ))}
      <motion.text x="822" y="52" fill={color} style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 34 }}
        initial={play ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: land + 0.2, duration: 0.4 }}>™</motion.text>
      {tagline && (
        <g style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 44 }} fill={accent}>
          {['Global Academy of', 'Management and Entrepreneurship'].map((t, i) => (
            <motion.text key={t} x="430" y={270 + i * 52} textAnchor="middle"
              initial={play ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: land + 0.1 + i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{t}</motion.text>
          ))}
        </g>
      )}
    </motion.svg>
  )
}
