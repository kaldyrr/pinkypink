import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import GlitchTitle from '@/components/GlitchTitle'
import GradientButton from '@/components/GradientButton'
import ParticlesCanvas from '@/components/ParticlesCanvas'
import ParallaxLayer from '@/components/ParallaxLayer'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'

const HeroCanvas = lazy(() => import('./HeroCanvas'))

export default function Hero() {
  const [enable3D, setEnable3D] = useState(true)
  const [quality, setQuality] = useState<'high' | 'low'>(() => {
    const mem = (navigator as any).deviceMemory as number | undefined
    const coarse = window.matchMedia('(pointer: coarse)').matches
    return coarse || (mem && mem <= 4) ? 'low' : 'high'
  })
  const canvasHolderRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(canvasHolderRef, { margin: '200px 0px 200px 0px', amount: 0.2 })
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const webgl = (() => {
      try {
        const c = document.createElement('canvas')
        return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))
      } catch {
        return false
      }
    })()
    setEnable3D(webgl && !reduced.matches)
    const onResize = () => {
      const mem = (navigator as any).deviceMemory as number | undefined
      const coarse = window.matchMedia('(pointer: coarse)').matches
      setQuality(coarse || (mem && mem <= 4) ? 'low' : 'high')
      setEnable3D(webgl && !reduced.matches)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-[80vh] md:min-h-[88vh] overflow-hidden">
      <div className="absolute inset-0 bg-pink-fog" />
      <div className="container relative z-10 pt-20 md:pt-24">
        <ParallaxLayer strength={8}>
          <GlitchTitle text="ULTRA PINK VISUAL" className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight" />
        </ParallaxLayer>
        <p className="mt-4 md:mt-6 max-w-2xl text-gray-300">
          Современная эстетика, глянец и плавные анимации. 3D‑сцена, параллакс, микровзаимодействия, hover‑tilt и сияющие интерфейсы.
        </p>
        <div className="mt-6 md:mt-8 flex items-center gap-3 md:gap-4">
          <GradientButton className="h-10 px-4 text-sm sm:h-11 sm:px-5 sm:text-base" label="Get Started" aria-label="Get started" />
          <GradientButton className="h-10 px-4 text-sm sm:h-11 sm:px-5 sm:text-base" label="Live Demo" aria-label="Live demo" />
        </div>
      </div>

      <div ref={canvasHolderRef} className="absolute inset-0 -z-0">
        {inView && enable3D ? (
          <Suspense fallback={null}>
            <HeroCanvas quality={quality} onQuality={setQuality} />
          </Suspense>
        ) : inView ? (
          <ParticlesCanvas count={window.matchMedia('(max-width: 768px)').matches ? 16 : ((navigator as any).deviceMemory && (navigator as any).deviceMemory <= 4 ? 20 : 28)} />
        ) : null}
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-gray-900" />
    </section>
  )
}
