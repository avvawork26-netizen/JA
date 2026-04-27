'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Eyebrow from '@/components/ui/Eyebrow'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  imageSrc?: string
  imageAlt?: string
  height?: 'sm' | 'md' | 'lg' | 'full'
  children?: React.ReactNode
}

const heights = {
  sm: 'h-[30vh] min-h-[240px]',
  md: 'h-[50vh] min-h-[360px]',
  lg: 'h-[60vh] min-h-[420px]',
  full: 'h-screen',
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  height = 'md',
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative flex items-end overflow-hidden bg-brand-ink noise-overlay',
        heights[height]
      )}
    >
      {imageSrc && (
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt ?? ''}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-brand-ink/65 z-[1]" />

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-brand-charcoal to-transparent z-[1]" />

      <div className="container-site relative z-[2] pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <h1 className="font-fraunces text-section text-brand-bone max-w-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-xl text-brand-cream/70 font-inter font-light max-w-2xl">
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  )
}
