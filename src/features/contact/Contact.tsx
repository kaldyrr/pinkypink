import { useMemo, useState } from 'react'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

const schema = z.object({
  name: z.string().min(2, 'Введите имя'),
  email: z.string().email('Некорректный email'),
  message: z.string().min(10, 'Минимум 10 символов'),
})

export default function Contact() {
  const [open, setOpen] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = { name: String(fd.get('name') || ''), email: String(fd.get('email') || ''), message: String(fd.get('message') || '') }
    const parsed = schema.safeParse(data)
    if (!parsed.success) {
      const es: Record<string, string> = {}
      parsed.error.issues.forEach((i) => { es[i.path.join('.')] = i.message })
      setErrors(es)
      return
    }
    setErrors({})
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    setOpen(true)
    e.currentTarget.reset()
  }

  const confetti = useMemo(() => Array.from({ length: 24 }).map((_, i) => ({ id: i, left: Math.random() * 100, delay: Math.random() * 300 })), [])

  return (
    <section id="contact" className="container">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact</h2>
      <form onSubmit={onSubmit} className="max-w-xl space-y-4">
        <div>
          <label htmlFor="name" className="block mb-1 text-sm text-gray-300">Имя</label>
          <input id="name" name="name" className="w-full h-11 px-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500" />
          {errors.name && <p className="text-pink-300 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block mb-1 text-sm text-gray-300">Email</label>
          <input id="email" name="email" type="email" className="w-full h-11 px-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500" />
          {errors.email && <p className="text-pink-300 text-sm mt-1">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="message" className="block mb-1 text-sm text-gray-300">Сообщение</label>
          <textarea id="message" name="message" rows={5} className="w-full px-3 py-2 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500" />
          {errors.message && <p className="text-pink-300 text-sm mt-1">{errors.message}</p>}
        </div>
        <Button disabled={loading} type="submit">{loading ? 'Отправка…' : 'Отправить'}</Button>
      </form>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader title="Спасибо!" onClose={() => setOpen(false)} />
          <div className="relative overflow-hidden">
            <p className="text-gray-200">Мы получили ваше сообщение и ответим в ближайшее время.</p>
            <div className="pointer-events-none absolute inset-0">
              {confetti.map((c) => (
                <span key={c.id} className="absolute w-1.5 h-3 rounded-sm" style={{ left: `${c.left}%`, background: 'linear-gradient(#ff4fad,#fff)', animation: `drop 900ms ${c.delay}ms ease-in forwards` }} />
              ))}
            </div>
          </div>
          <style>{`@keyframes drop { 0%{ transform: translateY(-20px) rotate(0deg); opacity:.8 } 100%{ transform: translateY(120px) rotate(200deg); opacity:0 } }`}</style>
        </DialogContent>
      </Dialog>
    </section>
  )
}

