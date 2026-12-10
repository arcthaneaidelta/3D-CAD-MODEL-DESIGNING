export type GalleryCategory =
  | 'All'
  | 'Garden Cabins'
  | 'Offices'
  | 'Summerhouses'
  | 'Interiors'
  | 'Timber Details';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  caption: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Garden Cabins',
  'Offices',
  'Summerhouses',
  'Interiors',
  'Timber Details',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Morning Light on Nordic Spruce',
    category: 'Garden Cabins',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
    caption: 'Architectural timber cabin nestled in a mature woodland garden.',
  },
  {
    id: 'gal-2',
    title: 'Focused Garden Studio',
    category: 'Offices',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    caption: 'Floor-to-ceiling glazing brings natural daylight into a quiet workspace.',
  },
  {
    id: 'gal-3',
    title: 'Sheltered Summer Terrace',
    category: 'Summerhouses',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80',
    caption: 'Covered veranda extending the living space into the garden.',
  },
  {
    id: 'gal-4',
    title: 'Warm Timber Interior',
    category: 'Interiors',
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80',
    caption: 'Calm, minimalist interior finished in natural Nordic spruce.',
  },
  {
    id: 'gal-5',
    title: 'Precision Corner Joinery',
    category: 'Timber Details',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
    caption: 'Interlocking log profiles machined for weather-tight durability.',
  },
  {
    id: 'gal-6',
    title: 'Residential Timber Lodge',
    category: 'Garden Cabins',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
    caption: 'Substantial multi-room cabin suited to rural plots.',
  },
  {
    id: 'gal-7',
    title: 'Dusk Garden Pavilion',
    category: 'Summerhouses',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    caption: 'Warm interior lighting glowing against evening foliage.',
  },
  {
    id: 'gal-8',
    title: 'Countryside Retreat',
    category: 'Offices',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    caption: 'A quiet architectural presence surrounded by British greenery.',
  },
];
