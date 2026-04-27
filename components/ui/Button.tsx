'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ButtonProps {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  children: React.ReactNode
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className,
  children,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center uppercase tracking-[0.15em] text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal disabled:opacity-50 disabled:pointer-events-none'

  const sizes = {
    sm: 'px-5 py-2.5',
    md: 'px-7 py-3.5',
    lg: 'px-10 py-4',
  }

  const variants = {
    primary:
      'bg-brand-brass text-brand-ink hover:bg-brand-brassDeep rounded-sm',
    ghost:
      'border border-brand-brass text-brand-bone hover:bg-brand-brass/10 rounded-sm',
  }

  const classes = cn(base, sizes[size], variants[variant], className)

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
