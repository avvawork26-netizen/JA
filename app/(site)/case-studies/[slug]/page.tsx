import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import CtaSection from '@/components/sections/CtaSection'
import { caseStudies, getCaseStudyBySlug } from '@/lib/data/caseStudies'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudyBySlug(params.slug)
  if (!cs) return {}
  return {
    title: cs.title,
    description: cs.briefDescription,
  }
}

export default function CaseStudyDetailPage({ params }: Props) {
  const cs = getCaseStudyBySlug(params.slug)
  if (!cs) notFound()

  const currentIdx = caseStudies.findIndex((c) => c.slug === cs.slug)
  const next = caseStudies[(currentIdx + 1) % caseStudies.length]

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[480px] flex items-end overflow-hidden noise-overlay">
        <div className="absolute inset-0">
          <Image
            src={cs.coverImage}
            alt={cs.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-brand-ink/65 z-[1]" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-brand-charcoal to-transparent z-[1]" />
        <div className="container-site relative z-[2] pb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="eyebrow">{cs.location}</span>
            <span className="h-px w-8 bg-brand-brass/40" />
            <span className="eyebrow">{cs.serviceType}</span>
          </div>
          <h1 className="font-fraunces text-display text-brand-bone max-w-3xl">
            {cs.title}
          </h1>
          <p className="mt-4 text-xl text-brand-cream/70 font-light">{cs.subtitle}</p>
        </div>
      </section>

      {/* Brief */}
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site max-w-3xl">
          <AnimateIn>
            <Eyebrow className="mb-8">The Brief</Eyebrow>
          </AnimateIn>
          {cs.brief.map((para, i) => (
            <AnimateIn key={i} delay={i * 0.08}>
              <p className="text-brand-cream/85 leading-relaxed text-lg mb-6">{para}</p>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="pb-24 md:pb-32 bg-brand-charcoal">
        <div className="container-site max-w-3xl">
          <AnimateIn>
            <Eyebrow className="mb-8">The Approach</Eyebrow>
          </AnimateIn>
          {cs.approach.map((para, i) => (
            <AnimateIn key={i} delay={i * 0.08}>
              <p className="text-brand-cream/80 leading-relaxed mb-6">{para}</p>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* Image grid */}
      <section className="pb-24 md:pb-32 bg-brand-charcoal">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-brass/10">
            {cs.images.map((src, i) => (
              <AnimateIn
                key={src}
                delay={i * 0.06}
                className={`relative overflow-hidden ${i === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className={`relative ${i === 0 ? 'aspect-[16/7]' : 'aspect-[4/3]'}`}>
                  <Image
                    src={src}
                    alt={`${cs.title} — project photo ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes={i === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                  />
                  <div className="absolute inset-0 bg-brand-ink/10" />
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* By the numbers */}
      <section className="py-20 bg-brand-ink noise-overlay">
        <div className="container-site">
          <AnimateIn>
            <Eyebrow className="mb-12">By the Numbers</Eyebrow>
          </AnimateIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {cs.stats.map((stat, i) => (
              <AnimateIn key={stat.label} delay={i * 0.08}>
                <div className={`${i > 0 ? 'border-l border-brand-brass/15 pl-8' : ''}`}>
                  <p className="font-fraunces text-3xl text-brand-bone">{stat.value}</p>
                  <p className="text-brand-stone text-xs uppercase tracking-[0.12em] mt-2">
                    {stat.label}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site max-w-3xl text-center">
          <AnimateIn>
            <div className="h-px w-12 bg-brand-brass mx-auto mb-10" />
            <blockquote>
              <p className="font-fraunces text-2xl md:text-3xl text-brand-bone italic leading-[1.3]">
                &ldquo;{cs.pullQuote.text}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="eyebrow">{cs.pullQuote.attribution}</p>
              </footer>
            </blockquote>
          </AnimateIn>
        </div>
      </section>

      {/* Result */}
      <section className="pb-24 md:pb-32 bg-brand-charcoal">
        <div className="container-site max-w-3xl">
          <AnimateIn>
            <Eyebrow className="mb-8">The Result</Eyebrow>
            <p className="text-brand-cream/85 leading-relaxed text-lg">{cs.result}</p>
          </AnimateIn>
        </div>
      </section>

      {/* Next case study */}
      <section className="py-20 bg-brand-moss/20 border-t border-brand-brass/10">
        <div className="container-site">
          <AnimateIn>
            <p className="eyebrow mb-6">Next Project</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-fraunces text-3xl text-brand-bone mb-3">{next.title}</h3>
                <p className="text-brand-stone mb-6">{next.briefDescription}</p>
                <Link
                  href={`/case-studies/${next.slug}`}
                  className="inline-flex items-center gap-2 text-brand-brass hover:text-brand-bone transition-colors text-sm uppercase tracking-[0.15em] group"
                >
                  Read the story
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
                <Image
                  src={next.coverImage}
                  alt={next.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-brand-ink/30" />
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
