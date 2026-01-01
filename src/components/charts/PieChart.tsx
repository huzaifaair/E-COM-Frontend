'use client';

import React, { useState } from 'react';

interface PieChartProps {
  data: Array<{
    name: string;
    value: number;
    color?: string;
  }>;
  dataKey?: string;
  nameKey?: string;
  height?: number;
  innerRadius?: number;
  showLabels?: boolean;
  showTooltip?: boolean;
}

const PieChart: React.FC<PieChartProps> = ({
  data,
  dataKey = 'value',
  nameKey = 'name',
  height = 300,
  innerRadius = 0,
  showLabels = true,
  showTooltip = true,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

  const total = data.reduce((sum, item) => sum + item[dataKey], 0);
  const centerX = height / 2;
  const centerY = height / 2;
  const outerRadius = Math.min(centerX, centerY) - 20;
  const effectiveInnerRadius = innerRadius * outerRadius;

  // Calculate slices
  let currentAngle = 0;
  const slices = data.map((item, index) => {
    const value = item[dataKey];
    const percentage = (value / total) * 100;
    const angle = (value / total) * 360;
    
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    // Convert angles to radians
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    // Calculate points for the slice
    const x1 = centerX + outerRadius * Math.cos(startRad);
    const y1 = centerY + outerRadius * Math.sin(startRad);
    const x2 = centerX + outerRadius * Math.cos(endRad);
    const y2 = centerY + outerRadius * Math.sin(endRad);

    const xInner1 = centerX + effectiveInnerRadius * Math.cos(startRad);
    const yInner1 = centerY + effectiveInnerRadius * Math.sin(startRad);
    const xInner2 = centerX + effectiveInnerRadius * Math.cos(endRad);
    const yInner2 = centerY + effectiveInnerRadius * Math.sin(endRad);

    // Create SVG path for the slice
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    const pathData = [
      `M ${xInner1} ${yInner1}`,
      `L ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${xInner2} ${yInner2}`,
      `A ${effectiveInnerRadius} ${effectiveInnerRadius} 0 ${largeArcFlag} 0 ${xInner1} ${yInner1}`,
      'Z'
    ].join(' ');

    // Calculate label position (middle of the slice)
    const midAngle = startAngle + angle / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const labelRadius = outerRadius * 0.7;
    const labelX = centerX + labelRadius * Math.cos(midRad);
    const labelY = centerY + labelRadius * Math.sin(midRad);

    return {
      ...item,
      pathData,
      percentage,
      angle,
      startAngle,
      endAngle,
      labelX,
      labelY,
      midAngle,
      index,
      color: item.color || getDefaultColor(index),
    };
  });

  function getDefaultColor(index: number) {
    const colors = [
      '#F59E0B', // Yellow-500
      '#D97706', // Yellow-600
      '#B45309', // Yellow-700
      '#92400E', // Yellow-800
      '#78350F', // Yellow-900
      '#DC2626', // Red-600
      '#059669', // Emerald-600
      '#2563EB', // Blue-600
      '#7C3AED', // Violet-600
      '#DB2777', // Pink-600
    ];
    return colors[index % colors.length];
  }

  return (
    <div className="relative" style={{ height }}>
      <svg 
        width={height} 
        height={height}
        className="mx-auto"
      >
        {/* Defs for gradients */}
        <defs>
          {slices.map((slice) => (
            <radialGradient 
              key={slice.index} 
              id={`gradient-${slice.index}`}
              cx="50%" 
              cy="50%" 
              r="50%"
            >
              <stop offset="0%" stopColor={slice.color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={slice.color} stopOpacity="0.6" />
            </radialGradient>
          ))}
        </defs>

        {/* Slices */}
        {slices.map((slice) => (
          <g key={slice.index}>
            <path
              d={slice.pathData}
              fill={`url(#gradient-${slice.index})`}
              stroke="#1F2937"
              strokeWidth="1"
              className="transition-all duration-200 cursor-pointer"
              style={{
                opacity: hoveredIndex === null || hoveredIndex === slice.index ? 1 : 0.7,
                transform: hoveredIndex === slice.index ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: 'center',
              }}
              onMouseEnter={() => setHoveredIndex(slice.index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          </g>
        ))}

        {/* Center circle for donut chart */}
        {innerRadius > 0 && (
          <circle
            cx={centerX}
            cy={centerY}
            r={effectiveInnerRadius}
            fill="#111827"
            stroke="#374151"
            strokeWidth="1"
          />
        )}

        {/* Labels */}
        {showLabels && slices.map((slice) => (
          slice.percentage > 5 && (
            <text
              key={slice.index}
              x={slice.labelX}
              y={slice.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs font-semibold fill-white pointer-events-none"
              style={{
                textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              }}
            >
              {slice.percentage.toFixed(1)}%
            </text>
          )
        ))}
      </svg>

      {/* Tooltip */}
      {showTooltip && hoveredIndex !== null && (
        <div 
          className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white p-3 rounded-lg border border-gray-700 shadow-lg z-10 min-w-40"
          style={{ top: 20 }}
        >
          <div className="font-semibold text-yellow-400 mb-1">
            {data[hoveredIndex][nameKey]}
          </div>
          <div className="text-sm">
            <div className="flex justify-between mb-1">
              <span className="text-gray-300">Value:</span>
              <span className="font-medium">{data[hoveredIndex][dataKey].toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Percentage:</span>
              <span className="font-medium">
                {((data[hoveredIndex][dataKey] / total) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6">
        <div className="grid grid-cols-2 gap-2">
          {slices.map((slice) => (
            <div 
              key={slice.index}
              className="flex items-center space-x-2 p-2 rounded hover:bg-gray-700/30 transition-colors cursor-pointer"
              onMouseEnter={() => setHoveredIndex(slice.index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                backgroundColor: hoveredIndex === slice.index ? 'rgba(55, 65, 81, 0.3)' : 'transparent',
              }}
            >
              <div 
                className="w-4 h-4 rounded"
                style={{ backgroundColor: slice.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-200 truncate">
                  {slice[nameKey]}
                </div>
                <div className="text-xs text-gray-400">
                  {slice[dataKey].toLocaleString()} ({slice.percentage.toFixed(1)}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total Display */}
      <div className="text-center mt-4">
        <div className="text-sm text-gray-400">Total</div>
        <div className="text-2xl font-bold text-yellow-500">
          {total.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PieChart;