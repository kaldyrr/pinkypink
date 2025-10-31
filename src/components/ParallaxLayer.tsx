import { PropsWithChildren, useEffect, useRef, useState } from 'react'

export default function ParallaxLayer({ strength = 10, children }: PropsWithChildren<{ strength?: number }>) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = useState(true)
  useEffect(() => {
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!pointerFine || reduced) {
      setEnabled(false)
      return
    }
    const el = ref.current
    if (!el) return
    let targetX = 0, targetY = 0
    let ticking = false
    const onMove = (e: MouseEvent) => {
      const { innerWidth: w, innerHeight: h } = window
      targetX = (e.clientX / w - 0.5) * strength
      targetY = (e.clientY / h - 0.5) * strength
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
          ticking = false
        })
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove as any)
  }, [strength])
  return <div ref={ref} className={enabled ? 'will-change-transform' : ''}>{children}</div>
}
