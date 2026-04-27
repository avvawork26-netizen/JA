import { Star } from 'lucide-react'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import { testimonials } from '@/lib/data/testimonials'

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-brand-brass text-brand-brass" />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const featured = testimonials.slice(0, 3)

  return (
    <section className="section-padding bg-brand-charcoal">
      <div className="container-site">
        <AnimateIn>
          <Eyebrow className="mb-6">Client Reviews</Eyebrow>
          <h2 className="font-fraunces text-section text-brand-bone max-w-xl mb-16">
            What Our Clients Say
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-brass/10">
          {featured.map((t, i) => (
            <AnimateIn key={t.id} delay={i * 0.1}>
              <article className="bg-brand-charcoal p-8 h-full flex flex-col">
                <StarRating count={t.rating} />
                <blockquote className="mt-6 flex-1">
                  <p className="text-brand-cream/85 leading-relaxed italic font-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <footer className="mt-8 pt-6 border-t border-brand-brass/15">
                  <p className="text-brand-bone font-medium">{t.name}</p>
                  <p className="text-brand-stone text-sm mt-1">{t.location}</p>
                  {t.service && (
                    <p className="text-brand-brass text-xs uppercase tracking-[0.1em] mt-2">
                      {t.service}
                    </p>
                  )}
                </footer>
              </article>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.2}>
          <div className="mt-12 flex items-center gap-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-brand-brass text-brand-brass" />
              ))}
            </div>
            <p className="text-brand-stone text-sm">
              Verified by Google ·{' '}
              <span className="text-brand-bone">5.0</span> from{' '}
              <span className="text-brand-bone">25+ reviews</span>
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
