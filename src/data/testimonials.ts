export interface Testimonial {
  id: string;
  quote: string;
  location: string;
  cabinType: string;
  isDemo: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-1',
    quote:
      'Having a dedicated timber studio at the end of the garden has completely changed how I work. The Nordic spruce smells wonderful and the light through the double doors is extraordinary.',
    location: 'Cotswolds, UK (Demonstration)',
    cabinType: 'Avila — Garden Office',
    isDemo: true,
  },
  {
    id: 'demo-2',
    quote:
      'We wanted something architectural rather than a typical garden shed. Exploring the models and discussing bespoke glazing options made the whole process feel effortless.',
    location: 'Surrey Hills, UK (Demonstration)',
    cabinType: 'Arona — Summerhouse',
    isDemo: true,
  },
  {
    id: 'demo-3',
    quote:
      'The precision of the interlocking timber components and the calm, natural finish exceeded our expectations. It feels like a permanent architectural addition to our land.',
    location: 'Yorkshire Dales, UK (Demonstration)',
    cabinType: 'Brenzo — Garden Cabin',
    isDemo: true,
  },
];
