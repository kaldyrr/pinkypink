import { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export default function Section({ id, className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section id={id} className={cn('py-16 md:py-24', className)} {...props} />
}
