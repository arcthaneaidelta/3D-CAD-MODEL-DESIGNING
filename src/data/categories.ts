import type { CabinCategory } from './products';

export interface CategoryInfo {
  id: string;
  title: string;
  filterValue: CabinCategory;
  description: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'garden-cabins',
    title: 'Garden Cabins',
    filterValue: 'Garden Cabin',
    description: 'Versatile timber spaces for hobbies, guests, and quiet everyday retreats.',
    image:
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'garden-offices',
    title: 'Garden Offices',
    filterValue: 'Office',
    description: 'Calm, light-filled workspaces separated from the rhythm of the main house.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'summerhouses',
    title: 'Summerhouses',
    filterValue: 'Summerhouse',
    description: 'Bright pavilions and terraced cabins designed for long afternoons outdoors.',
    image:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'residential-cabins',
    title: 'Residential Cabins',
    filterValue: 'Residential',
    description: 'Substantial multi-room timber buildings for annexes, lodges, and rural living.',
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
  },
];
