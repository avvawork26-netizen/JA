import type { Metadata } from 'next'
import PageHero from '@/components/sections/PageHero'
import ContactForm from '@/components/sections/ContactForm'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import Eyebrow from '@/components/ui/Eyebrow'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start your Corestone Outdoor Living project. Request a free consultation for pool decks, driveways, patios, turf, and more in Orlando, FL.',
}

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    lines: ['(689) 308-8199', '(407) 590-5191'],
    href: 'tel:+16893088199',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['info@corestoneoutdoorliving.com'],
    href: 'mailto:info@corestoneoutdoorliving.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    lines: ['7914 Kingspointe Parkway #114', 'Orlando, FL 32819'],
  },
  {
    icon: Clock,
    label: 'Hours',
    lines: ['Mon–Fri: 8 AM – 6 PM', 'Sat: 9 AM – 3 PM', 'Sun: By appointment'],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start the conversation."
        imageSrc="https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg"
        imageAlt="Corestone Outdoor Living — contact"
        height="sm"
      />

      <section className="section-padding bg-brand-charcoal">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Form — left 3/5 */}
            <div className="lg:col-span-3">
              <AnimateIn>
                <Eyebrow className="mb-6">Request an Estimate</Eyebrow>
                <h2 className="font-fraunces text-section text-brand-bone mb-8">
                  Tell us about your project
                </h2>
              </AnimateIn>
              <ContactForm />
            </div>

            {/* Info — right 2/5 */}
            <div className="lg:col-span-2">
              <AnimateIn delay={0.1}>
                <Eyebrow className="mb-8">Contact Info</Eyebrow>
                <div className="space-y-8 mb-12">
                  {contactItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 border border-brand-brass/30 flex items-center justify-center rounded-sm">
                          <Icon size={16} className="text-brand-brass" />
                        </div>
                        <div>
                          <p className="eyebrow mb-2">{item.label}</p>
                          {item.href ? (
                            item.lines.map((line) => (
                              <a
                                key={line}
                                href={item.href}
                                className="block text-brand-cream/80 hover:text-brand-bone transition-colors text-sm"
                              >
                                {line}
                              </a>
                            ))
                          ) : (
                            item.lines.map((line) => (
                              <p key={line} className="text-brand-cream/80 text-sm">{line}</p>
                            ))
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Map placeholder */}
                <div className="border border-brand-brass/20 rounded-sm overflow-hidden">
                  <div className="h-64 bg-brand-moss flex items-center justify-center">
                    <p className="text-brand-cream/40 text-sm text-center px-6 italic">
                      {/* TODO: embed Google Map */}
                      Map: 7914 Kingspointe Parkway #114, Orlando, FL 32819
                    </p>
                  </div>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom info row */}
      <section className="py-16 bg-brand-ink border-t border-brand-brass/10">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimateIn>
              <div className="text-center border-r-0 md:border-r border-brand-brass/10 pr-0 md:pr-8">
                <p className="eyebrow mb-3">Phone</p>
                <a href="tel:+16893088199" className="block text-brand-bone hover:text-brand-brass transition-colors">
                  (689) 308-8199
                </a>
                <a href="tel:+14075905191" className="block text-brand-bone hover:text-brand-brass transition-colors">
                  (407) 590-5191
                </a>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="text-center border-r-0 md:border-r border-brand-brass/10 pr-0 md:pr-8">
                <p className="eyebrow mb-3">Email</p>
                <a
                  href="mailto:info@corestoneoutdoorliving.com"
                  className="text-brand-bone hover:text-brand-brass transition-colors break-all"
                >
                  info@corestoneoutdoorliving.com
                </a>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <div className="text-center">
                <p className="eyebrow mb-3">Service Area</p>
                <p className="text-brand-cream/70 text-sm">
                  Greater Orlando · Winter Park · Lake Nona<br />
                  Dr. Phillips · Windermere · Winter Garden
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
