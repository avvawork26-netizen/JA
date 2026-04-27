import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'

const steps = [
  {
    num: '01',
    title: 'Consultation',
    description:
      'We visit your property, listen to your vision, and assess the site. No pressure, no pre-packaged proposals.',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'We develop a custom design and material plan specific to your space, your architecture, and your budget.',
  },
  {
    num: '03',
    title: 'Build',
    description:
      'Our in-house crew handles every phase — from demolition and base preparation to final installation and sealing.',
  },
  {
    num: '04',
    title: 'Reveal',
    description:
      'A final walkthrough with Gabriel. We don\'t consider a project complete until you\'re completely satisfied.',
  },
]

export default function ProcessSection() {
  return (
    <section className="section-padding bg-brand-ink noise-overlay relative">
      <div className="container-site">
        <AnimateIn>
          <Eyebrow className="mb-6">Our Process</Eyebrow>
          <h2 className="font-fraunces text-section text-brand-bone max-w-2xl mb-20">
            How We Work
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {steps.map((step, i) => (
            <AnimateIn
              key={step.num}
              delay={i * 0.1}
              className="relative lg:border-l border-brand-brass/15 first:border-0 pl-8 first:pl-0 lg:pl-10 lg:first:pl-0 pb-12 lg:pb-0"
            >
              {/* Numeral */}
              <p
                className="font-fraunces text-[80px] leading-none text-brand-brass/20 mb-4 select-none"
                aria-hidden="true"
              >
                {step.num}
              </p>
              <h3 className="font-fraunces text-2xl text-brand-bone mb-3">
                {step.title}
              </h3>
              <p className="text-brand-stone text-sm leading-relaxed">
                {step.description}
              </p>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
