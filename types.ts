export enum Section {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  PRODUCTS = 'PRODUCTS',
  EXPERTS = 'EXPERTS',
  NEWS = 'NEWS',
  CONTACT = 'CONTACT'
}

export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  price: string;
}

export interface Expert {
  id: number;
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}