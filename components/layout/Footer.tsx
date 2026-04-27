import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

const serviceLinks = [
  { label: 'Pool Decks', href: '/services/pool-decks' },
  { label: 'Landscape', href: '/services/landscape' },
  { label: 'Driveways', href: '/services/driveways' },
  { label: 'Back Patios', href: '/services/back-patios' },
  { label: 'Turf & Putting Greens', href: '/services/turf-putting-greens' },
  { label: 'Pergolas', href: '/services/pergolas' },
  { label: 'Pressure Wash & Sealer', href: '/services/pressure-wash-sealer' },
  { label: 'Demolition', href: '/services/demolition' },
]

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Work', href: '/case-studies' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-ink border-t border-brand-brass/10">
      <div className="container-site py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
          {/* Brand block */}
          <div>
            <Link href="/" className="inline-flex flex-col leading-none mb-6 group">
              <span className="font-fraunces text-brand-bone text-xl tracking-tight group-hover:text-brand-brass transition-colors">
                Corestone
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-brass font-medium">
                Outdoor Living
              </span>
            </Link>
            <p className="text-brand-stone text-sm leading-relaxed max-w-xs">
              Custom outdoor living spaces for Orlando homeowners who refuse to compromise.
              Every project self-performed by our in-house team.
            </p>
            <p className="mt-6 text-xs text-brand-stone/60">
              FL License #{' '}
              <span className="text-brand-stone italic">XXXXXX</span>
              {/* TODO: Add actual FL license number */}
            </p>
          </div>

          {/* Services links */}
          <div>
            <p className="eyebrow mb-6">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-stone hover:text-brand-bone transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-brand-brass/10">
                {companyLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-brand-stone hover:text-brand-bone transition-colors duration-200 mt-3"
                  >
                    {link.label}
                  </Link>
                ))}
              </li>
            </ul>
          </div>

          {/* Contact block */}
          <div>
            <p className="eyebrow mb-6">Contact</p>
            <ul className="space-y-5">
              <li>
                <a
                  href="tel:+16893088199"
                  className="flex items-start gap-3 text-sm text-brand-stone hover:text-brand-bone transition-colors group"
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 group-hover:text-brand-brass transition-colors" />
                  <div>
                    <p>(689) 308-8199</p>
                    <p>(407) 590-5191</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@corestoneoutdoorliving.com"
                  className="flex items-start gap-3 text-sm text-brand-stone hover:text-brand-bone transition-colors group"
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0 group-hover:text-brand-brass transition-colors" />
                  <span>info@corestoneoutdoorliving.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-brand-stone">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0 text-brand-brass" />
                  <address className="not-italic">
                    7914 Kingspointe Parkway #114
                    <br />
                    Orlando, FL 32819
                  </address>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <p className="eyebrow mb-3">Business Hours</p>
              <p className="text-sm text-brand-stone">Mon–Fri: 8 AM – 6 PM</p>
              <p className="text-sm text-brand-stone">Sat: 9 AM – 3 PM</p>
              <p className="text-sm text-brand-stone/60">Sun: By appointment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-brand-brass/10">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-stone/60">
            © {new Date().getFullYear()} Corestone Outdoor Living. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-brand-stone/60 hover:text-brand-stone transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-brand-stone/60 hover:text-brand-stone transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
