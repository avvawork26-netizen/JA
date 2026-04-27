import AnimateIn from '@/components/ui/AnimateIn'
import Eyebrow from '@/components/ui/Eyebrow'

export default function IntroStatement() {
  return (
    <section className="section-padding bg-brand-charcoal">
      <div className="container-site">
        <AnimateIn>
          <Eyebrow className="mb-8">The Corestone Standard</Eyebrow>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <p className="font-fraunces text-section text-brand-bone max-w-4xl leading-[1.15]">
            We don&apos;t pour concrete. We compose outdoor architecture —
            every joint, every gradient, every stone placed by our own team.
          </p>
        </AnimateIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <AnimateIn delay={0.15}>
            <p className="text-brand-cream/80 text-lg leading-relaxed">
              Corestone Outdoor Living was founded on a simple conviction: homeowners
              in Central Florida deserve outdoor spaces built to the same standard as
              their interiors. We are not a general contractor who subcontracts the
              work. Every project is designed and built by our core team, with Gabriel
              Carvalho personally overseeing each installation from mobilization to
              final walkthrough.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div className="border-l-2 border-brand-brass pl-8 space-y-6">
              {[
                { value: '100%', label: 'In-House Team — No Subcontractors' },
                { value: '25+', label: 'Five-Star Google Reviews' },
                { value: '4.9★', label: 'Average Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-fraunces text-4xl text-brand-bone">{stat.value}</p>
                  <p className="text-brand-stone text-sm mt-1 uppercase tracking-[0.1em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
