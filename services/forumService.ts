
import { ForumPost } from '../types';

const mockForumData: ForumPost[] = [
  {
    id: 'post1',
    author: 'CryptoKing',
    authorHandle: '@eth_hodler',
    avatarUrl: 'https://i.pravatar.cc/48?u=post1',
    createdAt: '2h ago',
    title: 'Is NVDA the next trillion-dollar company?',
    content: 'With the recent surge in AI development, NVIDIA seems unstoppable. Their chips are powering the revolution. What are your price targets for the end of the year? I\'m thinking we see $300 before 2025.',
    upvotes: 128,
    commentsCount: 42,
    tags: ['AI', 'NVDA', 'Investing'],
  },
  {
    id: 'post2',
    author: 'ValueInvestor',
    authorHandle: '@graham_disciple',
    avatarUrl: 'https://i.pravatar.cc/48?u=post2',
    createdAt: '5h ago',
    title: 'Undervalued Dividend Stocks to Watch',
    content: 'Everyone is chasing tech growth, but there are some solid dividend-paying companies trading at a discount right now. Thinking about utilities and consumer staples. What gems have you found?',
    upvotes: 76,
    commentsCount: 19,
    tags: ['Dividends', 'Value'],
  },
  {
    id: 'post3',
    author: 'SwingTraderSarah',
    authorHandle: '@chart_master',
    avatarUrl: 'https://i.pravatar.cc/48?u=post3',
    createdAt: '1d ago',
    title: 'Technical Analysis on SPY - Bull Flag Forming?',
    content: 'Looking at the daily chart for SPY, I see a classic bull flag pattern. If it breaks out above the upper trendline, we could see a quick move to new all-time highs. RSI is not overbought yet. Thoughts?',
    upvotes: 210,
    commentsCount: 88,
    tags: ['TA', 'Charts', 'SPY'],
  },
  {
    id: 'post4',
    author: 'OptionsPlayer',
    authorHandle: '@yolo_calls',
    avatarUrl: 'https://i.pravatar.cc/48?u=post4',
    createdAt: '2d ago',
    title: 'TSLA weekly calls for earnings',
    content: 'Earnings are next week for Tesla. Volatility is high. I\'m loading up on some slightly out-of-the-money weekly calls. This thing is going to the moon or crashing hard. No in-between!',
    upvotes: 45,
    commentsCount: 67,
    tags: ['Options', 'TSLA', 'Earnings'],
  },
];

export const fetchForumPosts = async (): Promise<ForumPost[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockForumData);
    }, 800);
  });
};