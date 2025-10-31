import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = 'px-3 py-2 rounded-2xl hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-pink-500'
  return (
    <nav className={cn('sticky top-0 z-40 transition-all', scrolled ? 'glass' : 'bg-transparent')}
      aria-label="Primary">
      <div className="container flex items-center justify-between h-14 md:h-16">
        <a href="#hero" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded-2xl">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-pink-600 to-pink-400 shadow-glow" />
          <span className="font-semibold">Ultra Pink</span>
        </a>
        <div className="hidden md:flex items-center gap-2 text-sm">
          <a className={cn(link, 'underline decoration-pink-500/0 hover:decoration-pink-500/70 underline-offset-8')} href="#showcase">Showcase</a>
          <a className={link} href="#pricing">Pricing</a>
          <a className={link} href="#about">About</a>
          <a className={link} href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}
