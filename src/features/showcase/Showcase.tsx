import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '@/lib/animations'
import GlowCard from '@/components/GlowCard'

const items = Array.from({ length: 6 }).map((_, i) => ({
  title: `Feature ${i + 1}`,
  subtitle: 'Hover‑tilt, pink glow, micro‑particles',
}))

export default function Showcase() {
  return (
    <section id="showcase" className="container">
      <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-8">Showcase</motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div key={i} variants={fadeUp}>
              <GlowCard title={it.title} subtitle={it.subtitle} className="group min-h-[180px]">
                <div className="h-24 rounded-2xl bg-gradient-to-br from-pink-600/30 to-white/5 border border-white/10" />
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

