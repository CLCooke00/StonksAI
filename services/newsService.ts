
import { NewsArticle } from '../types';

// In a real application, you would fetch this from a news API like NewsAPI.org or Alpha Vantage.
const mockNewsData: NewsArticle[] = [
  {
    id: '1',
    title: 'Global Markets Rally as Inflation Fears Subside',
    source: 'Financial Times',
    publishedAt: '2 hours ago',
    imageUrl: 'https://picsum.photos/seed/news1/400/200',
    url: '#',
  },
  {
    id: '2',
    title: 'Tech Giants Unveil New AI Initiatives, Pushing Stocks Higher',
    source: 'Reuters',
    publishedAt: '3 hours ago',
    imageUrl: 'https://picsum.photos/seed/news2/400/200',
    url: '#',
  },
  {
    id: '3',
    title: 'Federal Reserve Holds Interest Rates Steady, Cites Economic Resilience',
    source: 'Bloomberg',
    publishedAt: '5 hours ago',
    imageUrl: 'https://picsum.photos/seed/news3/400/200',
    url: '#',
  },
  {
    id: '4',
    title: 'Oil Prices Fluctuate Amidst Geopolitical Tensions',
    source: 'Wall Street Journal',
    publishedAt: '8 hours ago',
    imageUrl: 'https://picsum.photos/seed/news4/400/200',
    url: '#',
  },
  {
    id: '5',
    title: 'The Rise of Green Energy Stocks: A Look into the Future',
    source: 'MarketWatch',
    publishedAt: '1 day ago',
    imageUrl: 'https://picsum.photos/seed/news5/400/200',
    url: '#',
  },
    {
    id: '6',
    title: 'Cryptocurrency Regulation: What Investors Need to Know',
    source: 'CoinDesk',
    publishedAt: '1 day ago',
    imageUrl: 'https://picsum.photos/seed/news6/400/200',
    url: '#',
  },
  {
    id: '7',
    title: 'Emerging Markets Show Strong Growth Potential for Q4',
    source: 'The Economist',
    publishedAt: '2 days ago',
    imageUrl: 'https://picsum.photos/seed/news7/400/200',
    url: '#',
  },
];

export const fetchNews = async (): Promise<NewsArticle[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockNewsData);
    }, 1000);
  });
};
