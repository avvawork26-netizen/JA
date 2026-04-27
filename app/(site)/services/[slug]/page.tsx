import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Check, ChevronDown } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import CtaSection from '@/components/sections/CtaSection'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import ServiceFaq from '@/components/sections/ServiceFaq'
import { services, getServiceBySlug } from '@/lib/data/services'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)
  if (!service) return {}
  return {
    title: service.name,
    description: service.shortDescription,
  }
}

export default function ServiceDetailPage({ params }: Props) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.shortDescription,
            provider: {
              '@type': 'LocalBusiness',
              name: 'Corestone Outdoor Living',
              url: 'https://corestoneoutdoorliving.com',
            },
            areaServed: 'Greater Orlando, FL',
          }),
        }}
      />

      <PageHero
        eyebrow="Services"
        title={service.name}
        subtitle={service.heroSubhead}
        imageSrc={service.heroImage}
        imageAlt={`Corestone Outdoor Living — ${service.name} in Orlando, FL`}
        height="lg"
      />

      {/* What's included */}
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <AnimateIn>
              <Eyebrow className="mb-6">What&apos;s Included</Eyebrow>
              <h2 className="font-fraunces text-section text-brand-bone mb-8">
                Scope of work
              </h2>
              <ul className="grid grid-cols-1 gap-4">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-4 border-b border-brand-brass/10 pb-4">
                    <Check size={16} className="text-brand-brass mt-0.5 flex-shrink-0" />
                    <span className="text-brand-cream/85">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <Eyebrow className="mb-6">Materials</Eyebrow>
              <h2 className="font-fraunces text-section text-brand-bone mb-6">
                What we work with
              </h2>
              <p className="text-brand-cream/75 leading-relaxed mb-8">
                {service.materials}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.materialChips.map((chip) => (
                  <span
                    key={chip}
                    className="px-4 py-2 border border-brand-brass/30 text-brand-cream/70 text-xs uppercase tracking-[0.12em] rounded-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="pb-24 md:pb-32 bg-brand-charcoal">
        <div className="container-site">
          <AnimateIn>
            <Eyebrow className="mb-8">Recent Projects</Eyebrow>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-brass/10">
            {service.galleryImages.map((src, i) => (
              <AnimateIn key={src} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden group">
                  <Image
                    src={src}
                    alt={`${service.name} project ${i + 1} — Orlando, FL`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-brand-ink/30 group-hover:bg-brand-ink/10 transition-colors duration-300" />
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <ServiceFaq faqs={service.faqs} />

      <CtaSection />
    </>
  )
}
