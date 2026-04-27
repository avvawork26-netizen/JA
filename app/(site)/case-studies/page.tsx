import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import CtaSection from '@/components/sections/CtaSection'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import { caseStudies } from '@/lib/data/caseStudies'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Three detailed Corestone Outdoor Living project stories — materials, decisions, timelines, and results. Pool decks, driveways, and full backyard transformations.',
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects built for real people, designed to last."
        imageSrc="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg"
        imageAlt="Corestone Outdoor Living — featured project"
        height="md"
      />

      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <div className="space-y-24">
            {caseStudies.map((cs, i) => {
              const isEven = i % 2 === 0
              return (
                <AnimateIn key={cs.slug}>
                  <article
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
                  >
                    {/* Image */}
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-sm group ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <Image
                        src={cs.coverImage}
                        alt={cs.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-brand-ink/20" />
                    </div>

                    {/* Text */}
                    <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="eyebrow">{cs.location}</span>
                        <span className="h-px w-8 bg-brand-brass/40" />
                        <span className="eyebrow">{cs.serviceType}</span>
                      </div>
                      <h2 className="font-fraunces text-section text-brand-bone mb-4 leading-tight">
                        {cs.title}
                      </h2>
                      <p className="text-brand-cream/80 leading-relaxed mb-10">
                        {cs.briefDescription}
                      </p>

                      {/* Stats preview */}
                      <div className="grid grid-cols-2 gap-6 mb-10 pb-10 border-b border-brand-brass/10">
                        {cs.stats.slice(0, 2).map((stat) => (
                          <div key={stat.label}>
                            <p className="font-fraunces text-2xl text-brand-bone">{stat.value}</p>
                            <p className="text-brand-stone text-xs uppercase tracking-[0.1em] mt-1">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="inline-flex items-center gap-2 text-brand-brass hover:text-brand-bone transition-colors duration-200 text-sm uppercase tracking-[0.15em] group"
                      >
                        Read the story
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
