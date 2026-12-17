import { animate } from 'motion/react'
import { useEffect } from 'react'

/** Slow, eased scroll for in-page links (the browser's own smooth scroll is too fast). */
const duration = (distance: number) => Math.min(1.9, 0.9 + Math.abs(distance) / 3500)
const ease = [0.65, 0, 0.35, 1] as const

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToHash(hash: string) {
  const target = hash === '#' ? null : document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return false

  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const to = Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin)
  const from = window.scrollY

  history.pushState(null, '', hash)
  // Move keyboard focus with the view, without a second jump
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })

  if (prefersReducedMotion()) {
    window.scrollTo(0, to)
    return true
  }

  const controls = animate(from, to, {
    duration: duration(to - from),
    ease,
    onUpdate: (y) => window.scrollTo(0, y),
  })
  // Let the visitor take over at any time
  const stop = () => controls.stop()
  const events = ['wheel', 'touchstart', 'keydown'] as const
  events.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }))
  controls.then(() => events.forEach((e) => window.removeEventListener(e, stop)))
  return true
}

/** Intercepts every click on a same-page `#id` link. */
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || link.getAttribute('href') === '#') return
      // Wait a frame so menus can close (and unlock body scroll) first
      if (document.getElementById(decodeURIComponent(link.hash.slice(1)))) {
        event.preventDefault()
        requestAnimationFrame(() => scrollToHash(link.hash))
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
