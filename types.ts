
export interface Product {
  id: string;
  name: string;
  category: 'Necklace' | 'Ring' | 'Bracelet' | 'Earrings';
  price: number;
  description: string;
  image: string;
  material: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export enum AppRoute {
  Home = 'home',
  Catalog = 'catalog',
  Product = 'product',
  About = 'about',
  Stylist = 'stylist'
}
