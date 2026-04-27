import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import CtaSection from '@/components/sections/CtaSection'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import { services } from '@/lib/data/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Pool decks, driveways, patios, pergolas, turf, landscape, pressure washing, and demolition — all self-performed by Corestone\'s in-house team in Orlando, FL.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Comprehensive outdoor transformation."
        subtitle="Eight specialties. One in-house team. No subcontractors."
        imageSrc="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg"
        imageAlt="Corestone Outdoor Living — paver patio installation Orlando"
        height="md"
      />

      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <div className="space-y-32">
            {services.map((service, i) => {
              const isEven = i % 2 === 0
              return (
                <AnimateIn key={service.slug}>
                  <article
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
                  >
                    {/* Image */}
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-sm ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <Image
                        src={service.heroImage}
                        alt={service.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-brand-ink/20" />
                    </div>

                    {/* Text */}
                    <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                      <Eyebrow className="mb-5">
                        {`0${i + 1}`.slice(-2)}
                      </Eyebrow>
                      <h2 className="font-fraunces text-section text-brand-bone mb-4 leading-tight">
                        {service.name}
                      </h2>
                      <p className="text-brand-cream/80 leading-relaxed mb-6">
                        {service.shortDescription}
                      </p>
                      <p className="text-brand-stone text-sm leading-relaxed mb-8">
                        {service.materials}
                      </p>

                      <ul className="space-y-2 mb-10">
                        {service.included.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check size={14} className="text-brand-brass mt-1 flex-shrink-0" />
                            <span className="text-brand-stone text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-brand-brass hover:text-brand-bone transition-colors text-sm uppercase tracking-[0.15em] group"
                      >
                        View details
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
