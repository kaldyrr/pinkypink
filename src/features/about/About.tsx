import { motion } from 'framer-motion'

const steps = [
  { title: 'Design Tokens', desc: 'Цвета, радиусы, тени — единая система.' },
  { title: 'Animations', desc: 'Пружины, stagger, micro‑interactions и scroll‑reveal.' },
  { title: '3D Scene', desc: 'Параллакс, bloom, лёгкая геометрия.' },
  { title: 'Performance', desc: 'Lazy‑loading, reduce motion, mobile‑friendly.' },
]

export default function About() {
  return (
    <section id="about" className="container">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">About</h2>
      <div className="relative pl-6">
        <div className="absolute left-2 top-1 bottom-1 w-px bg-white/10" />
        <div className="space-y-6">
          {steps.map((s, i) => (
            <motion.div key={s.title} className="relative pl-6" initial={{ opacity: 0, x: -20 }} viewport={{ once: true, amount: 0.2 }} whileInView={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }}>
              <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-pink-500 shadow-[0_0_0_6px_rgba(255,79,173,0.15)]" />
              <h3 className="text-xl font-semibold">{i + 1}. {s.title}</h3>
              <p className="text-gray-300">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

