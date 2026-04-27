import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: React.ReactNode
  className?: string
  withLine?: boolean
}

export default function Eyebrow({ children, className, withLine = true }: EyebrowProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {withLine && <div className="h-px w-12 bg-brand-brass flex-shrink-0" />}
      <span className="eyebrow">{children}</span>
    </div>
  )
}
