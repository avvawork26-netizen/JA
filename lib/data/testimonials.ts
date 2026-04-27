export interface Testimonial {
  id: string
  name: string
  location: string
  quote: string
  rating: number
  service?: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Michael & Sarah Thompson',
    location: 'Winter Park, FL',
    quote:
      'Corestone transformed our pool deck completely. The travertine they recommended handles Florida heat better than anything we had before, and the crew was meticulous — every cut, every joint. They treated our home like it was their own.',
    rating: 5,
    service: 'Pool Decks',
  },
  {
    id: '2',
    name: 'David Rodriguez',
    location: 'Lake Nona, FL',
    quote:
      'Our driveway was an embarrassment. Now it\'s a statement. The herringbone charcoal pavers they laid are exactly what we described, and they finished two days ahead of schedule. Gabriel stays involved throughout — that\'s rare.',
    rating: 5,
    service: 'Driveways',
  },
  {
    id: '3',
    name: 'Jennifer & Mark Collins',
    location: 'Dr. Phillips, FL',
    quote:
      'We wanted a complete backyard — patio, pergola, putting green, landscaping. Other contractors said they\'d subcontract pieces. Corestone self-performed everything. The result is exactly what we had in our heads, maybe better.',
    rating: 5,
    service: 'Back Patios',
  },
  {
    id: '4',
    name: 'Luana Messias',
    location: 'Orlando, FL',
    quote:
      'From the first consultation to the final walkthrough, the communication was excellent. They explained every decision, kept the site clean, and the finished patio looks incredible. Highly recommend to anyone looking for quality work.',
    rating: 5,
    service: 'Back Patios',
  },
  {
    id: '5',
    name: 'Erick Silva',
    location: 'Windermere, FL',
    quote:
      'Best investment we\'ve made in our home. The driveway and landscape package completely changed the curb appeal. Professional crew, fair pricing, and a finished product that speaks for itself.',
    rating: 5,
    service: 'Driveways',
  },
]
