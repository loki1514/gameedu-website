import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { variants } from './shared/variants.js'
import Chooser from './shared/Chooser.jsx'

const pages = {
  v1: lazy(() => import('./v1/index.jsx')),
  v2: lazy(() => import('./v2/index.jsx')),
  v3: lazy(() => import('./v3/index.jsx')),
  v4: lazy(() => import('./v4/index.jsx')),
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Small review switcher pinned bottom-left on every variant, so the reviewer can hop between directions.
function Switcher() {
  const { pathname } = useLocation()
  if (pathname === '/') return null
  return (
    <nav aria-label="Design variants" style={sw.wrap}>
      <Link to="/" style={sw.home} title="All variants">GAME</Link>
      {variants.map((v) => (
        <NavLink key={v.id} to={`/${v.id}`} title={v.name}
          style={({ isActive }) => ({ ...sw.item, ...(isActive ? sw.active : null) })}>
          {v.id.toUpperCase()}
        </NavLink>
      ))}
    </nav>
  )
}

const sw = {
  wrap: { position: 'fixed', left: 16, bottom: 16, zIndex: 9999, display: 'flex', gap: 2, padding: 4, borderRadius: 999,
    background: 'rgba(15,33,103,.92)', backdropFilter: 'blur(8px)', boxShadow: '0 6px 24px rgba(0,0,0,.25)',
    fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '.02em' },
  home: { color: '#fff', textDecoration: 'none', padding: '6px 10px', borderRight: '1px solid rgba(255,255,255,.2)', marginRight: 2 },
  item: { color: 'rgba(255,255,255,.7)', textDecoration: 'none', padding: '6px 10px', borderRadius: 999 },
  active: { background: '#E3120B', color: '#fff' },
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0F2167' }} />}>
        <Routes>
          <Route path="/" element={<Chooser />} />
          {Object.entries(pages).map(([id, Page]) => (
            <Route key={id} path={`/${id}`} element={<Page />} />
          ))}
          <Route path="*" element={<Chooser />} />
        </Routes>
      </Suspense>
      <Switcher />
    </BrowserRouter>
  )
}
