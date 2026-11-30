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
    categoryId: 'stationery',
    name: 'Lecture Notebook',
    price: 129,
    quantity: '160 ruled pages',
    image: 'lecture-notebook',
  },
  {
    id: 'graph-notebook',
    categoryId: 'stationery',
    name: 'Grid Notebook',
    price: 149,
    quantity: '120 graph pages',
    image: 'graph-notebook',
  },
  {
    id: 'pencil-set',
    categoryId: 'stationery',
    name: 'Colour Pencil Set',
    price: 89,
    quantity: '6 pencils',
    image: 'pencil-set',
  },
  {
    id: 'sticky-notes',
    categoryId: 'stationery',
    name: 'Sticky Note Pad',
    price: 49,
    quantity: '80 sheets',
    image: 'sticky-notes',
  },
  {
    id: 'almonds',
    categoryId: 'snacks',
    name: 'Roasted Almonds',
    price: 79,
    quantity: '45 g pouch',
    image: 'almonds',
  },
  {
    id: 'dark-chocolate',
    categoryId: 'snacks',
    name: 'Dark Chocolate Squares',
    price: 65,
    quantity: '40 g pack',
    image: 'dark-chocolate',
  },
  {
    id: 'headphones',
    categoryId: 'study-gear',
    name: 'Over-Ear Headphones',
    price: 1299,
    quantity: '1 pair',
    image: 'headphones',
  },
  {
    id: 'wireless-mouse',
    categoryId: 'study-gear',
    name: 'Compact Wireless Mouse',
    price: 499,
    quantity: '1 mouse',
    image: 'wireless-mouse',
  },
  {
    id: 'water-bottle',
    categoryId: 'drinkware',
    name: 'Steel Water Bottle',
    price: 479,
    quantity: '650 ml',
    image: 'water-bottle',
  },
  {
    id: 'travel-mug',
    categoryId: 'drinkware',
    name: 'Steel Travel Mug',
    price: 599,
    quantity: '350 ml',
    image: 'travel-mug',
  },
];
