'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { ChevronDown } from 'lucide-react'

const words = ['Outdoor', 'spaces,']
const wordsItalic = ['crafted']
const wordsFinal = ['in', 'stone.']

export default function HomeHero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden noise-overlay">
      {/* Background image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg"
          alt="Corestone Outdoor Living — custom paver pool deck in Orlando, FL"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-brand-ink/60 z-[1]" />
      {/* Bottom gradient fade to page bg */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-brand-charcoal to-transparent z-[1]" />

      <div className="container-site relative z-[2] pt-24">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-brand-brass" />
          <span className="eyebrow">Orlando, Florida · Est. 2024</span>
        </motion.div>

        {/* Headline — word by word fade */}
        <h1 className="font-fraunces text-display text-brand-bone max-w-4xl leading-[1.02]">
          {['Outdoor', 'spaces,'].map((word, i) => (
            <motion.span
              key={word + i}
              className="inline-block mr-[0.22em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.em
            className="inline-block mr-[0.22em] not-italic italic text-brand-brass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          >
            crafted
          </motion.em>
          {['in', 'stone.'].map((word, i) => (
            <motion.span
              key={word + i}
              className="inline-block mr-[0.22em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subhead */}
        <motion.p
          className="mt-6 text-xl md:text-2xl text-brand-cream/75 font-light max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Custom pools, precision pavers, and professional turf for homeowners who refuse to compromise.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Button href="/gallery" size="lg">
            View Our Work
          </Button>
          <Button href="/contact" size="lg" variant="ghost">
            Request a Consultation
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="eyebrow text-brand-cream/40 text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-brand-cream/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
