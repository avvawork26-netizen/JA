'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'

interface Faq {
  question: string
  answer: string
}

interface ServiceFaqProps {
  faqs: Faq[]
}

function FaqItem({ faq, index }: { faq: Faq; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-brand-brass/15">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
        aria-expanded={open}
      >
        <span className="font-fraunces text-lg text-brand-bone group-hover:text-brand-brass transition-colors duration-200">
          {faq.question}
        </span>
        <span className="flex-shrink-0 mt-1 text-brand-brass">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-brand-stone leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ServiceFaq({ faqs }: ServiceFaqProps) {
  return (
    <section className="section-padding bg-brand-moss/15">
      <div className="container-site max-w-3xl">
        <AnimateIn>
          <Eyebrow className="mb-6">FAQ</Eyebrow>
          <h2 className="font-fraunces text-section text-brand-bone mb-12">
            Common questions
          </h2>
        </AnimateIn>
        <div>
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
