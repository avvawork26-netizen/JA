'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'

const allPhotos = [
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg', alt: 'Pool deck — travertine, Winter Park', category: 'Pool Decks', caseStudySlug: 'winter-park-pool-deck' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-1.jpeg', alt: 'Pool deck detail — coping and tile', category: 'Pool Decks', caseStudySlug: 'winter-park-pool-deck' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-2.jpeg', alt: 'Pool surround — completed installation', category: 'Pool Decks', caseStudySlug: 'winter-park-pool-deck' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg', alt: 'Back patio — paver installation', category: 'Patios', caseStudySlug: 'dr-phillips-backyard-retreat' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg', alt: 'Paver work detail', category: 'Driveways' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg', alt: 'Landscape installation — Central Florida', category: 'Landscape' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg', alt: 'Turf and paving project', category: 'Turf', caseStudySlug: 'lake-nona-curb-appeal' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg', alt: 'Pergola and outdoor structure', category: 'Pergolas' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg', alt: 'Driveway — charcoal pavers', category: 'Driveways', caseStudySlug: 'lake-nona-curb-appeal' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-27-at-09.59.53-1.jpeg', alt: 'Pressure wash and sealer — before/after', category: 'Pool Decks' },
  { src: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/04/rsw_600h_600cg_true-300x300-1.webp', alt: 'Corestone Outdoor Living — completed project', category: 'Patios' },
]

const categories = ['All', 'Pool Decks', 'Driveways', 'Patios', 'Pergolas', 'Landscape', 'Turf']

export default function GalleryGrid() {
  const [active, setActive] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const filtered = active === 'All' ? allPhotos : allPhotos.filter((p) => p.category === active)

  function prev() {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
  }

  function next() {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx + 1) % filtered.length)
  }

  const lightboxPhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null

  return (
    <>
      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.15em] border rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass ${
                  active === cat
                    ? 'bg-brand-brass text-brand-ink border-brand-brass'
                    : 'border-brand-brass/30 text-brand-cream/70 hover:border-brand-brass hover:text-brand-bone'
                }`}
                aria-pressed={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-px">
            {filtered.map((photo, i) => (
              <AnimateIn key={photo.src + i} className="break-inside-avoid mb-px">
                <button
                  className="relative w-full overflow-hidden group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
                  onClick={() => setLightboxIdx(i)}
                  aria-label={`View: ${photo.alt}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={600}
                    height={400}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-brand-ink/0 group-hover:bg-brand-ink/40 transition-colors duration-300 flex items-end p-5">
                    <p className="text-brand-bone text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {photo.alt}
                    </p>
                  </div>
                </button>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-ink/97 flex items-center justify-center"
            onClick={() => setLightboxIdx(null)}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-5 text-brand-bone/70 hover:text-brand-bone p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 text-brand-bone/70 hover:text-brand-bone p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image */}
            <div
              className="relative max-w-5xl max-h-[80vh] w-full mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[80vh] object-contain"
                sizes="90vw"
              />
              <div className="mt-4 flex items-center justify-between">
                <p className="text-brand-cream/70 text-sm">{lightboxPhoto.alt}</p>
                {lightboxPhoto.caseStudySlug && (
                  <a
                    href={`/case-studies/${lightboxPhoto.caseStudySlug}`}
                    className="text-brand-brass text-xs uppercase tracking-[0.15em] hover:text-brand-bone transition-colors"
                  >
                    View case study →
                  </a>
                )}
              </div>
            </div>

            {/* Next */}
            <button
              className="absolute right-4 text-brand-bone/70 hover:text-brand-bone p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Next photo"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
