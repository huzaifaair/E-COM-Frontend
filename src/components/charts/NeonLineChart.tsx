// import React from 'react';
// import { motion } from 'framer-motion';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// interface NeonLineChartProps {
//   data: Array<{ name: string; value: number }>;
//   glowColor?: string;
//   animation?: boolean;
//   height?: number;
// }

// interface CustomTooltipProps {
//   active?: boolean;
//   payload?: readonly unknown[];
//   label?: string | number;
// }

// const CustomTooltip: React.FC<CustomTooltipProps & { glowColor: string }> = ({
//   active,
//   payload,
//   label,
//   glowColor
// }) => {
//   if (active && payload && payload.length) {
//     return (
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-surface border border-gray-700 rounded-lg p-3 shadow-lg"
//         style={{
//           boxShadow: `0 0 10px ${glowColor}, 0 0 20px ${glowColor}`,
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

// const NeonLineChart: React.FC<NeonLineChartProps> = ({
//   data,
//   glowColor = '#FFD700',
//   animation = true,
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
//         <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
//           <Tooltip content={(props) => <CustomTooltip {...props} glowColor={glowColor} />} />
//           <Line
//             type="monotone"
//             dataKey="value"
//             stroke={glowColor}
//             strokeWidth={3}
//             dot={{
//               fill: glowColor,
//               strokeWidth: 2,
//               stroke: glowColor,
//               r: 6,
//               style: {
//                 filter: `drop-shadow(0 0 8px ${glowColor})`
//               }
//             }}
//             activeDot={{
//               r: 8,
//               fill: glowColor,
//               stroke: glowColor,
//               strokeWidth: 2,
//               style: {
//                 filter: `drop-shadow(0 0 12px ${glowColor})`,
//                 animation: 'neon-pulse 2s infinite'
//               }
//             }}
//             style={{
//               filter: `drop-shadow(0 0 6px ${glowColor})`
//             }}
//             animationDuration={animation ? 2000 : 0}
//             animationBegin={300}
//           />
//           <defs>
//             <filter id={`glow-${glowColor.replace('#', '')}`}>
//               <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
//               <feMerge>
//                 <feMergeNode in="coloredBlur"/>
//                 <feMergeNode in="SourceGraphic"/>
//               </feMerge>
//             </filter>
//           </defs>
//         </LineChart>
//       </ResponsiveContainer>
//     </motion.div>
//   );
// };

// export default NeonLineChart;

'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Dot } from 'recharts';

interface LineChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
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

const LineChartComponent: React.FC<LineChartProps> = ({ 
  data, 
  height = 250,
  showGrid = true
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        {showGrid && (
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#374151" 
            opacity={0.3}
          />
        )}
        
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
        
        <Tooltip content={<CustomTooltip />} />
        
        <Line
          type="monotone"
          dataKey="value"
          stroke="#F59E0B"
          strokeWidth={3}
          dot={({ cx, cy, value }) => (
            <Dot
              cx={cx}
              cy={cy}
              r={6}
              fill="#F59E0B"
              stroke="#FFFFFF"
              strokeWidth={2}
            />
          )}
          activeDot={{
            r: 8,
            fill: "#F59E0B",
            stroke: "#FFFFFF",
            strokeWidth: 2
          }}
          animationDuration={2000}
          animationBegin={300}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;