import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Corestone Outdoor Living — Orlando, FL',
    template: '%s | Corestone Outdoor Living — Orlando, FL',
  },
  description:
    'Custom pools, precision pavers, and professional turf for Orlando homeowners who refuse to compromise. Serving Winter Park, Lake Nona, Dr. Phillips, and greater Central Florida.',
  metadataBase: new URL('https://corestoneoutdoorliving.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://corestoneoutdoorliving.com',
    siteName: 'Corestone Outdoor Living',
    title: 'Corestone Outdoor Living — Orlando, FL',
    description:
      'Custom pools, precision pavers, and professional turf for Orlando homeowners who refuse to compromise.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corestone Outdoor Living — Orlando, FL',
    description:
      'Custom pools, precision pavers, and professional turf for Orlando homeowners who refuse to compromise.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-brass focus:text-brand-ink focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
