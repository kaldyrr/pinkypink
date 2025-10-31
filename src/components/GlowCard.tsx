import { PropsWithChildren, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

type Props = PropsWithChildren<{ className?: string; title?: string; subtitle?: string }>

export default function GlowCard({ className, title, subtitle, children }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const onMouseMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const tiltX = (py - 0.5) * -8
    const tiltY = (px - 0.5) * 8
    el.style.transform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
    el.style.setProperty('--px', `${px}`)
    el.style.setProperty('--py', `${py}`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <motion.div
      whileHover={{ boxShadow: '0 20px 60px rgba(255,79,173,.25)' }}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      ref={ref}
      className={cn('relative rounded-3xl p-6 bg-white/5 border border-white/10 overflow-hidden transition-transform will-change-transform', className)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(400px 200px at calc(var(--px) * 100%) calc(var(--py) * 100%), rgba(255,79,173,0.25), transparent 60%)',
        }}
      />
      {(title || subtitle) && (
        <div className="mb-3">
          {title && <h3 className="text-lg font-semibold">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-300">{subtitle}</p>}
        </div>
      )}
      {children}
    </motion.div>
  )
}

