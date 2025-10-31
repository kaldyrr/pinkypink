import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const tiers = [
  { name: 'Starter', price: '$9', features: ['Basic UI Kit', 'Email support'] },
  { name: 'Pro', price: '$29', features: ['All Starter', '3D Hero + Effects', 'Priority support'], highlight: true },
  { name: 'Enterprise', price: 'Contact', features: ['Custom animations', 'SLA', 'Dedicated engineer'] },
]

export default function Pricing() {
  return (
    <section id="pricing" className="container">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Pricing</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className={`rounded-3xl p-6 border ${t.highlight ? 'gradient-border shadow-glow' : 'border-white/10 bg-white/5'}`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold">{t.name}</h3>
              {t.highlight && (
                <motion.span
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="px-3 py-1 text-xs rounded-full bg-pink-600/30 border border-pink-500/40"
                >
                  Popular
                </motion.span>
              )}
            </div>
            <p className="text-4xl font-black mb-4">{t.price}<span className="text-base font-medium text-gray-300">/mo</span></p>
            <ul className="space-y-2 text-sm mb-6">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-pink-500" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button variant={t.highlight ? 'default' : 'outline'} className="w-full">Choose {t.name}</Button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

