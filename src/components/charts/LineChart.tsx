'use client';

import React from 'react';

interface LineChartProps {
  data: Array<{
    name: string;
    value: number;
    average?: number;
  }>;
  xKey?: string;
  yKey?: string;
  color?: string;
  height?: number;
  showGrid?: boolean;
  showPoints?: boolean;
}

const LineChart: React.FC<LineChartProps> = ({
  data,
  xKey = 'name',
  yKey = 'value',
  color = '#F59E0B',
  height = 300,
  showGrid = true,
  showPoints = true,
}) => {
  if (!data || data.length === 0) {
    return (
      <div 
        className="flex items-center justify-center text-gray-500"
        style={{ height }}
      >
        No data available
      </div>
    );
  }

  const maxValue = Math.max(...data.map(item => item[yKey]));
  const minValue = Math.min(...data.map(item => item[yKey]));
  const chartHeight = height - 50;
  const chartWidth = Math.max(400, data.length * 60);
  const pointRadius = 6;

  // Calculate points for the line
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * (chartWidth - 100) + 50;
    const y = chartHeight - ((item[yKey] - minValue) / (maxValue - minValue || 1)) * (chartHeight - 40);
    return { x, y, item };
  });

  // Create SVG path for the line
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x},${point.y}`
  ).join(' ');

  return (
    <div className="w-full">
      <div style={{ height, overflowX: 'auto' }}>
        <div style={{ minWidth: chartWidth, position: 'relative' }}>
          {/* Grid */}
          {showGrid && (
            <div className="absolute inset-0">
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                <div
                  key={ratio}
                  className="absolute border-t border-gray-700 w-full"
                  style={{
                    top: `${ratio * 100}%`,
                  }}
                >
                  <div className="absolute right-0 -mt-3 text-xs text-gray-500">
                    {Math.round(minValue + (maxValue - minValue) * (1 - ratio)).toLocaleString()}
                  </div>
                </div>
              ))}
              
              {/* Vertical grid lines */}
              {data.map((_, index) => (
                <div
                  key={index}
                  className="absolute border-l border-gray-700 h-full"
                  style={{
                    left: `${(index / (data.length - 1)) * 100}%`,
                    opacity: 0.3,
                  }}
                />
              ))}
            </div>
          )}

          {/* SVG for the line chart */}
          <svg 
            width={chartWidth} 
            height={chartHeight}
            className="relative"
          >
            {/* Gradient for area under line */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Area under line */}
            <path
              d={`${pathData} L ${points[points.length - 1].x},${chartHeight} L ${points[0].x},${chartHeight} Z`}
              fill="url(#lineGradient)"
            />

            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Points */}
            {showPoints && points.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={pointRadius}
                  fill="white"
                  stroke={color}
                  strokeWidth="2"
                  className="cursor-pointer hover:r-3 transition-all"
                />
                {/* Tooltip */}
                <title>
                  {point.item[xKey]}: {point.item[yKey].toLocaleString()}
                  {point.item.average && ` (Avg: ${point.item.average.toLocaleString()})`}
                </title>
              </g>
            ))}
          </svg>

          {/* X-axis Labels */}
          <div className="flex justify-between mt-4">
            {data.map((item, index) => (
              <div
                key={index}
                className="text-xs text-gray-400 text-center"
                style={{
                  width: `${100 / data.length}%`,
                }}
              >
                <div className="truncate px-1">{item[xKey]}</div>
                {showPoints && (
                  <div className="mt-1 text-yellow-500 font-semibold">
                    {item[yKey].toLocaleString()}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Y-axis Label */}
          <div className="absolute -left-10 top-1/2 transform -translate-y-1/2 -rotate-90 text-xs text-gray-400">
            Value
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center mt-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5" style={{ backgroundColor: color }} />
            <span className="text-sm text-gray-300">Trend Line</span>
          </div>
          {showPoints && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: color }} />
              <span className="text-sm text-gray-300">Data Points</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LineChart;