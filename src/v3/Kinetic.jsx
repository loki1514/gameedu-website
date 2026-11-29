import { Fragment } from 'react'
import { motion } from 'motion/react'

// Splits a line into words (kept unbroken) and characters that rise out of a mask.
// Parent controls timing with variants: "hidden" -> "show" -> "exit".
const charV = {
  hidden: { y: '112%', rotate: 10 },
  show: ({ i, base, step }) => ({ y: '0%', rotate: 0, transition: { delay: base + i * step, duration: 0.75, ease: [0.2, 0.9, 0.1, 1] } }),
  exit: ({ i }) => ({ y: '-112%', rotate: -6, transition: { delay: i * 0.011, duration: 0.42, ease: [0.7, 0, 0.84, 0] } }),
}

export function KineticLine({ text, base = 0, step = 0.022, className, as = 'span', ...rest }) {
  const Tag = motion[as]
  let n = 0
  const words = text.split(' ')
  return (
    <Tag className={className} initial="hidden" animate="show" exit="exit" {...rest}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="k-word">
            {Array.from(w).map((c, ci) => (
              <motion.span className="k-char" key={ci} custom={{ i: n++, base, step }} variants={charV}>{c}</motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
