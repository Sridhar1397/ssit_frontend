export interface Product {
  id: number;
  title: string;
  price: number;
  currencySymbol: string;
  image: string;
  rating: number;
  sku?: string;
  productType: 'simple' | 'external' | 'grouped';
  isOnSale?: boolean;
  saleBadge?: string;
  featuredBadge?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  commentCount: number;
  slug: string;
}

export interface Testimonial {
  id: number;
  name: string;
  content: string;
  image: string;
  link?: string;
}

export interface Slide {
  id: number;
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  className?: string;
}

export interface MenuItem {
  id: string;
  label: string;
  url: string;
  icon?: string;
  children?: MenuItem[];
  image?: {
    url: string;
    position?: string;
    height?: number;
  };
}

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}