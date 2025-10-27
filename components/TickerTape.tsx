import React, { useState, useEffect } from 'react';
import { Ticker } from '../types';
import { fetchTickers } from '../services/tickerService';

const TickerItem: React.FC<{ ticker: Ticker }> = ({ ticker }) => {
  const isPositive = ticker.change >= 0;
  return (
    <div className="flex items-center space-x-4 mx-6 flex-shrink-0">
      <span className="font-bold text-gray-300">{ticker.symbol}</span>
      <span className="text-white">${ticker.price.toFixed(2)}</span>
      <span className={isPositive ? 'text-green-400' : 'text-red-400'}>
        {isPositive ? '▲' : '▼'} {Math.abs(ticker.change).toFixed(2)} ({ticker.changePercent.toFixed(2)}%)
      </span>
    </div>
  );
};

const TickerTape: React.FC = () => {
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getTickers = async () => {
      const tickerData = await fetchTickers();
      // Use top 10 tickers for the tape
      setTickers(tickerData.slice(0, 10));
      setIsLoading(false);
    };
    getTickers();
  }, []);

  if (isLoading) {
    return <div className="h-10 bg-gray-900 border-y border-gray-700/50" />;
  }
  
  const repeatedTickers = [...tickers, ...tickers, ...tickers]; // Repeat for seamless loop

  return (
    <div className="relative w-full h-10 bg-black overflow-hidden border-y border-gray-700/50">
      <div className="absolute top-0 left-0 h-full flex items-center ticker-track">
        {repeatedTickers.map((ticker, index) => (
          <TickerItem key={`${ticker.symbol}-${index}`} ticker={ticker} />
        ))}
      </div>
      <style>{`
        .ticker-track {
          animation: ticker-scroll 60s linear infinite;
          will-change: transform;
        }
        @keyframes ticker-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default TickerTape;