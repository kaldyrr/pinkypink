import { ReactNode, useEffect } from 'react'
import Lenis from 'lenis'

type Props = { children: ReactNode; reduceMotion?: boolean }

export function ThemeProvider({ children, reduceMotion }: Props) {
  useEffect(() => {
    const mem = (navigator as any).deviceMemory as number | undefined
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    const enableSmooth = !reduceMotion && pointerFine && (!mem || mem > 4)
    if (!enableSmooth) return
    // Smooth scroll with Lenis (skip on low-memory or reduced-motion)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })
    let raf = 0
    const onRaf = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(onRaf)
    }
    raf = requestAnimationFrame(onRaf)
    return () => {
      cancelAnimationFrame(raf)
      ;(lenis as any)?.destroy?.()
    }
  }, [reduceMotion])

  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return <>{children}</>
}
