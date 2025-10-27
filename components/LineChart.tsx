import React, { useState, useRef, useMemo } from 'react';
import { DataPoint } from '../types';

interface LineChartProps {
  data: DataPoint[];
  strokeColor?: string;
  gradientColor?: string;
  yAxisLabel?: string;
  xAxisLabel?: string;
}

const LineChart: React.FC<LineChartProps> = ({ 
    data, 
    strokeColor = '#4ade80',
    gradientColor = '#4ade80',
    yAxisLabel = '',
    xAxisLabel = 'Year'
}) => {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; dataPoint: DataPoint } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  
  const viewBoxWidth = 500;
  const viewBoxHeight = 250;
  
  const uniqueId = useMemo(() => Math.random().toString(36).substr(2, 9), []);
  const clipId = `clip-${uniqueId}`;

  const { points, areaPath, padding, yAxisLabels, xAxisLabels, getCoords, chartWidth, chartHeight } = useMemo(() => {
    const padding = { top: 20, right: 20, bottom: 30, left: 50 };
    if (!data || data.length < 2) {
      return { points: '', areaPath: '', padding, yAxisLabels: [], xAxisLabels: [], getCoords: () => ({x:0, y:0}), chartWidth: 0, chartHeight: 0 };
    }
    
    const chartWidth = viewBoxWidth - padding.left - padding.right;
    const chartHeight = viewBoxHeight - padding.top - padding.bottom;
    
    const maxValue = Math.max(...data.map(p => p.value));
    const minValue = Math.min(...data.map(p => p.value)) > 0 ? 0 : Math.min(...data.map(p => p.value));
    const valueRange = maxValue - minValue === 0 ? 1 : maxValue - minValue;

    const getCoords = (point: DataPoint) => {
      const x = (point.day / data[data.length-1].day) * chartWidth + padding.left;
      const y = chartHeight - ((point.value - minValue) / valueRange) * chartHeight + padding.top;
      return { x, y };
    };

    const points = data.map(p => {
        const {x, y} = getCoords(p);
        return `${x},${y}`;
    }).join(' ');

    const firstPoint = getCoords(data[0]);
    const lastPoint = getCoords(data[data.length - 1]);

    const areaPath = `M${firstPoint.x},${chartHeight + padding.top} ` + points + ` L${lastPoint.x},${chartHeight + padding.top} Z`;
    
    const yAxisLineCount = 5;
    const yAxisLabels = Array.from({ length: yAxisLineCount + 1 }).map((_, i) => {
        const value = minValue + (valueRange / yAxisLineCount) * i;
        const y = chartHeight - ((value - minValue) / valueRange) * chartHeight + padding.top;
        return { value, y };
    });
    
    const xAxisLabels = data.filter((_, i) => data.length <= 10 || i % Math.ceil(data.length / 5) === 0 || i === data.length - 1)
      .map(p => ({ value: p.day, x: getCoords(p).x }));


    return { points, areaPath, padding, yAxisLabels, xAxisLabels, getCoords, chartWidth, chartHeight };
  }, [data]);


  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || !data || data.length < 2) return;
    const svg = svgRef.current;
    
    const CTM = svg.getScreenCTM();
    if (!CTM) return;

    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const transformedPt = pt.matrixTransform(CTM.inverse());
    const mouseX = transformedPt.x;
    
    let closestIndex = 0;
    data.forEach((_, i) => {
        if (Math.abs(getCoords(data[i]).x - mouseX) < Math.abs(getCoords(data[closestIndex]).x - mouseX)) {
            closestIndex = i;
        }
    });

    const dataPoint = data[closestIndex];
    const {x, y} = getCoords(dataPoint);
    setTooltip({ x, y, dataPoint });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };
  
  if (!data || data.length < 2) {
    return <div className="flex items-center justify-center h-full text-gray-500">Enter parameters to see projection.</div>;
  }
  
  const gradientId = `gradient-${uniqueId}`;

  return (
    <div className="relative w-full h-full">
      <svg ref={svgRef} viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full overflow-visible" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseMove}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={gradientColor} stopOpacity={0.4} />
            <stop offset="100%" stopColor={gradientColor} stopOpacity={0.05} />
          </linearGradient>
           <clipPath id={clipId}>
            <rect 
                x={padding.left} 
                y={padding.top} 
                width={chartWidth} 
                height={chartHeight} 
                className="clip-rect"
            />
          </clipPath>
        </defs>

        {/* Grid lines */}
        {yAxisLabels.map((label, i) => (
             <line 
                key={label.y} 
                x1={padding.left} y1={label.y} 
                x2={viewBoxWidth - padding.right} y2={label.y} 
                className="stroke-current text-gray-700/50 grid-line" 
                strokeWidth="0.5" 
                style={{ animationDelay: `${i * 0.05}s` }}
            />
        ))}
        
        {/* Y-Axis Labels */}
        {yAxisLabels.map((label, i) => (
             <text 
                key={label.value} 
                x={padding.left - 8} y={label.y + 4} 
                textAnchor="end" 
                className="text-[10px] fill-current text-gray-400 axis-label"
                style={{ animationDelay: `${i * 0.05}s` }}
            >
                {yAxisLabel}{label.value.toLocaleString(undefined, {notation: 'compact', maximumFractionDigits: 1})}
            </text>
        ))}

        {/* X-Axis Labels */}
        {xAxisLabels.map((label, i) => (
            <text 
                key={label.value} 
                x={label.x} y={viewBoxHeight - padding.bottom + 15} 
                textAnchor="middle" 
                className="text-[10px] fill-current text-gray-400 axis-label"
                style={{ animationDelay: `${i * 0.1}s` }}
            >
                {label.value}
            </text>
        ))}
        <text x={viewBoxWidth / 2} y={viewBoxHeight} textAnchor="middle" className="text-xs fill-current text-gray-500 axis-label" style={{ animationDelay: '0.5s' }}>{xAxisLabel}</text>

        <path d={areaPath} fill={`url(#${gradientId})`} className="chart-area pointer-events-none" clipPath={`url(#${clipId})`} />

        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          className="chart-line pointer-events-none"
        />
        
        {tooltip && (
            <>
                <line x1={tooltip.x} y1={padding.top} x2={tooltip.x} y2={viewBoxHeight - padding.bottom} stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" className="pointer-events-none" />
                <circle 
                    cx={tooltip.x} 
                    cy={tooltip.y} 
                    r="4" 
                    fill="#111827" 
                    stroke={strokeColor} 
                    strokeWidth="2" 
                    className="pointer-events-none tooltip-dot" 
                    style={{ transformOrigin: `${tooltip.x}px ${tooltip.y}px` }}
                />
            </>
        )}
      </svg>
      {tooltip && (
        <div 
          className="absolute bg-gray-900/80 backdrop-blur-sm text-white text-xs rounded-md shadow-lg p-2 pointer-events-none transition-transform duration-100 border border-gray-700"
          style={{ 
            left: `${(tooltip.x / viewBoxWidth) * 100}%`,
            top: `${(tooltip.y / viewBoxHeight) * 100}%`,
            transform: `translate(-50%, -125%)` 
          }}>
          <div className="font-bold">{xAxisLabel} {tooltip.dataPoint.day}</div>
          <div>{yAxisLabel}{tooltip.dataPoint.value.toLocaleString()}</div>
        </div>
      )}
      <style>{`
        .chart-line {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: draw-line 2s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        .chart-area {
            opacity: 0;
            animation: fade-in 1s ease-out 0.8s forwards;
        }
        .clip-rect {
            transform: scaleY(0);
            transform-origin: bottom;
            animation: grow-up 1.2s cubic-bezier(0.65, 0, 0.35, 1) 0.5s forwards;
        }
        .grid-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw-line-fast 1s ease-out forwards;
        }
        .axis-label {
           opacity: 0;
           animation: fade-in 0.5s ease-out forwards;
        }
        .tooltip-dot {
            animation: pop-in 0.2s ease-out forwards;
        }

        @keyframes draw-line { to { stroke-dashoffset: 0; } }
        @keyframes draw-line-fast { to { stroke-dashoffset: 0; } }
        @keyframes fade-in { to { opacity: 1; } }
        @keyframes grow-up { 
            from { transform: scaleY(0); }
            to { transform: scaleY(1); }
        }
        @keyframes pop-in {
            from { transform: scale(0); }
            to { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default LineChart;