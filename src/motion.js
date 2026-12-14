import { useEffect, useState } from 'react'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

/** True when the visitor has asked the OS to keep animation to a minimum. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches
}

/**
 * Marks the document as reveal-capable. Elements carrying `data-reveal` only
 * start hidden once this class is present, so the page still reads fine if the
 * script never runs or the visitor prefers reduced motion.
 */
export function enableReveal() {
  if (typeof document === 'undefined' || prefersReducedMotion()) return
  document.documentElement.classList.add('has-reveal')
}

/**
 * Fades every `[data-reveal]` element in as it enters the viewport. Re-runs when
 * `scanKey` changes so panels mounted later (the work tabs) are picked up too.
 */
export function useScrollReveal(scanKey) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]:not(.is-revealed)'))
    if (nodes.length === 0) return

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-revealed'))
      return
    }

    const pending = new Set(nodes)

    function reveal(node) {
      node.classList.add('is-revealed')
      pending.delete(node)
      observer.unobserve(node)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything already scrolled past counts as revealed, so opening the
          // page on a #hash or a restored scroll position never strands content
          // above the fold in its hidden state.
          if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) reveal(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))

    // The observer reports no change when an element jumps straight from below
    // the fold to above it, which is what an in-page anchor does. After a jump
    // that large, sweep whatever is still pending.
    let lastY = window.scrollY
    let frame = 0

    function sweep() {
      frame = 0
      const y = window.scrollY
      const jumped = Math.abs(y - lastY) > window.innerHeight * 0.5
      lastY = y
      if (!jumped || pending.size === 0) return
      for (const node of Array.from(pending)) {
        if (node.getBoundingClientRect().bottom <= 0) reveal(node)
      }
    }

    function schedule() {
      if (frame === 0) frame = requestAnimationFrame(sweep)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      observer.disconnect()
    }
  }, [scanKey])
}

/**
 * Publishes scroll state as CSS custom properties on `<html>`, throttled to one
 * write per frame and skipped entirely when nothing moved:
 *   --scroll-progress  0..1 through the whole document
 *   --hero-shift       parallax offset in px for the hero block
 *   --hero-fade        1..0 opacity for the hero block
 * Also toggles `.is-scrolled` once the page has left the very top.
 */
export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = prefersReducedMotion()
    let frame = 0
    let last = { progress: -1, shift: -1, fade: -1, scrolled: null }

    function write(name, value) {
      root.style.setProperty(name, String(value))
    }

    function measure() {
      frame = 0
      const y = window.scrollY
      const span = root.scrollHeight - window.innerHeight
      const progress = span > 0 ? Math.min(1, Math.max(0, y / span)) : 0
      const rounded = Number(progress.toFixed(4))
      const shift = reduced ? 0 : Math.round(Math.min(y * 0.16, 90))
      const fade = reduced ? 1 : Number(Math.max(0, 1 - y / 760).toFixed(3))
      const scrolled = y > 24

      if (rounded !== last.progress) write('--scroll-progress', rounded)
      if (shift !== last.shift) write('--hero-shift', shift)
      if (fade !== last.fade) write('--hero-fade', fade)
      if (scrolled !== last.scrolled) root.classList.toggle('is-scrolled', scrolled)
      last = { progress: rounded, shift, fade, scrolled }
    }

    function schedule() {
      if (frame === 0) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
}

/**
 * Returns the id of the section currently crossing the upper third of the
 * viewport, for highlighting the matching nav link. `ids` must be a stable
 * array reference.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (sections.length === 0) return

    const lastId = ids[ids.length - 1]
    const inBand = new Set()

    function resolve() {
      // The closing sections are short enough that they never reach the band on
      // a tall viewport, so the bottom of the page always means the last one.
      const root = document.documentElement
      const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4
      const current = atBottom ? lastId : ids.find((id) => inBand.has(id))
      if (current) setActive(current)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id)
          else inBand.delete(entry.target.id)
        }
        resolve()
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))

    let frame = 0
    function schedule() {
      if (frame === 0) {
        frame = requestAnimationFrame(() => {
          frame = 0
          resolve()
        })
      }
    }

    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      observer.disconnect()
    }
  }, [ids])

  return active
}
