import { motion } from 'framer-motion'

type Props = { text: string; className?: string }

export default function GlitchTitle({ text, className }: Props) {
  const letters = Array.from(text)
  return (
    <h1 className={`glitch neon ${className ?? ''}`} data-text={text} aria-label={text}>
      <span className="sr-only">{text}</span>
      <motion.span
        initial="hidden"
        animate="show"
        className="inline-block leading-[1.1]"
      >
        {letters.map((ch, i) => (
          <motion.span
            aria-hidden
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 10, rotateZ: 0 }}
            animate={{ opacity: 1, y: 0, rotateZ: [0, i % 3 === 0 ? -1.2 : 1.2, 0] }}
            transition={{ delay: i * 0.035, type: 'spring', stiffness: 300, damping: 20 }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        ))}
      </motion.span>
    </h1>
  )
}

