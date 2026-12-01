// Category model: every category card on Home is built from this array.
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://placehold.co/400x300/1E3A5F/F5B700/png?text=Stationery',
  },
  {
    id: 'snacks',
    name: 'Hostel Snacks',
    image: 'https://placehold.co/400x300/B45309/FFFFFF/png?text=Snacks',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://placehold.co/400x300/0F766E/FFFFFF/png?text=Study+Gear',
  },
  {
    id: 'bottles',
    name: 'Bottles & Flasks',
    image: 'https://placehold.co/400x300/1D4ED8/FFFFFF/png?text=Bottles',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://placehold.co/400x300/7C3AED/FFFFFF/png?text=Room+Essentials',
  },
  {
    id: 'lab-gear',
    name: 'Lab Gear',
    image: 'https://placehold.co/400x300/BE123C/FFFFFF/png?text=Lab+Gear',
  },
];
