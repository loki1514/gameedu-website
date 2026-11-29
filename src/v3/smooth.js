import { createContext, useContext } from 'react'

// Shared scroll helpers: go(id) scrolls to a section (Lenis when on, native otherwise).
export const SmoothCtx = createContext({ go: () => {}, lock: () => {}, unlock: () => {} })
export const useSmooth = () => useContext(SmoothCtx)

// Anchor props for in-page links: real href (works without JS), smooth scroll with it.
export function anchor(go, id, after) {
  return {
    href: `#${id}`,
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      after?.()
      go(id)
    },
  }
}
