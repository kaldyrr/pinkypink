import { lazy, Suspense } from 'react'
import Hero from '@/features/hero/Hero'
const Showcase = lazy(() => import('@/features/showcase/Showcase'))
const Pricing = lazy(() => import('@/features/pricing/Pricing'))
const About = lazy(() => import('@/features/about/About'))
const Contact = lazy(() => import('@/features/contact/Contact'))

export default function Home() {
  return (
    <div>
      <Hero />
      <Suspense fallback={<div className="container py-12 text-gray-400">Loading…</div>}>
        <Showcase />
        <Pricing />
        <About />
        <Contact />
      </Suspense>
    </div>
  )
}

