export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  location: string
  serviceType: string
  coverImage: string
  briefDescription: string
  brief: string[]
  approach: string[]
  images: string[]
  stats: { label: string; value: string }[]
  pullQuote: { text: string; attribution: string }
  result: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'winter-park-pool-deck',
    title: 'The Winter Park Pool Deck',
    subtitle: 'Travertine transformation for the Thompson family',
    location: 'Winter Park, FL',
    serviceType: 'Pool Decks',
    coverImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
    briefDescription:
      'A 1,800 sq ft travertine pool deck replacement that transformed an outdated poured-concrete surround into a resort-caliber outdoor living space.',
    brief: [
      'Michael and Sarah Thompson had owned their Winter Park home for over a decade. The original poured-concrete pool deck had served them well, but years of Florida heat and UV exposure had left it cracked, faded, and pitted. The surface retained heat poorly — walking barefoot at midday was uncomfortable — and the aesthetic no longer matched the home\'s updated interior.',
      'They came to Corestone with a clear brief: replace the deck with a premium natural stone surface that would be cooler underfoot, more elegant visually, and durable enough to outlast another decade without maintenance headaches. The existing pool was well-positioned and in excellent condition — the goal was to complement it, not change it.',
    ],
    approach: [
      'After assessing the existing concrete and confirming the sub-base was structurally sound, we recommended Classic Ivory Travertine — a honed and filled travertine with a natural anti-slip texture that stays dramatically cooler than concrete or dark pavers in direct sun. The Thompson family wanted the deck to feel cohesive and seamless rather than complex, so we chose a clean 24"×24" field tile with a 6" bullnose coping at the water\'s edge.',
      'The existing pool equipment pad and plumbing penetrations were carefully worked around, and we coordinated directly with their pool service company to ensure no disruption to the pump and filter schedule. Drainage was re-engineered: the old deck\'s positive slope toward the home had been causing minor flooding at the back door during heavy rain. We reversed the grade and added two channel drains to route water away cleanly.',
      'The final detail was a simple travertine step sequence connecting the deck to the rear screen enclosure — a feature the Thompsons had been meaning to address for years. We absorbed it into the project scope and it became one of their favorite elements of the finished space.',
    ],
    images: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.15-2.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg',
    ],
    stats: [
      { label: 'Square Footage', value: '1,800 sq ft' },
      { label: 'Days to Complete', value: '18 days' },
      { label: 'Primary Material', value: 'Classic Ivory Travertine' },
      { label: 'Pattern', value: 'Versailles (field) · Bullnose (coping)' },
    ],
    pullQuote: {
      text: 'We\'ve had friends ask if we redid the pool. We didn\'t touch the pool — we just gave it a setting it deserves.',
      attribution: 'Michael Thompson, Winter Park',
    },
    result:
      'The finished deck transformed the Thompsons\' backyard from a functional utility space into the center of their home\'s outdoor life. The travertine\'s natural tonal variation gives the space warmth and character that poured concrete can\'t replicate, and the corrected drainage has eliminated the flooding issue permanently. Two seasons in, the surface shows no signs of wear — exactly what travertine\'s long track record in Florida\'s climate predicts.',
  },
  {
    slug: 'lake-nona-curb-appeal',
    title: 'Lake Nona Curb Appeal',
    subtitle: 'Full driveway reimagination for the Rodriguez residence',
    location: 'Lake Nona, FL',
    serviceType: 'Driveways',
    coverImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
    briefDescription:
      'A 2,400 sq ft driveway tear-out and replacement in charcoal-toned concrete pavers, herringbone pattern, that made a first impression worthy of the neighborhood.',
    brief: [
      'David Rodriguez had bought his Lake Nona home knowing the driveway would eventually need to go. The original poured concrete was showing its age — multiple crack repairs visible from the street, oil stains that wouldn\'t come out, and a faded surface that contradicted the home\'s well-maintained exterior.',
      'David\'s ask was specific: he wanted something architectural and deliberate — not just "nice pavers" but a driveway that made a clear design statement. He\'d seen herringbone patterns in the neighborhood and liked the geometric confidence of them. He wanted the darkest option available — charcoal — to contrast against his home\'s lighter stucco facade.',
    ],
    approach: [
      'We presented three material options that could deliver the charcoal-dark tone he was after: a standard concrete paver in Charcoal blend, a premium concrete paver with a more refined texture, and a porcelain option with a natural stone appearance. After reviewing samples in his driveway\'s specific light conditions, David selected the premium charcoal concrete paver — it held its color consistently across the full surface and aged gracefully.',
      'The herringbone pattern, set at 45 degrees relative to the home\'s face, creates a dynamic visual that draws the eye toward the front door. We ran a double soldier course border in a matching charcoal to frame the field and give the driveway a finished, contained look. The transition to the garage apron was detailed with a contrasting light accent strip — subtle, but it marks the threshold intentionally.',
      'Demo took two days — the existing concrete came out cleanly, and the sub-base condition beneath was better than expected, which allowed us to work efficiently. Base preparation and installation were completed in ten days, sealing on day twelve. We finished two days ahead of schedule.',
    ],
    images: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.47-2.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/gallery-2-1.jpg',
    ],
    stats: [
      { label: 'Square Footage', value: '2,400 sq ft' },
      { label: 'Days to Complete', value: '12 days' },
      { label: 'Primary Material', value: 'Charcoal Concrete Pavers' },
      { label: 'Pattern', value: 'Herringbone 45° · Soldier Course Border' },
    ],
    pullQuote: {
      text: 'The driveway was always the thing you drove past without noticing. Now people park and take photos.',
      attribution: 'David Rodriguez, Lake Nona',
    },
    result:
      'The finished driveway took the Rodriguez home from generic to architectural. The herringbone pattern and dark palette make the property read as intentional and considered — a quality that has clear impact on perceived value. David subsequently referred two neighbors, both of whom became Corestone clients. This is the outcome we build for: work that markets itself.',
  },
  {
    slug: 'dr-phillips-backyard-retreat',
    title: 'Dr. Phillips Backyard Retreat',
    subtitle: 'A complete backyard transformation for the Collins family',
    location: 'Dr. Phillips, FL',
    serviceType: 'Full Backyard',
    coverImage: 'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg',
    briefDescription:
      'Paver patio, pergola, custom putting green, landscape installation, and architectural lighting — 35 days, four phases, one vision.',
    brief: [
      'Jennifer and Mark Collins had been planning their backyard for three years. They knew what they wanted: a proper outdoor room with a patio for entertaining, a shade structure, a putting green for Mark\'s short game, and landscaping that would frame the space without requiring constant maintenance. They\'d gotten quotes from contractors who planned to subcontract pieces of the project to different crews, and they\'d seen those arrangements go sideways for neighbors.',
      'When they found Corestone, the pitch was simple: one team, one point of contact, one set of standards across every phase. Gabriel walked the site with them twice before any design work began, asking questions about how they actually used their backyard — morning coffee, weekend entertaining, kids, dogs — and designed the space to support that life, not just look good in photos.',
    ],
    approach: [
      'Phase one was demolition and site preparation. The existing concrete patio was removed, the grade was re-engineered for drainage, and irrigation lines were relocated to accommodate the new layout. We installed underground conduit for future lighting at this stage — it\'s easier to plan for than to retrofit.',
      'Phase two was the paver patio — 900 square feet of large-format Ivory Travertine in a running bond pattern, edged with a dark granite soldier course that draws a clean line between the stone surface and the surrounding lawn. The patio was designed around three zones: a dining area directly off the home, a fire pit seating area in the far corner, and a covered zone beneath the pergola.',
      'The pergola — a cedar structure attached to the home\'s rear wall — was engineered to Florida wind load specifications and permitted through Orange County. We built it with 6"×6" posts, 2"×10" beams, and decorative 2"×6" rafters with a classic notch detail. Ceiling fan provisions and recessed lighting rough-in were included from the start.',
      'Phase three was the putting green — a three-hole layout in a kidney shape, framed by travertine stepping stones that connect it to the patio. The surface is a premium bent-grass-look synthetic with crushed granite subsurface for true ball roll. Custom metal flagsticks and a chipping area complete the setup.',
      'Phase four was landscape — Florida Clusia hedges along the property boundary for privacy, Pygmy Date Palms flanking the pergola, Liriope borders along the patio edge, and a decomposed granite pathway connecting the putting green to the side gate.',
    ],
    images: [
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/back-patio.jpg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-24-at-18.46.04-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.54-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.52-1.jpeg',
      'https://corestoneoutdoorliving.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-22-at-09.55.48-1.jpeg',
    ],
    stats: [
      { label: 'Patio Square Footage', value: '900 sq ft' },
      { label: 'Days to Complete', value: '35 days' },
      { label: 'Phases', value: '4 (Demo · Patio · Pergola & Turf · Landscape)' },
      { label: 'Putting Green', value: '3-hole custom layout' },
    ],
    pullQuote: {
      text: 'We stopped going out on weekends. Everything we want is in the backyard now.',
      attribution: 'Jennifer Collins, Dr. Phillips',
    },
    result:
      'The Collins backyard is everything they described in that first walkthrough — and the fact that they described it so clearly is a testament to the design process. When a client has lived with a vision for three years, they know exactly what they want. Our job was to build it without compromise. Thirty-five days, four phases, and one crew. This is what Corestone does.',
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug)
}
