
import React from 'react';
import { Ticker } from '../types';

interface TickerRowProps {
  ticker: Ticker;
  index: number;
}

const TickerRow: React.FC<TickerRowProps> = ({ ticker, index }) => {
  const isPositive = ticker.change >= 0;
  
  return (
    <div 
      className="flex items-center justify-between p-4 border-b border-gray-800/50"
      style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`, opacity: 0 }}
    >
      <div className="flex flex-col">
        <span className="font-bold text-lg text-gray-100">{ticker.symbol}</span>
        <span className="text-sm text-gray-400 truncate w-32">{ticker.name}</span>
      </div>
      <div className="text-right">
        <span className="font-semibold text-lg text-gray-100">${ticker.price.toFixed(2)}</span>
      </div>
      <div className={`w-28 text-right px-3 py-2 rounded-md ${isPositive ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
        <span className={`font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{ticker.change.toFixed(2)}
        </span>
        <span className={`ml-2 text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          ({isPositive ? '+' : ''}{ticker.changePercent.toFixed(2)}%)
        </span>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default TickerRow;