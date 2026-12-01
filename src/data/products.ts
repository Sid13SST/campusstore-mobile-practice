// Product model. categoryId must match a Category.id from categories.ts.
// price is a plain number; the ₹ sign is added only in the UI.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Spiral Notebook A4 Ruled',
    price: 249,
    quantity: 'Pack of 5, 180 pages each',
    image: 'https://placehold.co/300x300/1E3A5F/F5B700/png?text=Notebook',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Blue Gel Pen Set',
    price: 120,
    quantity: '10 pens',
    image: 'https://placehold.co/300x300/1E3A5F/F5B700/png?text=Gel+Pens',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Pastel Highlighters',
    price: 95,
    quantity: '6 colours',
    image: 'https://placehold.co/300x300/1E3A5F/F5B700/png?text=Highlighters',
  },

  // Hostel Snacks
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Roasted Masala Peanuts',
    price: 60,
    quantity: '200 g',
    image: 'https://placehold.co/300x300/B45309/FFFFFF/png?text=Peanuts',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Oats and Honey Cookies',
    price: 45,
    quantity: '150 g',
    image: 'https://placehold.co/300x300/B45309/FFFFFF/png?text=Cookies',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Late-Night Instant Noodle Cups',
    price: 160,
    quantity: '4 cups',
    image: 'https://placehold.co/300x300/B45309/FFFFFF/png?text=Noodles',
  },

  // Study Gear
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 899,
    quantity: '1 unit',
    image: 'https://placehold.co/300x300/0F766E/FFFFFF/png?text=Calculator',
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Foldable LED Desk Lamp',
    price: 749,
    quantity: '1 unit, USB powered',
    image: 'https://placehold.co/300x300/0F766E/FFFFFF/png?text=Desk+Lamp',
  },
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'A4 Clip Folders',
    price: 150,
    quantity: 'Pack of 3',
    image: 'https://placehold.co/300x300/0F766E/FFFFFF/png?text=Folders',
  },

  // Bottles & Flasks
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Steel Water Bottle',
    price: 399,
    quantity: '1 litre',
    image: 'https://placehold.co/300x300/1D4ED8/FFFFFF/png?text=Bottle',
  },
  {
    id: 'p11',
    categoryId: 'bottles',
    name: 'Insulated Coffee Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://placehold.co/300x300/1D4ED8/FFFFFF/png?text=Flask',
  },

  // Room Essentials
  {
    id: 'p12',
    categoryId: 'room-essentials',
    name: 'Extension Board with 4 Sockets',
    price: 449,
    quantity: '1.5 m cable',
    image: 'https://placehold.co/300x300/7C3AED/FFFFFF/png?text=Extension',
  },
  {
    id: 'p13',
    categoryId: 'room-essentials',
    name: 'Plastic Hanger Set',
    price: 199,
    quantity: '12 hangers',
    image: 'https://placehold.co/300x300/7C3AED/FFFFFF/png?text=Hangers',
  },
  {
    id: 'p14',
    categoryId: 'room-essentials',
    name: 'Desk Organiser Tray',
    price: 299,
    quantity: '1 unit, 5 slots',
    image: 'https://placehold.co/300x300/7C3AED/FFFFFF/png?text=Organiser',
  },

  // Lab Gear has no products yet on purpose (see README: empty category test).
];
