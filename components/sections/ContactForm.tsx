'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  propertyType: z.string().min(1, 'Please select a property type'),
  budgetRange: z.string().min(1, 'Please select a budget range'),
  timeline: z.string().min(1, 'Please select a timeline'),
  message: z.string().min(10, 'Please tell us a bit about your project (at least 10 characters)'),
})

type FormData = z.infer<typeof schema>

const projectTypes = [
  'Pool Decks & Custom Pool Construction',
  'Landscape',
  'Pressure Wash & Sealer',
  'Driveways',
  'Back Patios',
  'Turf & Putting Greens',
  'Pergolas',
  'Demolition',
  'Multiple / Not Sure',
]

const budgetRanges = ['Under $10k', '$10–25k', '$25–50k', '$50k+', 'Not sure']
const timelines = ['ASAP', '1–3 months', '3–6 months', 'Just exploring']

function Field({
  label,
  error,
  children,
  required,
}: {
  label: string
  error?: string
  children: React.ReactNode
  required?: boolean
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.15em] text-brand-stone mb-2">
        {label}
        {required && <span className="text-brand-brass ml-1">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}

const inputClass =
  'w-full bg-transparent border-b border-brand-cream/20 focus:border-brand-brass outline-none py-3 text-brand-bone placeholder:text-brand-stone/50 transition-colors duration-200 text-sm'

const selectClass =
  'w-full bg-brand-charcoal border-b border-brand-cream/20 focus:border-brand-brass outline-none py-3 text-brand-bone transition-colors duration-200 text-sm appearance-none cursor-pointer'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  function onSubmit(data: FormData) {
    // Stub: log to console. In production, replace with API call.
    // console.log('Contact form submission:', data)
    return new Promise<void>((resolve) => setTimeout(() => { setSubmitted(true); resolve() }, 800))
  }

  if (submitted) {
    return (
      <div className="border border-brand-brass/30 rounded-sm p-12 text-center">
        <CheckCircle2 size={40} className="text-brand-brass mx-auto mb-6" />
        <h3 className="font-fraunces text-2xl text-brand-bone mb-3">
          Message received.
        </h3>
        <p className="text-brand-stone">
          We&apos;ll be in touch within one business day to discuss your project.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <Field label="Full Name" error={errors.name?.message} required>
          <input
            {...register('name')}
            type="text"
            placeholder="Your name"
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label="Email" error={errors.email?.message} required>
          <input
            {...register('email')}
            type="email"
            placeholder="your@email.com"
            autoComplete="email"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register('phone')}
            type="tel"
            placeholder="(407) 000-0000"
            autoComplete="tel"
            className={inputClass}
          />
        </Field>
        <Field label="Project Type" error={errors.projectType?.message} required>
          <select {...register('projectType')} className={selectClass} defaultValue="">
            <option value="" disabled>Select a service</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <Field label="Property Type" error={errors.propertyType?.message} required>
          <select {...register('propertyType')} className={selectClass} defaultValue="">
            <option value="" disabled>Select</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
        </Field>
        <Field label="Estimated Budget" error={errors.budgetRange?.message} required>
          <select {...register('budgetRange')} className={selectClass} defaultValue="">
            <option value="" disabled>Select</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" error={errors.timeline?.message} required>
          <select {...register('timeline')} className={selectClass} defaultValue="">
            <option value="" disabled>Select</option>
            {timelines.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message} required>
        <textarea
          {...register('message')}
          rows={5}
          placeholder="Tell us about your project — what you have now, what you want, any specific details."
          className={`${inputClass} resize-none border border-b-brand-cream/20 border-transparent border-b border-brand-cream/20`}
        />
      </Field>

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
