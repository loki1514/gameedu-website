import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Factory, Globe, BadgeCheck, Languages, PencilRuler, Presentation, MonitorSmartphone, Briefcase, Microscope, Laptop, Plus } from 'lucide-react'
import { capabilities } from '../../shared/content.js'
import { Question } from '../ui.jsx'

const icons = [Factory, Globe, BadgeCheck, Languages, PencilRuler, Presentation, MonitorSmartphone, Briefcase, Microscope, Laptop]

// Diagram geometry (viewBox units). Nodes sit on an ellipse around the university.
const W = 900
const H = 700
const CX = W / 2
const CY = H / 2
const RX = 330
const RY = 270
const nodes = capabilities.map((c, i) => {
  const a = (-90 + i * 36) * Math.PI / 180
  return { ...c, Icon: icons[i], x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY }
})

export default function Hub() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(0)
  const [openRow, setOpenRow] = useState(0)
  const cur = nodes[sel]

  return (
    <section id="universities" className="v4-section v4-hub-section" aria-labelledby="hub-title">
      <div className="v4-wrap">
        <Question
          id="hub-title"
          intro="A partner university gets ten kinds of support from one team. Select any of them to see what it means in practice."
        >
          What does GAME do for universities?
        </Question>

        {/* Desktop: hub-and-spoke diagram */}
        <div className="v4-hub">
          <svg className="v4-hub__lines" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <ellipse className="v4-hub__orbit" cx={CX} cy={CY} rx={RX} ry={RY} />
            {nodes.map((n, i) => (
              <motion.line
                key={n.title}
                className={`v4-hub__spoke${i === sel ? ' is-on' : ''}`}
                x1={CX} y1={CY} x2={n.x} y2={n.y}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
              />
            ))}
          </svg>
          <div className="v4-hub__centre" aria-live="polite">
            <span className="v4-hub__uni">Partner university</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={sel}
                {...(reduce ? {} : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.25 } })}>
                <h3>{cur.title}</h3>
                <p>{cur.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          {nodes.map((n, i) => (
            <button
              key={n.title}
              type="button"
              className={`v4-hub__node${i === sel ? ' is-on' : ''}`}
              style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
            >
              <n.Icon size={18} strokeWidth={2.2} aria-hidden="true" />
              {n.title}
            </button>
          ))}
        </div>

        {/* Narrow screens: the same ten, as branches you can open */}
        <div className="v4-hublist">
          <p className="v4-hublist__root">Partner university</p>
          <ul>
            {nodes.map((n, i) => {
              const open = openRow === i
              return (
                <li key={n.title} className={open ? 'is-open' : ''}>
                  <button type="button" aria-expanded={open} aria-controls={`hub-row-${i}`} onClick={() => setOpenRow(open ? -1 : i)}>
                    <n.Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                    <span>{n.title}</span>
                    <Plus size={18} aria-hidden="true" className="v4-hublist__plus" />
                  </button>
                  <p id={`hub-row-${i}`} hidden={!open}>{n.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
