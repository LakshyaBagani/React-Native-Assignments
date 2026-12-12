// Temporary (Assignment 9): categoryId values match the seeded Supabase category ids.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'lecture-notebook',
    categoryId: '21',
    name: 'Lecture Notebook',
    price: 129,
    quantity: '160 ruled pages',
    image: 'lecture-notebook',
  },
  {
    id: 'graph-notebook',
    categoryId: '21',
    name: 'Grid Notebook',
    price: 149,
    quantity: '120 graph pages',
    image: 'graph-notebook',
  },
  {
    id: 'pencil-set',
    categoryId: '21',
    name: 'Colour Pencil Set',
    price: 89,
    quantity: '6 pencils',
    image: 'pencil-set',
  },
  {
    id: 'sticky-notes',
    categoryId: '21',
    name: 'Sticky Note Pad',
    price: 49,
    quantity: '80 sheets',
    image: 'sticky-notes',
  },
  {
    id: 'almonds',
    categoryId: '22',
    name: 'Roasted Almonds',
    price: 79,
    quantity: '45 g pouch',
    image: 'almonds',
  },
  {
    id: 'dark-chocolate',
    categoryId: '22',
    name: 'Dark Chocolate Squares',
    price: 65,
    quantity: '40 g pack',
    image: 'dark-chocolate',
  },
  {
    id: 'headphones',
    categoryId: '23',
    name: 'Over-Ear Headphones',
    price: 1299,
    quantity: '1 pair',
    image: 'headphones',
  },
  {
    id: 'wireless-mouse',
    categoryId: '23',
    name: 'Compact Wireless Mouse',
    price: 499,
    quantity: '1 mouse',
    image: 'wireless-mouse',
  },
  {
    id: 'water-bottle',
    categoryId: '24',
    name: 'Steel Water Bottle',
    price: 479,
    quantity: '650 ml',
    image: 'water-bottle',
  },
  {
    id: 'travel-mug',
    categoryId: '24',
    name: 'Steel Travel Mug',
    price: 599,
    quantity: '350 ml',
    image: 'travel-mug',
  },
];
