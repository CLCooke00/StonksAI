
import { Ticker } from '../types';

// In a real application, you would fetch this from a service that wraps yfinance or another financial data API.
const mockTickerData: Ticker[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 172.50, change: 1.25, changePercent: 0.73 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 305.22, change: -0.89, changePercent: -0.29 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2850.78, change: 15.45, changePercent: 0.54 },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 3401.46, change: -20.11, changePercent: -0.59 },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 785.49, change: 25.67, changePercent: 3.38 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 202.68, change: 3.12, changePercent: 1.56 },
  { symbol: 'META', name: 'Meta Platforms, Inc.', price: 330.54, change: -2.78, changePercent: -0.83 },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 155.89, change: 0.45, changePercent: 0.29 },
  { symbol: 'V', name: 'Visa Inc.', price: 230.15, change: 1.01, changePercent: 0.44 },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 450.31, change: 1.12, changePercent: 0.25 },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 375.89, change: 0.98, changePercent: 0.26 },
  { symbol: 'DIA', name: 'SPDR Dow Jones ETF', price: 350.12, change: -0.55, changePercent: -0.16 },
  { symbol: 'NFLX', name: 'Netflix, Inc.', price: 429.99, change: 8.76, changePercent: 2.08 },
  { symbol: 'DIS', name: 'The Walt Disney Co.', price: 102.50, change: -1.15, changePercent: -1.11 },
];

export const fetchTickers = async (): Promise<Ticker[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTickerData);
    }, 1200);
  });
};
