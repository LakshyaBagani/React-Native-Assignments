import type { Category } from '@/types/category';

// Temporary (Assignment 9): Home now loads categories from Supabase, but the
// category screen still reads these local records. Their ids match the rows
// seeded in the local Supabase test project, so tapping a live category opens
// the right local shelf. Assignment 10 deletes this file.

export const categories: Category[] = [
  { id: '21', name: 'Stationery', image: 'stationery' },
  { id: '22', name: 'Study snacks', image: 'snacks' },
  { id: '23', name: 'Study gear', image: 'study-gear' },
  { id: '24', name: 'Drinkware', image: 'drinkware' },
  { id: '25', name: 'Room essentials', image: 'room-essentials' },
];
