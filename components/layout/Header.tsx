'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/case-studies' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-charcoal/95 backdrop-blur-md border-b border-brand-brass/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container-site flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
            aria-label="Corestone Outdoor Living — Home"
          >
            <span className="font-fraunces text-brand-bone text-lg tracking-tight">
              Corestone
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-brass font-medium">
              Outdoor Living
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] uppercase tracking-[0.12em] text-brand-cream/80 hover:text-brand-bone transition-colors duration-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+16893088199"
              className="flex items-center gap-2 text-[13px] text-brand-cream/60 hover:text-brand-bone transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
            >
              <Phone size={14} />
              <span className="tracking-wide">(689) 308-8199</span>
            </a>
            <Button href="/contact" size="sm">
              Get Estimate
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-brand-bone p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-brand-ink flex flex-col"
          >
            <div className="container-site flex items-center justify-between h-20">
              <Link
                href="/"
                className="flex flex-col leading-none"
                onClick={() => setMobileOpen(false)}
              >
                <span className="font-fraunces text-brand-bone text-lg tracking-tight">
                  Corestone
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-brand-brass font-medium">
                  Outdoor Living
                </span>
              </Link>
              <button
                className="text-brand-bone p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-sm"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <nav
              className="flex-1 flex flex-col justify-center container-site gap-2"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block font-fraunces text-4xl text-brand-bone hover:text-brand-brass transition-colors duration-200 py-2 border-b border-brand-brass/10"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-site pb-12 flex flex-col gap-4">
              <a
                href="tel:+16893088199"
                className="flex items-center gap-2 text-brand-cream/60 hover:text-brand-bone transition-colors"
              >
                <Phone size={16} />
                <span>(689) 308-8199</span>
              </a>
              <Button href="/contact" onClick={() => setMobileOpen(false)}>
                Get Estimate
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
