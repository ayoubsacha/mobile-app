export type Product = {
  id: string;
  title: string;
  price: string;
  city: string;
  condition: string;
  image: number;
};

export const products: Product[] = [
  {
    id: 'bike-velo-ville',
    title: 'Velo de ville',
    price: '850 DH',
    city: 'Casablanca',
    condition: 'Bon etat',
    image: require('@/assets/images/products/velo-ville.png'),
  },
  {
    id: 'phone-iphone-11',
    title: 'iPhone 11',
    price: '2 800 DH',
    city: 'Rabat',
    condition: 'Comme neuf',
    image: require('@/assets/images/products/smartphone.png'),
  },
  {
    id: 'desk-bureau-bois',
    title: 'Bureau en bois',
    price: '600 DH',
    city: 'Marrakech',
    condition: 'Bon etat',
    image: require('@/assets/images/products/bureau-bois.png'),
  },
  {
    id: 'headphones-casque',
    title: 'Casque audio',
    price: '320 DH',
    city: 'Tanger',
    condition: 'Correct',
    image: require('@/assets/images/products/casque-audio.png'),
  },
  {
    id: 'sneakers-baskets',
    title: 'Baskets blanches',
    price: '450 DH',
    city: 'Agadir',
    condition: 'Comme neuf',
    image: require('@/assets/images/products/baskets-blanches.png'),
  },
  {
    id: 'coffee-machine',
    title: 'Machine a cafe',
    price: '720 DH',
    city: 'Fes',
    condition: 'Bon etat',
    image: require('@/assets/images/products/machine-cafe.png'),
  },
  {
    id: 'lamp-table',
    title: 'Lampe de table',
    price: '180 DH',
    city: 'Kenitra',
    condition: 'Correct',
    image: require('@/assets/images/products/lampe-table.png'),
  },
  {
    id: 'backpack-travel',
    title: 'Sac de voyage',
    price: '390 DH',
    city: 'Oujda',
    condition: 'Bon etat',
    image: require('@/assets/images/products/sac-voyage.png'),
  },
];
