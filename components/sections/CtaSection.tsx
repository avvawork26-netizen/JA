import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import AnimateIn from '@/components/ui/AnimateIn'

interface CtaSectionProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  buttonLabel?: string
  buttonHref?: string
}

export default function CtaSection({
  eyebrow = 'GET STARTED',
  title = 'Your backyard deserves better than ordinary.',
  subtitle = 'We offer free consultations for all residential projects in the greater Orlando area. Tell us about your space.',
  buttonLabel = 'Schedule Your Consultation',
  buttonHref = '/contact',
}: CtaSectionProps) {
  return (
    <section className="bg-brand-ink noise-overlay relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/20 to-transparent pointer-events-none" />
      <div className="container-site text-center relative z-10">
        <AnimateIn>
          <Eyebrow className="justify-center mb-6">{eyebrow}</Eyebrow>
          <h2 className="font-fraunces text-section text-brand-bone max-w-2xl mx-auto mb-6">
            {title}
          </h2>
          <p className="text-brand-cream/70 text-lg font-light max-w-xl mx-auto mb-10">
            {subtitle}
          </p>
          <Button href={buttonHref} size="lg">
            {buttonLabel}
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
