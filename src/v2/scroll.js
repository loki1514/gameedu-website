// Tiny bridge so any component can scroll to a section through Lenis when it is
// running, or natively when it is not (reduced motion, before mount).
let lenis = null

export function setLenis(instance) { lenis = instance }

export function scrollToId(id, { focus = true } = {}) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) lenis.scrollTo(el, { offset: -76, duration: 1.3 })
  else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  if (focus) el.focus({ preventScroll: true })
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
}

export function onAnchorClick(e, id) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
  e.preventDefault()
  scrollToId(id)
}
