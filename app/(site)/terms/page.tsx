import type { Metadata } from 'next'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Corestone Outdoor Living terms of service.',
}

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" height="sm" />
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site max-w-3xl">
          <p className="text-brand-stone">
            {/* TODO: Add full terms of service before production launch */}
            This terms of service page is a placeholder. Complete terms will be added before
            production launch.
          </p>
          <p className="text-brand-stone mt-4">
            For questions, contact us at{' '}
            <a
              href="mailto:info@corestoneoutdoorliving.com"
              className="text-brand-brass hover:text-brand-bone transition-colors"
            >
              info@corestoneoutdoorliving.com
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
