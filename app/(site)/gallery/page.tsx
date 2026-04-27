import type { Metadata } from 'next'
import PageHero from '@/components/sections/PageHero'
import CtaSection from '@/components/sections/CtaSection'
import GalleryGrid from '@/components/sections/GalleryGrid'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse Corestone Outdoor Living\'s project gallery — pool decks, driveways, patios, pergolas, landscape, and turf installations across Orlando, FL.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our work."
        imageSrc="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg"
        imageAlt="Corestone Outdoor Living — pool deck gallery"
        height="sm"
      />
      <GalleryGrid />
      <CtaSection />
    </>
  )
}
