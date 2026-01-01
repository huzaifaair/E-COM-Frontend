// import React from 'react';
// import { motion } from 'framer-motion';
// import { VictoryPie, VictoryLabel } from 'victory';

// interface NeonGaugeProps {
//   value: number;
//   max: number;
//   glowColor?: string;
//   size?: number;
// }

// const NeonGauge: React.FC<NeonGaugeProps> = ({
//   value,
//   max,
//   glowColor = '#FFD700',
//   size = 200
// }) => {
//   const percentage = (value / max) * 100;
//   const angle = (percentage / 100) * 180; // Semi-circle gauge

//   const data = [
//     { x: 1, y: percentage },
//     { x: 2, y: 100 - percentage }
//   ];

//   const needleAngle = (percentage / 100) * 180 - 90; // Start from -90 degrees

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.8 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.6 }}
//       className="flex flex-col items-center"
//       style={{ width: size, height: size }}
//     >
//       <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
//         {/* Background arc */}
//         <VictoryPie
//           data={[{ x: 1, y: 100 }]}
//           width={size}
//           height={size / 2}
//           startAngle={-180}
//           endAngle={0}
//           innerRadius={size * 0.3}
//           radius={size * 0.4}
//           style={{
//             data: {
//               fill: '#333',
//               stroke: '#555',
//               strokeWidth: 1
//             }
//           }}
//           labels={() => null}
//         />

//         {/* Value arc */}
//         <VictoryPie
//           data={data}
//           width={size}
//           height={size / 2}
//           startAngle={-180}
//           endAngle={0}
//           innerRadius={size * 0.3}
//           radius={size * 0.4}
//           style={{
//             data: {
//               fill: ({ datum }) => datum.x === 1 ? glowColor : 'transparent',
//               stroke: glowColor,
//               strokeWidth: 2,
//               filter: `drop-shadow(0 0 6px ${glowColor})`
//             }
//           }}
//           animate={{
//             duration: 1000,
//             easing: 'cubicInOut'
//           }}
//           labels={() => null}
//         />

//         {/* Needle */}
//         <g transform={`translate(${size / 2}, ${size * 0.4})`}>
//           <motion.line
//             x1={0}
//             y1={0}
//             x2={0}
//             y2={-size * 0.25}
//             stroke={glowColor}
//             strokeWidth={3}
//             strokeLinecap="round"
//             initial={{ rotate: -90 }}
//             animate={{ rotate: needleAngle }}
//             transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
//             style={{
//               filter: `drop-shadow(0 0 8px ${glowColor})`
//             }}
//           />
//           {/* Needle center */}
//           <circle
//             cx={0}
//             cy={0}
//             r={8}
//             fill={glowColor}
//             style={{
//               filter: `drop-shadow(0 0 10px ${glowColor})`
//             }}
//           />
//         </g>

//         {/* Value label */}
//         <VictoryLabel
//           textAnchor="middle"
//           verticalAnchor="middle"
//           x={size / 2}
//           y={size * 0.6}
//           text={`${Math.round(percentage)}%`}
//           style={{
//             fontSize: 16,
//             fill: glowColor,
//             fontWeight: 'bold',
//             textShadow: `0 0 5px ${glowColor}, 0 0 10px ${glowColor}`
//           }}
//         />
//       </svg>

//       {/* Value text below */}
//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 1 }}
//         className="text-center mt-2"
//       >
//         <p className="text-gray-400 text-sm">Confidence</p>
//         <p className="text-white font-semibold">{value}/{max}</p>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default NeonGauge;

'use client';

import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface GaugeChartProps {
  value: number;
  max: number;
  size?: number;
  label?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  max,
  size = 200,
  label = "Confidence"
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const data = [
    { name: 'Completed', value: percentage, color: '#F59E0B' },
    { name: 'Remaining', value: 100 - percentage, color: '#374151' }
  ];

  const needleAngle = (percentage / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center">
      <div style={{ width: size, height: size / 2 }} className="relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={[{ value: 100 }]}
              cx="50%"
              cy="95%"
              startAngle={180}
              endAngle={0}
              innerRadius={size * 0.3}
              outerRadius={size * 0.4}
              fill="#374151"
              stroke="#4B5563"
              strokeWidth={1}
              dataKey="value"
            />
            
            <Pie
              data={data}
              cx="50%"
              cy="95%"
              startAngle={180}
              endAngle={180 + (percentage * 180 / 100)}
              innerRadius={size * 0.3}
              outerRadius={size * 0.4}
              fill="#8884d8"
              stroke="#4B5563"
              strokeWidth={1}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Needle */}
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '2px',
            height: `${size * 0.25}px`,
            background: '#F59E0B',
            transformOrigin: 'bottom center',
            transform: `translateY(-50%) rotate(${needleAngle}deg)`,
            borderRadius: '2px'
          }}
        />

        {/* Center circle */}
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '12px',
            height: '12px',
            background: '#F59E0B',
            borderRadius: '50%',
            border: '2px solid #FFFFFF'
          }}
        />
      </div>

      <div className="text-center mt-4">
        <div className="text-3xl font-bold text-yellow-500">
          {Math.round(percentage)}%
        </div>
        <div className="text-gray-400 text-sm mt-1">{label}</div>
        <div className="text-white text-sm">
          {value}/{max}
        </div>
      </div>
    </div>
  );
};

export default GaugeChart;