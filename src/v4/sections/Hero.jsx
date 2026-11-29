import { motion, useReducedMotion } from 'motion/react'
import GameMark from '../../shared/GameMark.jsx'

const ease = [0.16, 1, 0.3, 1]

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay) => (reduce
    ? {}
    : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.9, ease } })

  return (
    <section id="top" className="v4-hero" aria-labelledby="v4-hero-title">
      <div className="v4-wrap v4-hero__inner">
        <GameMark className="v4-hero__mark" delay={0.15} />
        <motion.h1 id="v4-hero-title" className="v4-hero__title" {...rise(1.25)}>
          GAME works with universities to turn students into professionals that industry wants to hire.
        </motion.h1>
        <motion.p className="v4-hero__sub" {...rise(1.4)}>
          For Class XII students it starts with something simple: a free four-hour course built on a subject you already study for your boards.
        </motion.p>
        <motion.div className="v4-hero__ctas" {...rise(1.55)}>
          <a className="v4-btn v4-btn--sun" href="#courses">Find my free course</a>
          <a className="v4-btn v4-btn--line" href="#universities">I represent a university</a>
        </motion.div>
      </div>
      <motion.div className="v4-hero__start" {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1.9, duration: 0.8 } })}>
        <span className="v4-hero__hint">Scroll, and follow the line</span>
        <span className="v4-start" data-way />
      </motion.div>
    </section>
  )
}
