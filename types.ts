export enum Tab {
  News = 'news',
  Forum = 'forum',
  Simulator = 'simulator',
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  url: string;
}

export interface ForumPost {
  id: string;
  author: string;
  authorHandle: string;
  avatarUrl: string;
  createdAt: string;
  title: string;
  content: string;
  upvotes: number;
  commentsCount: number;
  tags?: string[];
}

export interface Ticker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface PortfolioItem {
  symbol: string;
  name: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
}

export interface DataPoint {
  day: number;
  value: number;
}

export enum OptionsStrategy {
  LongCall = 'Long Call',
  CoveredCall = 'Covered Call',
  // Future strategies can be added here
  // LongPut = 'Long Put',
  // CashSecuredPut = 'Cash Secured Put',
}

export interface OptionsDataPoint {
  price: number;
  profit: number;
}