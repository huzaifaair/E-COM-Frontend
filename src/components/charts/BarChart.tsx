'use client';

import React from 'react';

interface BarChartProps {
  data: Array<{
    name: string;
    value: number;
    avgPrice?: number;
  }>;
  xKey?: string;
  yKey?: string;
  color?: string;
  height?: number;
  showGrid?: boolean;
}

const BarChart: React.FC<BarChartProps> = ({
  data,
  xKey = 'name',
  yKey = 'value',
  color = '#F59E0B',
  height = 300,
  showGrid = true,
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
  const chartHeight = height - 50; // Subtract space for labels
  const barWidth = 40;
  const gap = 20;
  const totalWidth = data.length * (barWidth + gap) + gap;

  return (
    <div className="w-full">
      <div style={{ height, overflowX: 'auto' }}>
        <div style={{ minWidth: totalWidth, position: 'relative' }}>
          {/* Grid Lines */}
          {showGrid && (
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                <div
                  key={ratio}
                  className="border-t border-gray-700"
                  style={{
                    top: `${ratio * 100}%`,
                    width: '100%',
                  }}
                >
                  <div className="absolute right-0 -mt-3 text-xs text-gray-500">
                    {Math.round(maxValue * ratio).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bars */}
          <div 
            className="relative flex items-end"
            style={{ height: chartHeight, paddingLeft: gap }}
          >
            {data.map((item, index) => {
              const value = item[yKey];
              const barHeight = (value / maxValue) * (chartHeight - 30);
              const x = index * (barWidth + gap);
              
              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center"
                  style={{ marginRight: gap, width: barWidth }}
                >
                  {/* Bar */}
                  <div
                    className="relative rounded-t transition-all duration-300 hover:opacity-90 cursor-pointer group"
                    style={{
                      height: barHeight,
                      width: barWidth,
                      backgroundColor: color,
                      minHeight: 1,
                    }}
                    title={`${item[xKey]}: ${value.toLocaleString()}`}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 hidden group-hover:block z-10">
                      <div className="bg-gray-800 text-white text-xs py-1 px-2 rounded border border-gray-700 whitespace-nowrap">
                        <div className="font-semibold">{item[xKey]}</div>
                        <div>Count: {value.toLocaleString()}</div>
                        {item.avgPrice && (
                          <div>Avg: ${item.avgPrice.toLocaleString()}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Value Label */}
                  <div className="mt-2 text-xs font-semibold text-yellow-500">
                    {value.toLocaleString()}
                  </div>

                  {/* X-axis Label */}
                  <div className="mt-2 text-xs text-gray-400 text-center truncate w-full">
                    {item[xKey]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Y-axis Label */}
          <div className="absolute -left-10 top-1/2 transform -translate-y-1/2 -rotate-90 text-xs text-gray-400">
            Count
          </div>

          {/* X-axis Label */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 text-xs text-gray-400 mt-2">
            Categories
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center mt-4">
        <div className="flex items-center space-x-2">
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm text-gray-300">Item Count</span>
        </div>
      </div>
    </div>
  );
};

export default BarChart;