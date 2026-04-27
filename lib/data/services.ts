export interface Service {
  slug: string
  name: string
  shortDescription: string
  heroImage: string
  heroSubhead: string
  included: string[]
  materials: string
  materialChips: string[]
  faqs: { question: string; answer: string }[]
  galleryImages: string[]
}

export const services: Service[] = [
  {
    slug: 'pool-decks',
    name: 'Pool Decks & Custom Pool Construction',
    shortDescription:
      'Custom pool decks and full pool construction engineered for Florida\'s climate — slip-resistant, heat-reflective, built to last decades.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
    heroSubhead: 'Engineered for Florida\'s climate. Built to last decades.',
    included: [
      'Custom deck layout and design consultation',
      'Slip-resistant, heat-reflective paver selection',
      'Full site preparation and base compaction',
      'Coping, border, and accent installation',
      'Drainage integration and waterproofing',
      'Final sealing and surface protection',
    ],
    materials:
      'We work with a curated selection of premium materials chosen for their performance in Florida\'s heat, humidity, and UV exposure. Every material is sourced from trusted suppliers and installed by our in-house team.',
    materialChips: ['Travertine', 'Porcelain Pavers', 'Bluestone', 'Brick', 'Concrete Pavers', 'Natural Stone', 'Tumbled Marble'],
    faqs: [
      {
        question: 'How long does pool deck installation take?',
        answer: 'A typical pool deck project runs 10–18 days from mobilization to final seal, depending on the scope, square footage, and complexity of the pattern. We\'ll provide a precise schedule during your consultation.',
      },
      {
        question: 'What\'s the warranty on pool deck work?',
        answer: 'We back all pool deck installations with a 2-year workmanship warranty. Many of our paver products carry separate manufacturer warranties of 10–25 years. We\'ll walk you through both during the proposal.',
      },
      {
        question: 'Can you work around my existing pool and landscaping?',
        answer: 'Absolutely. Most of our projects involve existing pools. We coordinate carefully around plumbing, equipment pads, and established plantings to minimize disruption and protect what you\'re keeping.',
      },
      {
        question: 'Do you handle permits?',
        answer: 'Yes. We manage the full permitting process with the relevant municipality. Permit timelines vary by jurisdiction; we\'ll factor this into the project schedule from the start.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-2.jpeg',
    ],
  },
  {
    slug: 'landscape',
    name: 'Landscape',
    shortDescription:
      'Premium landscape design and installation tailored to your property, your light, and your lifestyle.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg',
    heroSubhead: 'Landscape that complements architecture, not competes with it.',
    included: [
      'On-site design consultation and site analysis',
      'Custom landscape plan and plant selection',
      'Soil preparation and amendment',
      'Tree, shrub, and ground cover installation',
      'Mulch, edging, and bed definition',
      'Irrigation coordination and post-installation care plan',
    ],
    materials:
      'We design with Florida-native and climate-adapted species that thrive in Central Florida\'s conditions without excessive irrigation. Where appropriate, we layer in statement tropicals and architectural plants that hold their form year-round.',
    materialChips: ['Florida Natives', 'Tropical Plantings', 'Ornamental Grasses', 'Ground Covers', 'Specimen Trees', 'Decorative Mulch', 'River Rock'],
    faqs: [
      {
        question: 'Do you offer ongoing maintenance after installation?',
        answer: 'We specialize in installation. For ongoing maintenance, we can recommend trusted partners in our network.',
      },
      {
        question: 'How do you handle irrigation coordination?',
        answer: 'We work alongside your irrigation contractor to ensure new plantings are properly zoned and watered. If you don\'t have an irrigation system, we can refer a trusted installer.',
      },
      {
        question: 'Can you design around my existing trees and structures?',
        answer: 'Yes — existing trees, root zones, and hardscape features all inform our design. We\'ll assess the site before drawing a single plant.',
      },
      {
        question: 'What\'s the best time of year to landscape in Central Florida?',
        answer: 'Fall through early spring is ideal — cooler temperatures reduce transplant stress and allow roots to establish before summer heat. That said, we install year-round with proper plant selection.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
    ],
  },
  {
    slug: 'pressure-wash-sealer',
    name: 'Pressure Wash & Sealer',
    shortDescription:
      'Professional pressure washing and sealing that restores tired surfaces and protects them for years to come.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-27-at-09.59.53-1.jpeg',
    heroSubhead: 'Restore. Protect. Extend the life of every surface.',
    included: [
      'Pre-treatment for algae, mold, and efflorescence',
      'Professional-grade pressure washing',
      'Joint sand replacement (polymeric)',
      'Stain and efflorescence treatment',
      'Premium penetrating sealer application',
      'Post-service inspection and care instructions',
    ],
    materials:
      'We use professional-grade, low-VOC sealers selected for each surface type — enhancing color and providing long-term protection against Florida\'s UV exposure, moisture, and organic growth.',
    materialChips: ['Penetrating Sealers', 'Wet-Look Sealers', 'Matte Finish Sealers', 'Polymeric Joint Sand', 'Efflorescence Remover', 'Algaecide Treatment'],
    faqs: [
      {
        question: 'How often should I seal my pavers?',
        answer: 'We recommend resealing every 2–3 years in Florida\'s climate, depending on sun exposure, foot traffic, and the original sealer used.',
      },
      {
        question: 'Can sealing change the look of my pavers?',
        answer: 'Yes — you can choose between a matte/natural finish that changes nothing visually, or a wet-look finish that deepens color. We\'ll show you samples before committing.',
      },
      {
        question: 'What surfaces can you wash and seal?',
        answer: 'Concrete pavers, travertine, natural stone, brick, stamped concrete, and most masonry surfaces. We\'ll inspect your surface first to confirm the right approach.',
      },
      {
        question: 'How long until I can use my surface after sealing?',
        answer: 'Typically 24–48 hours for light foot traffic and 72 hours for vehicle traffic, depending on temperature and humidity.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-27-at-09.59.53-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg',
    ],
  },
  {
    slug: 'driveways',
    name: 'Driveways',
    shortDescription:
      'Durable, precision-laid driveway pavers designed to make a first impression and survive every Florida summer.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
    heroSubhead: 'Your home\'s first impression, built to last.',
    included: [
      'Existing surface removal and disposal',
      'Subbase excavation and grading',
      'Compacted gravel base installation',
      'Bedding sand screeding and leveling',
      'Precision paver laying in specified pattern',
      'Polymeric joint sand installation and sealing',
    ],
    materials:
      'Driveway applications demand materials that can handle vehicle loads, Florida rain, and intense UV. We source from premium manufacturers and offer an extensive palette of colors, textures, and patterns.',
    materialChips: ['Concrete Pavers', 'Travertine', 'Porcelain Pavers', 'Tumbled Brick', 'Cobblestone', 'Charcoal Blend', 'Antique Finish'],
    faqs: [
      {
        question: 'How long does a driveway installation take?',
        answer: 'Most residential driveways are completed in 8–14 days, including demolition, base preparation, laying, and sealing.',
      },
      {
        question: 'Do paver driveways crack like concrete?',
        answer: 'Paver driveways are engineered to flex with Florida\'s soil movement, making them far more resistant to cracking than poured concrete. If a paver is ever damaged, it can be replaced individually.',
      },
      {
        question: 'Can you match my existing driveway if I want to extend it?',
        answer: 'We keep detailed records of materials and can often source matching pavers for extensions. We\'ll assess during the consultation and present your options honestly.',
      },
      {
        question: 'Do you handle tree root intrusion?',
        answer: 'Yes. We assess root systems during planning and can install root barriers or adjust the sub-base design to work around significant root zones.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
    ],
  },
  {
    slug: 'back-patios',
    name: 'Back Patios',
    shortDescription:
      'Custom back patio designs that turn unused yard into the most-used room of your home.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg',
    heroSubhead: 'The room without walls. Designed for how you actually live.',
    included: [
      'Site analysis and custom layout design',
      'Demolition of existing surfaces if needed',
      'Base preparation and drainage planning',
      'Precision paver or stone installation',
      'Step, landing, and border details',
      'Optional outdoor kitchen prep, fire pit, and lighting integration',
    ],
    materials:
      'We design patios to feel like an intentional extension of the home\'s interior — selecting materials that complement your architecture and stand up to Florida outdoor conditions.',
    materialChips: ['Travertine', 'Porcelain Pavers', 'Flagstone', 'Stamped Concrete', 'Bluestone', 'Brick', 'Natural Stone'],
    faqs: [
      {
        question: 'Can you integrate an outdoor kitchen into the patio?',
        answer: 'Yes. We coordinate with your outdoor kitchen contractor or can refer a trusted partner. We\'ll plan the patio layout around the kitchen footprint from the start.',
      },
      {
        question: 'What patterns work best for back patios?',
        answer: 'It depends on the home\'s architecture and your preference. We\'ll present 3–5 pattern options during design with visual renderings so you can see the look before we lay a single stone.',
      },
      {
        question: 'How do you handle drainage on patios?',
        answer: 'Drainage is engineered from the start — slope calculations, channel drains, and French drain integration where needed. Florida rain is not an afterthought.',
      },
      {
        question: 'Can I extend my existing patio?',
        answer: 'In most cases, yes. We\'ll assess the existing base and materials, and give you an honest assessment of whether extension is advisable or whether a full replacement would serve you better long-term.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-1.jpeg',
    ],
  },
  {
    slug: 'turf-putting-greens',
    name: 'Turf & Putting Greens',
    shortDescription:
      'Professional synthetic turf and custom putting greens — green year-round, no irrigation, no maintenance.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
    heroSubhead: 'Green year-round. Zero irrigation. Zero maintenance.',
    included: [
      'Existing surface removal and site grading',
      'Weed barrier and base rock installation',
      'Decomposed granite or crushed aggregate base',
      'Premium synthetic turf installation',
      'Custom putting cup and fringe installation (putting greens)',
      'Infill application and power-brush finishing',
    ],
    materials:
      'We use professional-grade synthetic turf products rated for Florida\'s UV intensity, selected for realistic appearance, durability, and performance. Our putting green surfaces are tour-caliber.',
    materialChips: ['Premium Synthetic Turf', 'Putting Green Surface', 'Crumb Rubber Infill', 'Silica Sand Infill', 'Decomposed Granite Base', 'Weed Barrier'],
    faqs: [
      {
        question: 'How long does synthetic turf last?',
        answer: 'Quality synthetic turf typically lasts 15–20 years with minimal upkeep. We install products with UV inhibitors specifically rated for Florida sun.',
      },
      {
        question: 'Does synthetic turf get too hot in Florida summers?',
        answer: 'It can get warmer than natural grass. We recommend products with heat-reducing infill and design shaded areas where possible. We\'ll discuss this honestly during your consultation.',
      },
      {
        question: 'Can I customize the shape and size of a putting green?',
        answer: 'Completely. Putting greens are designed to your space, your skill level, and your aesthetic — from simple chipping greens to multi-pin championship layouts.',
      },
      {
        question: 'Is synthetic turf safe for pets and children?',
        answer: 'Yes. We use products that are non-toxic, lead-free, and safe for pets and children. Drainage performance means no pooling from rain or pet use.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg',
    ],
  },
  {
    slug: 'pergolas',
    name: 'Pergolas',
    shortDescription:
      'Custom pergolas and shade structures designed for Florida sun, wind, and rain.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
    heroSubhead: 'Shade that shapes the space.',
    included: [
      'Custom design and engineering for Florida wind loads',
      'Permit coordination and structural documentation',
      'Concrete footing and post installation',
      'Beam, rafter, and lattice/panel installation',
      'Optional integrated ceiling fan, lighting, and shade screen provisions',
      'Paint or stain finish per specification',
    ],
    materials:
      'We design pergolas in pressure-treated lumber, Western red cedar, and aluminum systems — each with their own performance and aesthetic characteristics. We\'ll help you choose the right material for your space and budget.',
    materialChips: ['Pressure-Treated Lumber', 'Western Red Cedar', 'Aluminum Systems', 'Steel Posts', 'Polycarbonate Panels', 'Shade Screens', 'EPDM Roofing'],
    faqs: [
      {
        question: 'Do pergolas require permits in Florida?',
        answer: 'In most Central Florida municipalities, yes — structural shade structures require a permit. We handle the full permitting process and design to local wind load codes.',
      },
      {
        question: 'How long does a pergola take to build?',
        answer: 'Most residential pergolas are completed in 5–10 days once permits are approved. Permit timelines vary by municipality.',
      },
      {
        question: 'Can a pergola be attached to my house?',
        answer: 'Yes. Attached pergolas are common and integrate well with most home structures. We\'ll assess your fascia and structural wall prior to design.',
      },
      {
        question: 'What\'s the difference between a pergola and a patio cover?',
        answer: 'A pergola has an open lattice or rafter roof that provides partial shade. A patio cover or pavilion has a solid or closed roof that provides full weather protection. We build both.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg',
    ],
  },
  {
    slug: 'demolition',
    name: 'Demolition',
    shortDescription:
      'Clean, professional demolition that prepares your space for transformation — no shortcuts, no debris left behind.',
    heroImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg',
    heroSubhead: 'Every transformation begins with a clean slate.',
    included: [
      'Utility marking and safety assessment',
      'Mechanical demolition of existing surfaces',
      'Material sorting and recycling where possible',
      'Full debris removal and haul-away',
      'Site grading and preparation for next phase',
      'Coordination with next-phase contractors',
    ],
    materials:
      'Demolition isn\'t glamorous, but it\'s the foundation of every great project. We use professional equipment operated by experienced crews who understand what\'s underneath the surface and how to protect it.',
    materialChips: ['Concrete Breaking', 'Paver Removal', 'Asphalt Demolition', 'Structural Teardown', 'Debris Haul-Away', 'Site Grading'],
    faqs: [
      {
        question: 'Do you mark utilities before demolition?',
        answer: 'Always. We call 811 (Florida Blue Staking) before any excavation and additionally check for private utilities such as irrigation and low-voltage lines.',
      },
      {
        question: 'Can I keep some of the existing materials?',
        answer: 'Often yes — especially pavers in good condition. Let us know during the consultation what you\'d like to salvage and we\'ll handle it accordingly.',
      },
      {
        question: 'How long does demolition take?',
        answer: 'Most residential demolition scopes are completed in 1–3 days. Larger scopes or projects with structural elements may take longer.',
      },
      {
        question: 'Do you do demolition without a following installation project?',
        answer: 'Yes. We\'ll take on standalone demolition projects, though our most competitive pricing is typically on combined demo-and-install engagements.',
      },
    ],
    galleryImages: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-27-at-09.59.53-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
