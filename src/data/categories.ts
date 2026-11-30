export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'stationery' },
  { id: 'snacks', name: 'Study snacks', image: 'snacks' },
  { id: 'study-gear', name: 'Study gear', image: 'study-gear' },
  { id: 'drinkware', name: 'Drinkware', image: 'drinkware' },
  { id: 'room-essentials', name: 'Room essentials', image: 'room-essentials' },
];
