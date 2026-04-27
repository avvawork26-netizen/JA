import type { Metadata } from 'next'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Corestone Outdoor Living privacy policy.',
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" height="sm" />
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site max-w-3xl">
          <div className="prose prose-invert max-w-none">
            <p className="text-brand-stone">
              {/* TODO: Add full privacy policy before production launch */}
              This privacy policy is a placeholder. A complete privacy policy will be added before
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
        </div>
      </section>
    </>
  )
}
