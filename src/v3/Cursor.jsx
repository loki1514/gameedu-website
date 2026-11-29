import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

// Desktop-only cursor dot. It trails the pointer and swells over anything clickable.
export default function Cursor() {
  const reduce = useReducedMotion()
  const [fine] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches)
  const on = fine && !reduce
  const [big, setBig] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })

  useEffect(() => {
    if (!on) return
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      setBig(!!e.target.closest?.('a, button, input, select, textarea, label'))
    }
    const leave = () => { x.set(-100); y.set(-100) }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [on, x, y])

  if (!on) return null
  return (
    <motion.div className="cursor" aria-hidden="true" style={{ x: sx, y: sy }}>
      <motion.span animate={{ scale: big ? 2.4 : 1, opacity: big ? 0.55 : 1 }} transition={{ type: 'spring', stiffness: 400, damping: 28 }} />
    </motion.div>
  )
}
