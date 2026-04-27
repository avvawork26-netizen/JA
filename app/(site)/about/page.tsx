import type { Metadata } from 'next'
import PageHero from '@/components/sections/PageHero'
import CtaSection from '@/components/sections/CtaSection'
import Eyebrow from '@/components/ui/Eyebrow'
import AnimateIn from '@/components/ui/AnimateIn'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Corestone Outdoor Living was founded by Gabriel Carvalho on a simple conviction: Florida homeowners deserve outdoor spaces built to the same standard as their interiors.',
}

const values = [
  {
    title: 'Architectural Integrity',
    description:
      'Every project is designed as an extension of the home — materials, proportions, and details chosen with the same care as interior architecture.',
  },
  {
    title: 'Hands-On Internal Team',
    description:
      'We never subcontract. Every phase of every project is performed by our own crew, under our own standards.',
  },
  {
    title: 'Executive Project Oversight',
    description:
      'Gabriel personally oversees every project from first consultation to final walkthrough. You get the founder, not a sales rep.',
  },
  {
    title: 'Forward-Thinking Design',
    description:
      'We design for how outdoor living is evolving — integrated lighting, outdoor kitchen provisions, drainage engineering — not just for today.',
  },
  {
    title: 'Customer Commitment',
    description:
      'We don\'t consider a project complete until you do. Our reputation is built on referrals, and referrals are built on results.',
  },
]

const stats = [
  { value: '100%', label: 'In-House Team' },
  { value: '25+', label: 'Five-Star Reviews' },
  { value: 'FL', label: 'Licensed & Insured' },
  { value: '4.9★', label: 'Google Rating' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Founded on craft. Built on trust."
        imageSrc="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg"
        imageAlt="Corestone Outdoor Living — outdoor patio work"
        height="md"
      />

      {/* Origin story */}
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimateIn>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <ImagePlaceholder
                  label="Portrait: Gabriel Carvalho, Founder — Corestone Outdoor Living"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <Eyebrow className="mb-6">Our Story</Eyebrow>
              <h2 className="font-fraunces text-section text-brand-bone mb-8 leading-tight">
                Built by someone who refused to cut corners.
              </h2>
              <div className="space-y-5 text-brand-cream/80 leading-relaxed">
                <p>
                  Gabriel Carvalho founded Corestone Outdoor Living in 2024 after years working in
                  Florida&apos;s outdoor construction industry — first as a craftsman, then as a
                  project lead. What he saw was a market saturated with contractors who overpromised
                  and underdelivered, who subcontracted critical work to the lowest bidder, and who
                  treated homeowners as a transaction rather than a relationship.
                </p>
                <p>
                  He founded Corestone to be different. The company&apos;s name reflects its core
                  conviction: the work should be solid at its core — every layer, every joint, every
                  decision made with craftsmanship and integrity. Gabriel holds Florida licensing and
                  brings a certified paving expertise to every project.
                </p>
                <p>
                  Abner Bassani joined as co-owner to bring operational structure and client
                  relationship management to complement Gabriel&apos;s field expertise. Together,
                  they run a company where the founders are present on every job — not in a
                  boardroom reviewing photos, but on-site, hands-on, ensuring the standard is held.
                </p>
                <p>
                  In less than a year of operation, Corestone has earned over 25 five-star reviews
                  on Google and built a client base driven almost entirely by referrals. That
                  record is the result of one simple commitment: do the work right, every time.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-24 md:py-32 bg-brand-ink noise-overlay relative">
        <div className="container-site max-w-4xl text-center">
          <AnimateIn>
            <div className="h-px w-12 bg-brand-brass mx-auto mb-10" />
            <blockquote>
              <p className="font-fraunces text-section text-brand-bone italic leading-[1.2]">
                &ldquo;I started this company because I wanted to build things I&apos;d be proud
                to put my name on. Every project we do, I ask myself: would I want this in
                my own backyard?&rdquo;
              </p>
              <footer className="mt-8">
                <p className="eyebrow">Gabriel Carvalho — Founder, Corestone Outdoor Living</p>
              </footer>
            </blockquote>
          </AnimateIn>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <AnimateIn>
            <Eyebrow className="mb-6">Leadership</Eyebrow>
            <h2 className="font-fraunces text-section text-brand-bone mb-16">
              The people behind the work
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Gabriel */}
            <AnimateIn>
              <article>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
                  <ImagePlaceholder
                    label="Portrait: Gabriel Carvalho, Founder"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <h3 className="font-fraunces text-2xl text-brand-bone mb-1">Gabriel Carvalho</h3>
                <p className="eyebrow mb-5">Founder & Lead Installer</p>
                <div className="space-y-4 text-brand-cream/75 leading-relaxed text-sm">
                  <p>
                    Gabriel brings a craftsman&apos;s attention to detail and a certified
                    paving expert&apos;s technical knowledge to every project. He is present
                    on-site daily during active installations, personally inspecting every
                    phase of work before sign-off.
                  </p>
                  <p>
                    His approach to design is rooted in understanding how families actually
                    use their outdoor spaces — and building to support that life for decades,
                    not just to photograph well at completion.
                  </p>
                </div>
              </article>
            </AnimateIn>

            {/* Abner */}
            <AnimateIn delay={0.1}>
              <article>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
                  <ImagePlaceholder
                    label="Portrait: Abner Bassani, Co-Owner"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <h3 className="font-fraunces text-2xl text-brand-bone mb-1">Abner Bassani</h3>
                <p className="eyebrow mb-5">Co-Owner & Client Experience</p>
                <div className="space-y-4 text-brand-cream/75 leading-relaxed text-sm">
                  <p>
                    Abner oversees client relationships, project scheduling, and the operational
                    systems that keep Corestone running with the precision that field work demands.
                    He is the first point of contact for most clients and stays engaged from
                    initial consultation through final review.
                  </p>
                  <p>
                    His background in client services and project management ensures that
                    communication never falls through the cracks — a commitment that shows
                    up consistently in client reviews.
                  </p>
                </div>
              </article>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brand-moss/20">
        <div className="container-site">
          <AnimateIn>
            <Eyebrow className="mb-6">Our Values</Eyebrow>
            <h2 className="font-fraunces text-section text-brand-bone mb-16">
              What guides the work
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <AnimateIn key={val.title} delay={i * 0.07}>
                <div className="border border-brand-brass/15 p-8 rounded-sm bg-brand-charcoal h-full">
                  <div className="h-px w-8 bg-brand-brass mb-6" />
                  <h3 className="font-fraunces text-xl text-brand-bone mb-3">{val.title}</h3>
                  <p className="text-brand-stone text-sm leading-relaxed">{val.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-16 bg-brand-ink border-y border-brand-brass/10">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimateIn key={stat.label} delay={i * 0.08}>
                <div className={`text-center ${i > 0 ? 'border-l border-brand-brass/15' : ''}`}>
                  <p className="font-fraunces text-4xl text-brand-bone">{stat.value}</p>
                  <p className="text-brand-stone text-xs uppercase tracking-[0.15em] mt-2">{stat.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
