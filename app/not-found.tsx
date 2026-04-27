import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="min-h-screen bg-brand-charcoal flex items-center"
      >
        <div className="container-site py-24 text-center">
          <p
            className="font-fraunces text-[120px] md:text-[180px] leading-none text-brand-brass/20 select-none"
            aria-hidden="true"
          >
            404
          </p>
          <div className="h-px w-12 bg-brand-brass mx-auto my-8" />
          <h1 className="font-fraunces text-3xl md:text-4xl text-brand-bone mb-4">
            Page not found.
          </h1>
          <p className="text-brand-stone mb-10 max-w-md mx-auto">
            This page doesn&apos;t exist, or it may have moved. Let&apos;s get you back on solid ground.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-brass text-brand-ink text-[13px] uppercase tracking-[0.15em] font-medium hover:bg-brand-brassDeep transition-colors duration-200 rounded-sm"
          >
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
