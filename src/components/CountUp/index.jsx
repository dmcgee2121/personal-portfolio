import { useEffect, useRef } from 'react'
import prefersReducedMotion from '../../hooks/prefersReducedMotion.js'

const DURATION = 1100

// Counts every number inside the text up from zero the first time it is seen,
// keeping the rest of the text ("+", "→") as written.
export default function CountUp({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / DURATION, 1)
        const eased = 1 - (1 - progress) ** 3
        node.textContent = text.replace(/[\d,]+/g, (match) =>
          Math.round(Number(match.replaceAll(',', '')) * eased).toLocaleString('en-US'),
        )
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      node.textContent = text
    }
  }, [text])

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span ref={ref} aria-hidden="true">{text}</span>
    </>
  )
}
