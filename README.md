# Corestone Outdoor Living — Demo Website

A pitch demo for Corestone Outdoor Living, a premium outdoor contractor in Orlando, FL. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

One-click deploy — no configuration required. Connect the repo to Vercel and it will auto-detect Next.js.

## Project Structure

```
/app
  /(site)           # Site pages with shared Header+Footer
    /page.tsx       # Home
    /about/         # About page
    /services/      # Services index + [slug] detail pages
    /gallery/       # Photo gallery with lightbox
    /case-studies/  # Case studies index + [slug] detail pages
    /contact/       # Contact form + info
  /layout.tsx       # Root layout with fonts
  /not-found.tsx    # 404 page
  /sitemap.ts       # Auto-generated sitemap
  /robots.ts        # Robots.txt
  /opengraph-image.tsx  # Auto-generated OG card
/components
  /ui/              # Button, Eyebrow, AnimateIn, ImagePlaceholder
  /sections/        # HomeHero, ServicesPreview, GalleryGrid, ContactForm, etc.
  /layout/          # Header (sticky + mobile overlay), Footer
/lib
  /data/            # Static content — services.ts, caseStudies.ts, testimonials.ts
  /utils.ts         # cn(), slugify()
/public
  /images/          # README listing all images (remote URLs, not local files)
```

## What's Stubbed / TODO for Production

### Real content needed
- **FL License number** — appears in Footer and About page (`FL License #XXXXXX`)
- **Gabriel portrait photo** — styled placeholder on About page
- **Abner portrait photo** — styled placeholder on About page
- **Social links** — Footer social block omitted pending real accounts
- **Google Map embed** — placeholder div in Contact page (`// TODO: embed map`)
- **Privacy Policy & Terms** — placeholder pages exist at `/privacy` and `/terms`

### Backend needed
- **Contact form backend** — form submits to a console.log stub. Replace `onSubmit` in `components/sections/ContactForm.tsx` with a real API call (e.g., Resend, SendGrid, or a server action)

### Image swaps
All images load from `corestoneoutdoorliving.com/wp-content/uploads/`. If the live site images move or are replaced:
1. Update URLs in `lib/data/services.ts`, `lib/data/caseStudies.ts`, and `components/sections/GalleryGrid.tsx`
2. Or move files to `/public/images/` and update `next.config.js` to remove the remote pattern

### SEO
- Replace `https://corestoneoutdoorliving.com` with the actual production domain in `app/sitemap.ts`, `app/robots.ts`, and `app/layout.tsx` `metadataBase` if the domain changes

## Design System

See `tailwind.config.ts` for the full color palette. Primary colors:
- `brand.charcoal` — page background
- `brand.bone` — headings
- `brand.cream` — body text
- `brand.brass` — accents, CTAs
- `brand.moss` — secondary surfaces

Fonts: Fraunces (headings) + Inter (body) via `next/font/google`.

---

*Pitch demo — April 2026*
