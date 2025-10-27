import React from 'react';
import { PortfolioItem } from '../types';

interface PortfolioRowProps {
  item: PortfolioItem;
  index: number;
}

const PortfolioRow: React.FC<PortfolioRowProps> = ({ item, index }) => {
  const currentValue = item.quantity * item.currentPrice;
  const purchaseValue = item.quantity * item.purchasePrice;
  const gainLoss = currentValue - purchaseValue;
  const isPositive = gainLoss >= 0;

  return (
    <div
      className="flex items-center justify-between p-3"
      style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`, opacity: 0 }}
    >
      <div className="flex-1">
        <p className="font-bold text-md text-gray-100">{item.symbol}</p>
        <p className="text-xs text-gray-400 truncate w-32">{item.name}</p>
      </div>
      <div className="flex-1 text-center">
        <p className="font-semibold text-sm text-gray-200">{item.quantity} shares</p>
        <p className="text-xs text-gray-500">@{item.currentPrice.toFixed(2)}</p>
      </div>
      <div className="flex-1 text-right">
        <p className="font-bold text-md text-gray-100">${currentValue.toFixed(2)}</p>
        <p className={`text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {`${gainLoss >= 0 ? '+' : '-'}$${Math.abs(gainLoss).toFixed(2)}`}
        </p>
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

export default PortfolioRow;