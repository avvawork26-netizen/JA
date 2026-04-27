import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import { caseStudies } from '@/lib/data/caseStudies'

export default function FeaturedProject() {
  const project = caseStudies[2] // Dr. Phillips Backyard Retreat

  return (
    <section className="section-padding bg-brand-charcoal overflow-hidden">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 items-center">
          {/* Image — 60% */}
          <AnimateIn className="lg:col-span-3 relative aspect-[4/3] lg:aspect-auto lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-brand-ink/20" />
          </AnimateIn>

          {/* Text — 40% */}
          <AnimateIn delay={0.1} className="lg:col-span-2 lg:pl-16 pt-10 lg:pt-0">
            <Eyebrow className="mb-6">Featured Project</Eyebrow>
            <p className="text-brand-stone text-sm uppercase tracking-[0.15em] mb-3">
              {project.location} · {project.serviceType}
            </p>
            <h2 className="font-fraunces text-section text-brand-bone mb-6 leading-tight">
              {project.title}
            </h2>
            <p className="text-brand-cream/75 leading-relaxed mb-4">
              {project.brief[0]}
            </p>
            <p className="text-brand-cream/75 leading-relaxed mb-10">
              {project.briefDescription}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {project.stats.slice(0, 4).map((stat) => (
                <div key={stat.label}>
                  <p className="font-fraunces text-2xl text-brand-bone">{stat.value}</p>
                  <p className="text-brand-stone text-xs uppercase tracking-[0.1em] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href={`/case-studies/${project.slug}`}
              className="inline-flex items-center gap-2 text-brand-brass hover:text-brand-bone transition-colors duration-200 text-sm uppercase tracking-[0.15em] group"
            >
              Read the case study
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
