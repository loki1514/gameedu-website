import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faqs } from '../../shared/content.js'
import { Question } from '../ui.jsx'

export default function Faq() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="v4-section v4-faq" aria-labelledby="faq-title">
      <div className="v4-wrap">
        <Question id="faq-title">What do parents usually ask?</Question>
        <div className="v4-acc">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`v4-acc__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <Plus size={22} aria-hidden="true" className="v4-acc__icon" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="v4-acc__panel">
                  {isOpen && (
                    <motion.p
                      {...(reduce ? {} : { initial: { opacity: 0, y: -6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } })}>
                      {f.a}
                    </motion.p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
