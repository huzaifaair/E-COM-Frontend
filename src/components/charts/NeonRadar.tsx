// import React from 'react';
// import { motion } from 'framer-motion';
// import { VictoryArea, VictoryPolarAxis, VictoryTheme } from 'victory';

// interface NeonRadarProps {
//   data: Array<{ name: string; value: number }>;
//   glowColor?: string;
//   animation?: boolean;
// }

// const NeonRadar: React.FC<NeonRadarProps> = ({
//   data,
//   glowColor = '#FFD700',
//   animation = true
// }) => {
//   const maxValue = Math.max(...data.map(d => d.value));

//   // Create axes for each data point
//   const axes = data.map((d, i) => ({
//     axis: d.name,
//     axisAngle: (i * 360) / data.length
//   }));

//   // Transform data for radar chart
//   const radarData = data.map((d, i) => ({
//     ...d,
//     angle: (i * 360) / data.length,
//     radius: (d.value / maxValue) * 100
//   }));

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.8 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.6 }}
//       className="w-full h-96 flex items-center justify-center"
//     >
//       <svg width={400} height={400} viewBox="0 0 400 400">
//         {/* Background rings */}
//         {[20, 40, 60, 80, 100].map((radius, i) => (
//           <motion.circle
//             key={i}
//             cx={200}
//             cy={200}
//             r={radius * 2}
//             fill="none"
//             stroke="#333"
//             strokeWidth={1}
//             opacity={0.3}
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ delay: i * 0.1, duration: 0.5 }}
//           />
//         ))}

//         {/* Axes */}
//         {axes.map((axis, i) => {
//           const angle = (axis.axisAngle * Math.PI) / 180;
//           const x2 = 200 + Math.cos(angle - Math.PI / 2) * 200;
//           const y2 = 200 + Math.sin(angle - Math.PI / 2) * 200;

//           return (
//             <motion.line
//               key={i}
//               x1={200}
//               y1={200}
//               x2={x2}
//               y2={y2}
//               stroke="#555"
//               strokeWidth={1}
//               initial={{ pathLength: 0 }}
//               animate={{ pathLength: 1 }}
//               transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
//             />
//           );
//         })}

//         {/* Data polygon */}
//         <motion.polygon
//           points={radarData.map((d, i) => {
//             const angle = (d.angle * Math.PI) / 180;
//             const x = 200 + Math.cos(angle - Math.PI / 2) * (d.radius * 2);
//             const y = 200 + Math.sin(angle - Math.PI / 2) * (d.radius * 2);
//             return `${x},${y}`;
//           }).join(' ')}
//           fill={glowColor}
//           fillOpacity={0.3}
//           stroke={glowColor}
//           strokeWidth={3}
//           style={{
//             filter: `drop-shadow(0 0 8px ${glowColor})`
//           }}
//           initial={{ scale: 0, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ delay: 1, duration: 0.8 }}
//         />

//         {/* Data points */}
//         {radarData.map((d, i) => {
//           const angle = (d.angle * Math.PI) / 180;
//           const x = 200 + Math.cos(angle - Math.PI / 2) * (d.radius * 2);
//           const y = 200 + Math.sin(angle - Math.PI / 2) * (d.radius * 2);

//           return (
//             <motion.circle
//               key={i}
//               cx={x}
//               cy={y}
//               r={6}
//               fill={glowColor}
//               stroke={glowColor}
//               strokeWidth={2}
//               style={{
//                 filter: `drop-shadow(0 0 10px ${glowColor})`,
//                 animation: animation ? 'neon-pulse 2s infinite' : undefined
//               }}
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ delay: 1.5 + i * 0.1, duration: 0.3 }}
//             />
//           );
//         })}

//         {/* Axis labels */}
//         {data.map((d, i) => {
//           const angle = (i * 360) / data.length;
//           const radian = (angle * Math.PI) / 180;
//           const x = 200 + Math.cos(radian - Math.PI / 2) * 220;
//           const y = 200 + Math.sin(radian - Math.PI / 2) * 220;

//           return (
//             <motion.text
//               key={i}
//               x={x}
//               y={y}
//               textAnchor="middle"
//               dominantBaseline="middle"
//               fill="#888"
//               fontSize={12}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 2 + i * 0.05, duration: 0.3 }}
//             >
//               {d.name}
//             </motion.text>
//           );
//         })}
//       </svg>
//     </motion.div>
//   );
// };

// export default NeonRadar;

'use client';

import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface RadarChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
}

const RadarChartComponent: React.FC<RadarChartProps> = ({ 
  data, 
  height = 250 
}) => {
  // Normalize data to 0-100 scale
  const maxValue = Math.max(...data.map(d => d.value));
  const normalizedData = data.map(d => ({
    ...d,
    normalizedValue: maxValue > 0 ? (d.value / maxValue) * 100 : 0
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={normalizedData}>
        <PolarGrid 
          stroke="#374151" 
          strokeOpacity={0.3}
        />
        <PolarAngleAxis 
          dataKey="name" 
          tick={{ fill: '#9CA3AF', fontSize: 12 }}
        />
        <PolarRadiusAxis 
          angle={30} 
          domain={[0, 100]}
          tick={{ fill: '#9CA3AF', fontSize: 10 }}
        />
        <Radar
          name="Performance"
          dataKey="normalizedValue"
          stroke="#F59E0B"
          fill="#F59E0B"
          fillOpacity={0.3}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default RadarChartComponent;