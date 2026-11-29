import { Fragment, useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function useMedia(query, initial = false) {
  const [match, setMatch] = useState(() =>
    typeof window === 'undefined' ? initial : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

const ease = [0.16, 1, 0.3, 1]

// Masked word-by-word reveal for big headings. Screen readers get the plain text.
export function Reveal({ as = 'h2', text, className = '', id }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      id={id}
      className={`rv ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ show: { transition: { staggerChildren: 0.045 } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="rv-m">
              <motion.span
                className="rv-w"
                variants={{ hidden: { y: '108%' }, show: { y: '0%', transition: { duration: 1, ease } } }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}

// Primary call to action that leans toward the pointer (fine pointers only).
export function MagneticLink({ children, className = '', strength = 0.32, as = 'a', ...rest }) {
  const Comp = as === 'button' ? motion.button : motion.a
  const reduce = useReducedMotion()
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const active = fine && !reduce
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 })
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 })
  const ix = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })
  const iy = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })

  const move = (e) => {
    if (!active) return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    mx.set(dx * strength)
    my.set(dy * strength)
    ix.set(dx * strength * 0.35)
    iy.set(dy * strength * 0.35)
  }
  const leave = () => {
    mx.set(0); my.set(0); ix.set(0); iy.set(0)
  }
  return (
    <Comp
      className={`magnetic ${className}`}
      style={active ? { x, y } : undefined}
      onPointerMove={move}
      onPointerLeave={leave}
      {...rest}
    >
      <motion.span className="magnetic-in" style={active ? { x: ix, y: iy } : undefined}>
        {children}
      </motion.span>
    </Comp>
  )
}
