import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/cn'

type ButtonProps = HTMLMotionProps<'button'> & {
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const styles = cn(
      'inline-flex items-center justify-center rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 select-none',
      variant === 'default' && 'bg-pink-600 text-white shadow-glow hover:bg-pink-500',
      variant === 'ghost' && 'bg-transparent text-white hover:bg-white/5',
      variant === 'outline' && 'bg-transparent border border-white/20 hover:border-white/40',
      size === 'sm' && 'h-9 px-3 text-sm',
      size === 'md' && 'h-11 px-5 text-base',
      size === 'lg' && 'h-12 px-6 text-lg',
      'relative overflow-hidden'
    )
    return (
      <motion.button
        whileTap={{ scale: 0.98 }}
        whileHover={{ boxShadow: '0 0 0 1px rgba(255,79,173,0.4), 0 12px 36px rgba(255,79,173,0.35)' }}
        className={styles}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export default Button
