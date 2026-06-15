export type Product = {
  id: string;
  title: string;
  price: string;
  city: string;
  condition: string;
  accentColor: string;
};

export const products: Product[] = [
  {
    id: 'bike-velo-ville',
    title: 'Velo de ville',
    price: '850 DH',
    city: 'Casablanca',
    condition: 'Bon etat',
    accentColor: '#DBEAFE',
  },
  {
    id: 'phone-iphone-11',
    title: 'iPhone 11',
    price: '2 800 DH',
    city: 'Rabat',
    condition: 'Comme neuf',
    accentColor: '#DCFCE7',
  },
  {
    id: 'desk-bureau-bois',
    title: 'Bureau en bois',
    price: '600 DH',
    city: 'Marrakech',
    condition: 'Bon etat',
    accentColor: '#FEF3C7',
  },
  {
    id: 'headphones-casque',
    title: 'Casque audio',
    price: '320 DH',
    city: 'Tanger',
    condition: 'Correct',
    accentColor: '#FCE7F3',
  },
];
