import { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export default function Section({ id, className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section id={id} className={cn('py-20 md:py-28', className)} {...props} />
}

