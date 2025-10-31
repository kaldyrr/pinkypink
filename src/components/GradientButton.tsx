import { useEffect, useRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { Button } from './ui/button'

type Props = HTMLMotionProps<'button'> & { label: string; size?: 'sm' | 'md' | 'lg'; variant?: 'default' | 'ghost' | 'outline' }

export default function GradientButton({ label, onClick, size = 'md', variant = 'default', ...rest }: Props) {
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const sparkRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = btnRef.current
    if (!el) return
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!pointerFine || reduced) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      const mx = (x / rect.width - 0.5) * 10
      const my = (y / rect.height - 0.5) * -10
      el.animate({ transform: `translate3d(${mx}px, ${my}px, 0)` }, { duration: 160, fill: 'forwards' })
    }
    el.addEventListener('mousemove', onMove, { passive: true })
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    const burst = sparkRef.current
    if (burst) {
      burst.animate(
        [
          { opacity: 0.6, transform: 'scale(0.8)' },
          { opacity: 0, transform: 'scale(1.8)' }
        ],
        { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' }
      )
    }
    onClick?.(e)
  }

  return (
    <motion.div className="relative inline-block">
      <Button
        ref={btnRef}
        onClick={handleClick}
        className="relative overflow-hidden gradient-border bg-gradient-to-tr from-pink-600 via-pink-500 to-fuchsia-500 text-white"
        size={size}
        variant={variant}
        {...rest}
      >
        <span className="relative z-10">{label}</span>
        <span
          ref={sparkRef}
          className="pointer-events-none absolute -inset-8 rounded-[40px]"
          style={{
            background:
              'radial-gradient(120px 120px at var(--x) var(--y), rgba(255,79,173,.25), rgba(255,79,173,0) 40%)',
          }}
        />
      </Button>
    </motion.div>
  )
}
