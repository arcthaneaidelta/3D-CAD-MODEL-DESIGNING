export type CabinCategory = 'Garden Cabin' | 'Office' | 'Summerhouse' | 'Residential';
export type CabinShape = 'Traditional' | 'Modern' | 'L-shaped';

export interface Cabin {
  id: string;
  slug: string;
  name: string;
  category: CabinCategory;
  dimensions: {
    width: number;
    depth: number;
  };
  floorArea: number;
  description: string;
  shortDescription: string;
  images: string[];
  specifications: {
    wallThickness?: string;
    roof?: string;
    rooms?: number;
    terrace?: boolean;
    shape: CabinShape;
    windows?: string;
    doors?: string;
    timber?: string;
  };
  featured: boolean;
}

export const CABINS: Cabin[] = [
  {
    id: 'brenzo',
    slug: 'brenzo',
    name: 'Brenzo',
    category: 'Garden Cabin',
    dimensions: { width: 5, depth: 4 },
    floorArea: 20,
    shortDescription: 'Compact architectural garden cabin with generous glazing and clean timber lines.',
    description:
      'The Brenzo (5 × 4 m, 20 m²) offers a balanced footprint for a quiet garden retreat, hobby studio, or guest room. Manufactured by Satus Baltic from solid Nordic spruce, its proportions sit naturally within established UK gardens.',
    images: [
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '44 mm / 70 mm (Confirm specification)',
      roof: 'Apex timber roof',
      rooms: 1,
      terrace: false,
      shape: 'Traditional',
      windows: 'Double-glazed casement windows',
      doors: 'Glazed double entrance doors',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: true,
  },
  {
    id: 'avila',
    slug: 'avila',
    name: 'Avila',
    category: 'Office',
    dimensions: { width: 5.95, depth: 7.7 },
    floorArea: 45.8,
    shortDescription: 'Spacious multi-zone timber building suited to studio work, wellness, or entertaining.',
    description:
      'With 45.8 m² of internal space across a 5.95 × 7.7 m footprint, the Avila provides distinct zones for focused work and relaxation. Large glazed openings bring natural daylight deep into the timber interior.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '70 mm (Confirm specification)',
      roof: 'Gabled timber roof',
      rooms: 3,
      terrace: true,
      shape: 'Modern',
      windows: 'Full-height architectural glazing',
      doors: 'Double-glazed sliding or French doors',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: true,
  },
  {
    id: 'alicante',
    slug: 'alicante',
    name: 'Alicante',
    category: 'Residential',
    dimensions: { width: 14.46, depth: 11.5 },
    floorArea: 110,
    shortDescription: 'Expansive residential-scale log cabin with five+ rooms and covered outdoor living.',
    description:
      'The Alicante (14.46 × 11.5 m, 110 m²) is a substantial timber residence from the Satus Baltic catalogue. Designed for year-round living or luxury holiday accommodation, it features multiple bedrooms, open-plan living, and a sheltered terrace.',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '70 mm+ / Insulated options (Confirm specification)',
      roof: 'Pitched timber roof',
      rooms: 5,
      terrace: true,
      shape: 'L-shaped',
      windows: 'Double-glazed tilt & turn windows',
      doors: 'Solid & glazed timber doors',
      timber: 'FSC-certified Nordic spruce & pine (Satus Baltic)',
    },
    featured: true,
  },
  {
    id: 'arona',
    slug: 'arona',
    name: 'Arona',
    category: 'Summerhouse',
    dimensions: { width: 5.95, depth: 6.7 },
    floorArea: 36.6,
    shortDescription: 'Bright summerhouse with sheltered terrace and classic Scandinavian proportions.',
    description:
      'Measuring 5.95 × 6.7 m (36.6 m²), the Arona bridges indoor comfort and outdoor living. Its covered terrace creates a natural transition to the garden, making it ideal for long summer evenings and weekend gatherings.',
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '44 mm / 70 mm (Confirm specification)',
      roof: 'Gabled roof with overhang',
      rooms: 3,
      terrace: true,
      shape: 'Traditional',
      windows: 'Double-glazed timber windows',
      doors: 'Glazed double doors',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: true,
  },
  {
    id: 'nordic-studio-24',
    slug: 'nordic-studio-24',
    name: 'Kemi Studio',
    category: 'Office',
    dimensions: { width: 6, depth: 4 },
    floorArea: 24,
    shortDescription: 'Dedicated garden office cabin with acoustic-friendly solid timber walls.',
    description:
      'A focused 6 × 4 m (24 m²) garden workspace designed for uninterrupted concentration. Clean modern elevations and wide glazing bring natural light without glare.',
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '44 mm / 70 mm (Confirm specification)',
      roof: 'Pent / low-pitch modern roof',
      rooms: 1,
      terrace: false,
      shape: 'Modern',
      windows: 'Floor-to-ceiling fixed & opening glazing',
      doors: 'Glazed single or double door',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: false,
  },
  {
    id: 'birch-pavilion',
    slug: 'birch-pavilion',
    name: 'Loviisa Pavilion',
    category: 'Summerhouse',
    dimensions: { width: 4.5, depth: 4.5 },
    floorArea: 20.25,
    shortDescription: 'Square garden summerhouse with wrap-around light and timeless detailing.',
    description:
      'Designed as a tranquil reading room or tea pavilion, the 4.5 × 4.5 m Loviisa sits lightly in smaller or landscaped gardens.',
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '44 mm (Confirm specification)',
      roof: 'Pyramid / apex roof',
      rooms: 1,
      terrace: false,
      shape: 'Traditional',
      windows: 'Triple-aspect casement windows',
      doors: 'Half-glazed double doors',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: false,
  },
  {
    id: 'oslo-lodge',
    slug: 'oslo-lodge',
    name: 'Vasa Lodge',
    category: 'Residential',
    dimensions: { width: 9.5, depth: 8.2 },
    floorArea: 77.9,
    shortDescription: 'Three-zone residential cabin with generous living area and covered veranda.',
    description:
      'A 77.9 m² timber lodge offering comfortable multi-room accommodation, suited to rural plots, holiday lets, or annexe living subject to UK planning.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '70 mm (Confirm specification)',
      roof: 'Gabled timber roof',
      rooms: 5,
      terrace: true,
      shape: 'L-shaped',
      windows: 'Double-glazed tilt & turn',
      doors: 'Insulated timber entrance door',
      timber: 'FSC-certified Nordic spruce & pine (Satus Baltic)',
    },
    featured: false,
  },
  {
    id: 'tamar-retreat',
    slug: 'tamar-retreat',
    name: 'Tamar Retreat',
    category: 'Garden Cabin',
    dimensions: { width: 4, depth: 3 },
    floorArea: 12,
    shortDescription: 'Intimate 12 m² timber cabin crafted for compact urban and country gardens.',
    description:
      'At 4 × 3 m (12 m²), the Tamar Retreat delivers genuine Satus Baltic joinery in a footprint that fits effortlessly into almost any garden.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1400&q=85',
    ],
    specifications: {
      wallThickness: '44 mm (Confirm specification)',
      roof: 'Apex timber roof',
      rooms: 1,
      terrace: false,
      shape: 'Traditional',
      windows: 'Double-glazed opening window',
      doors: 'Glazed double doors',
      timber: 'FSC-certified Nordic spruce (Satus Baltic)',
    },
    featured: false,
  },
];
