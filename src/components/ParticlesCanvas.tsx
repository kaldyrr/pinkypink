import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number }

export default function ParticlesCanvas({ count = 24, active = true }: { count?: number; active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const particles = useRef<Particle[]>([])

  useEffect(() => {
    const c = canvasRef.current!
    const ctx = c.getContext('2d')!
    let raf = 0
    let lastTime = 0
    const targetFPS = 45
    const resize = () => {
      c.width = window.innerWidth
      c.height = Math.max(500, window.innerHeight * 0.6)
    }
    resize()
    window.addEventListener('resize', resize)
    const init = () => {
      particles.current = Array.from({ length: count }, () => ({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * Math.PI * 2,
      }))
    }
    init()
    const loop = (time: number) => {
      if (time - lastTime > 1000 / targetFPS) {
        lastTime = time
        if (active) {
          ctx.clearRect(0, 0, c.width, c.height)
          for (const p of particles.current) {
            p.x += p.vx
            p.y += p.vy
            p.a += 0.01
            if (p.x < 0 || p.x > c.width) p.vx *= -1
            if (p.y < 0 || p.y > c.height) p.vy *= -1
            const glow = 0.6 + 0.4 * Math.sin(p.a)
            ctx.beginPath()
            ctx.fillStyle = `rgba(255,79,173,${0.5 * glow})`
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else {
        lastTime = 0
        raf = requestAnimationFrame(loop)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [count])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden />
}
