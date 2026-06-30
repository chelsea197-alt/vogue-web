export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  brand: string;
}

export interface Hotspot {
  id: string;
  top: string; // e.g. "20%"
  left: string; // e.g. "45%"
  product: Product;
}

export interface StoryCircle {
  id: string;
  title: string;
  image: string;
  isActive?: boolean;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  summary: string;
  image: string;
  date?: string;
  author?: string;
  paragraphs?: string[];
  quote?: string;
  quoteAuthor?: string;
  quoteImage?: string;
  hasArticleView: boolean; // True if it has a full scroll-to-reveal article page like "The New Minimal"
  products?: Product[]; // For shop the look drawer
}

export interface CartItem {
  product: Product;
  quantity: number;
}
