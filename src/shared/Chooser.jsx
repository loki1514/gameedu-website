import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import GameMark from './GameMark.jsx'
import { variants } from './variants.js'
import './fonts.css'

// Review index: the first page the founder sees. Lists the four directions.
export default function Chooser() {
  return (
    <main style={s.page}>
      <header style={s.head}>
        <div style={s.markWrap}><GameMark color="#FFFFFF" accent="#FF5A52" /></div>
        <motion.p style={s.lede} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}>
          Four directions for gameedu.in. Same content, same logo, four different personalities.
          Open each one, scroll all the way down, and pick the one that feels most like GAME.
        </motion.p>
      </header>
      <ol style={s.grid}>
        {variants.map((v, i) => (
          <motion.li key={v.id} style={{ listStyle: 'none' }}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <Link to={`/${v.id}`} style={s.card} className="chooser-card">
              <div style={s.row}>
                <span style={s.num}>{i + 1}</span>
                <span style={s.sw}>{v.swatch.map((c) => <i key={c} style={{ ...s.dot, background: c }} />)}</span>
              </div>
              <h2 style={s.name}>{v.name}</h2>
              <p style={s.mood}>{v.mood}</p>
              <p style={s.text}>{v.text}</p>
              <span style={s.open}>Open {v.name}</span>
            </Link>
          </motion.li>
        ))}
      </ol>
      <style>{`
        .chooser-card { transition: transform .5s cubic-bezier(.16,1,.3,1), background .3s, border-color .3s; }
        .chooser-card:hover { transform: translateY(-6px); background: rgba(255,255,255,.07); border-color: rgba(255,255,255,.35); }
        .chooser-card:focus-visible { outline: 2px solid #FF5A52; outline-offset: 4px; }
      `}</style>
    </main>
  )
}

const s = {
  page: { minHeight: '100vh', background: 'radial-gradient(120% 80% at 50% 0%, #1B2F86 0%, #0F2167 45%, #08133F 100%)', color: '#fff',
    fontFamily: "'Inter Tight', system-ui, sans-serif", padding: 'clamp(32px, 6vw, 80px) clamp(16px, 5vw, 64px) 96px' },
  head: { maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 32, justifyItems: 'center', textAlign: 'center' },
  markWrap: { width: 'min(560px, 90vw)' },
  lede: { maxWidth: 560, fontSize: 18, lineHeight: 1.55, color: 'rgba(255,255,255,.78)', margin: 0 },
  grid: { maxWidth: 1200, margin: '64px auto 0', padding: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' },
  card: { display: 'flex', flexDirection: 'column', gap: 10, height: '100%', padding: 28, borderRadius: 20, textDecoration: 'none', color: '#fff',
    border: '1px solid rgba(255,255,255,.14)', background: 'rgba(255,255,255,.03)' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  num: { fontFamily: "'Bodoni Moda', Didot, serif", fontSize: 28, fontWeight: 700, opacity: .5 },
  sw: { display: 'flex', gap: 4 },
  dot: { width: 14, height: 14, borderRadius: 99, border: '1px solid rgba(255,255,255,.3)', display: 'block' },
  name: { fontFamily: "'Bodoni Moda', Didot, serif", fontSize: 40, fontWeight: 700, margin: '24px 0 0' },
  mood: { margin: 0, color: '#FF8A84', fontWeight: 600 },
  text: { margin: 0, color: 'rgba(255,255,255,.72)', lineHeight: 1.55, flex: 1 },
  open: { marginTop: 12, fontWeight: 600, borderTop: '1px solid rgba(255,255,255,.15)', paddingTop: 14 },
}
