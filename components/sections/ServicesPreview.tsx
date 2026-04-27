import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import { services } from '@/lib/data/services'

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-brand-moss/20">
      <div className="container-site">
        <AnimateIn>
          <Eyebrow className="mb-6">What We Build</Eyebrow>
          <h2 className="font-fraunces text-section text-brand-bone max-w-2xl mb-16">
            Eight specialties. One in-house team.
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-brass/10">
          {services.map((service, i) => (
            <AnimateIn key={service.slug} delay={i * 0.05}>
              <Link
                href={`/services/${service.slug}`}
                className="group block bg-brand-charcoal hover:bg-brand-moss transition-colors duration-300 h-full"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.heroImage}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-brand-ink/40 group-hover:bg-brand-ink/20 transition-colors duration-300" />
                </div>

                {/* Text */}
                <div className="p-6">
                  <h3 className="font-fraunces text-brand-bone text-lg mb-2 leading-tight">
                    {service.name}
                  </h3>
                  <p className="text-brand-stone text-sm leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-2 text-brand-brass text-xs uppercase tracking-[0.15em] group-hover:gap-3 transition-all duration-200">
                    Explore
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-brand-brass hover:text-brand-bone transition-colors duration-200 text-sm uppercase tracking-[0.15em]"
            >
              View all services
              <ArrowRight size={14} />
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
