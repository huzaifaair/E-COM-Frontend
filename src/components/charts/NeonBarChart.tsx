// import React from 'react';
// import { motion } from 'framer-motion';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// interface NeonBarChartProps {
//   data: Array<{ name: string; value: number }>;
//   glowColor?: string;
//   animation?: boolean;
//   tooltipGlow?: boolean;
//   height?: number;
// }

// interface CustomTooltipProps {
//   active?: boolean;
//   payload?: readonly unknown[];
//   label?: string | number;
// }

// const CustomTooltip: React.FC<CustomTooltipProps & { glowColor: string; tooltipGlow: boolean }> = ({
//   active,
//   payload,
//   label,
//   glowColor,
//   tooltipGlow
// }) => {
//   if (active && payload && payload.length) {
//     return (
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-surface border border-gray-700 rounded-lg p-3 shadow-lg"
//         style={{
//           boxShadow: tooltipGlow ? `0 0 10px ${glowColor}, 0 0 20px ${glowColor}` : undefined,
//           borderColor: glowColor
//         }}
//       >
//         <p className="text-white font-semibold">{`${label}`}</p>
//         <p className="text-yellow-400">{`Value: ${(payload[0] as { value: number }).value}`}</p>
//       </motion.div>
//     );
//   }
//   return null;
// };

// const NeonBarChart: React.FC<NeonBarChartProps> = ({
//   data,
//   glowColor = '#FFD700',
//   animation = true,
//   tooltipGlow = true,
//   height = 300
// }) => {

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="w-full"
//     >
//       <ResponsiveContainer width="100%" height={height}>
//         <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
//           <CartesianGrid
//             strokeDasharray="3 3"
//             stroke="#333"
//             opacity={0.3}
//           />
//           <XAxis
//             dataKey="name"
//             stroke="#888"
//             fontSize={12}
//           />
//           <YAxis
//             stroke="#888"
//             fontSize={12}
//           />
//           <Tooltip content={(props) => <CustomTooltip {...props} glowColor={glowColor} tooltipGlow={tooltipGlow} />} />
//           <Bar
//             dataKey="value"
//             fill={`url(#gradient-${glowColor.replace('#', '')})`}
//             stroke={glowColor}
//             strokeWidth={1}
//             radius={[4, 4, 0, 0]}
//             style={{
//               filter: `drop-shadow(0 0 6px ${glowColor})`
//             }}
//             animationDuration={animation ? 1500 : 0}
//             animationBegin={300}
//           />
//           <defs>
//             <linearGradient id={`gradient-${glowColor.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
//               <stop offset="0%" stopColor={glowColor} stopOpacity={0.8} />
//               <stop offset="100%" stopColor={glowColor} stopOpacity={0.2} />
//             </linearGradient>
//           </defs>
//         </BarChart>
//       </ResponsiveContainer>
//     </motion.div>
//   );
// };

// export default NeonBarChart;

'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface NeonBarChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
  horizontal?: boolean;
  showGrid?: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-yellow-500 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold mb-1">{label}</p>
        <p className="text-yellow-400 font-bold">{`${payload[0].value} predictions`}</p>
      </div>
    );
  }
  return null;
};

const BarChartComponent: React.FC<NeonBarChartProps> = ({ 
  data, 
  height = 250,
  horizontal = false,
  showGrid = true
}) => {
  const colors = ['#FBBF24', '#F59E0B', '#D97706', '#B45309', '#92400E'];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout={horizontal ? 'vertical' : 'horizontal'}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        {showGrid && (
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#374151" 
            opacity={0.3}
            horizontal={!horizontal}
            vertical={horizontal}
          />
        )}
        
        {horizontal ? (
          <>
            <XAxis 
              type="number"
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
            />
            <YAxis 
              type="category" 
              dataKey="name"
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
              width={80}
            />
          </>
        ) : (
          <>
            <XAxis 
              dataKey="name"
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
            />
          </>
        )}
        
        <Tooltip content={<CustomTooltip />} />
        
        <Bar 
          dataKey="value" 
          radius={[4, 4, 0, 0]}
          animationDuration={1500}
          animationBegin={300}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`}
              fill={colors[index % colors.length]}
              stroke={colors[index % colors.length]}
              strokeWidth={1}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;