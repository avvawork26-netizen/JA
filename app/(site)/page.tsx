import type { Metadata } from 'next'
import HomeHero from '@/components/sections/HomeHero'
import IntroStatement from '@/components/sections/IntroStatement'
import ServicesPreview from '@/components/sections/ServicesPreview'
import FeaturedProject from '@/components/sections/FeaturedProject'
import ProcessSection from '@/components/sections/ProcessSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CtaSection from '@/components/sections/CtaSection'

export const metadata: Metadata = {
  title: 'Custom Pool Decks, Pavers & Outdoor Living | Orlando, FL',
  description:
    'Corestone Outdoor Living builds custom pool decks, driveways, patios, pergolas, and turf installations for Orlando homeowners. In-house team. 25+ five-star reviews.',
  openGraph: {
    title: 'Corestone Outdoor Living — Orlando, FL',
    description:
      'Custom pools, precision pavers, and professional turf for Orlando homeowners who refuse to compromise.',
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'Corestone Outdoor Living',
            description:
              'Custom outdoor living spaces including pool decks, driveways, patios, pergolas, and synthetic turf for Orlando area homeowners.',
            url: 'https://corestoneoutdoorliving.com',
            telephone: ['+16893088199', '+14075905191'],
            email: 'info@corestoneoutdoorliving.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '7914 Kingspointe Parkway #114',
              addressLocality: 'Orlando',
              addressRegion: 'FL',
              postalCode: '32819',
              addressCountry: 'US',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 28.4772,
              longitude: -81.4703,
            },
            openingHours: ['Mo-Fr 08:00-18:00', 'Sa 09:00-15:00'],
            areaServed: [
              'Orlando', 'Winter Park', 'Lake Nona', 'Dr. Phillips',
              'Windermere', 'Winter Garden', 'Oviedo', 'Maitland',
            ],
            priceRange: '$$-$$$',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '5.0',
              reviewCount: '25',
            },
          }),
        }}
      />
      <HomeHero />
      <IntroStatement />
      <ServicesPreview />
      <FeaturedProject />
      <ProcessSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
