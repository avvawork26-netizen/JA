import { cn } from '@/lib/utils'

interface ImagePlaceholderProps {
  label: string
  className?: string
  aspectRatio?: string
}

export default function ImagePlaceholder({
  label,
  className,
  aspectRatio,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'bg-brand-moss border border-brand-brass/20 flex items-center justify-center rounded-sm',
        aspectRatio,
        className
      )}
      aria-label={label}
      role="img"
    >
      <p className="text-brand-cream/40 text-sm text-center px-4 font-inter italic">
        {label}
      </p>
    </div>
  )
}
