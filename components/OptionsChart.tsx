import React, { useMemo } from 'react';
import { OptionsDataPoint } from '../types';

interface OptionsChartProps {
  data: OptionsDataPoint[];
  strikePrice: number;
  strokeColor?: string;
}

const OptionsChart: React.FC<OptionsChartProps> = ({ 
    data, 
    strikePrice,
    strokeColor = '#4ade80',
}) => {
  const viewBoxWidth = 500;
  const viewBoxHeight = 250;

  const { points, padding, yAxisLabels, xAxisLabels, zeroLineY, strikeX } = useMemo(() => {
    const padding = { top: 20, right: 20, bottom: 30, left: 50 };
    if (!data || data.length < 2) {
      return { points: '', padding, yAxisLabels: [], xAxisLabels: [], zeroLineY: 0, strikeX: 0 };
    }
    
    const chartWidth = viewBoxWidth - padding.left - padding.right;
    const chartHeight = viewBoxHeight - padding.top - padding.bottom;
    
    const maxProfit = Math.max(...data.map(p => p.profit), 0);
    const minProfit = Math.min(...data.map(p => p.profit), 0);
    const profitRange = maxProfit - minProfit === 0 ? 1 : maxProfit - minProfit;
    
    const maxPrice = Math.max(...data.map(p => p.price));
    const minPrice = Math.min(...data.map(p => p.price));
    const priceRange = maxPrice - minPrice === 0 ? 1 : maxPrice - minPrice;

    const getCoords = (point: OptionsDataPoint) => {
      const x = ((point.price - minPrice) / priceRange) * chartWidth + padding.left;
      const y = chartHeight - ((point.profit - minProfit) / profitRange) * chartHeight + padding.top;
      return { x, y };
    };

    const points = data.map(p => {
        const {x, y} = getCoords(p);
        return `${x},${y}`;
    }).join(' ');

    const yAxisLineCount = 4;
    const yAxisLabels = Array.from({ length: yAxisLineCount + 1 }).map((_, i) => {
        const value = minProfit + (profitRange / yAxisLineCount) * i;
        const y = chartHeight - ((value - minProfit) / profitRange) * chartHeight + padding.top;
        return { value, y };
    });
    
    const relevantPrices = [minPrice, strikePrice, maxPrice];
    const xAxisLabels = [...new Set(relevantPrices.map(p => parseFloat(p.toFixed(0))))]
      .sort((a,b) => a-b)
      .map(price => ({ value: price, x: ((price - minPrice) / priceRange) * chartWidth + padding.left }));

    const zeroLineY = chartHeight - ((0 - minProfit) / profitRange) * chartHeight + padding.top;
    const strikeX = ((strikePrice - minPrice) / priceRange) * chartWidth + padding.left;


    return { points, padding, yAxisLabels, xAxisLabels, zeroLineY, strikeX };
  }, [data, strikePrice]);
  
  if (!data || data.length < 2) {
    return <div className="flex items-center justify-center h-full text-gray-500">Enter parameters to see P/L.</div>;
  }
  
  return (
    <div className="relative w-full h-full">
      <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full overflow-visible">
        {/* Zero Profit Line */}
        <line x1={padding.left} y1={zeroLineY} x2={viewBoxWidth - padding.right} y2={zeroLineY} className="stroke-current text-gray-500 axis-line" strokeWidth="1" />
        
        {/* Strike Price Line */}
         <line 
            x1={strikeX} y1={padding.top} x2={strikeX} y2={viewBoxHeight - padding.bottom} 
            className="stroke-current text-gray-600 strike-line" 
            strokeWidth="1" 
            strokeDasharray="3 3" 
            style={{ transformOrigin: 'top' }}
        />

        {/* Y-Axis Labels (Profit/Loss) */}
        {yAxisLabels.map((label, i) => (
             <text 
                key={label.value} 
                x={padding.left - 8} y={label.y + 4} 
                textAnchor="end" 
                className="text-[10px] fill-current text-gray-400 axis-label"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
                ${label.value.toLocaleString(undefined, {notation: 'compact', maximumFractionDigits: 0})}
            </text>
        ))}

        {/* X-Axis Labels (Stock Price) */}
        {xAxisLabels.map((label, i) => (
            <text 
                key={label.value} 
                x={label.x} y={viewBoxHeight - padding.bottom + 15} 
                textAnchor="middle" 
                className="text-[10px] fill-current text-gray-400 font-semibold axis-label"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
                ${label.value} {label.value === strikePrice ? '(Strike)' : ''}
            </text>
        ))}
        <text 
            x={viewBoxWidth / 2} y={viewBoxHeight} 
            textAnchor="middle" 
            className="text-xs fill-current text-gray-500 axis-label"
            style={{ animationDelay: '0.5s' }}
        >
            Stock Price at Expiration
        </text>

        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          className="chart-line"
        />
      </svg>
      <style>{`
        .chart-line {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: draw-line 2s cubic-bezier(0.65, 0, 0.35, 1) 0.5s forwards;
        }
        .axis-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw-axis 1s ease-out forwards;
        }
        .strike-line {
            transform: scaleY(0);
            animation: grow-down 0.8s ease-out 0.5s forwards;
        }
        .axis-label {
            opacity: 0;
            animation: fade-in 0.5s ease-out forwards;
        }
        @keyframes draw-line { to { stroke-dashoffset: 0; } }
        @keyframes draw-axis { to { stroke-dashoffset: 0; } }
        @keyframes grow-down { to { transform: scaleY(1); } }
        @keyframes fade-in { to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default OptionsChart;