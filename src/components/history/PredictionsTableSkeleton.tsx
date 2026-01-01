import React from 'react';
import { motion } from 'framer-motion';
import NeonSkeleton from '../neon/NeonSkeleton';

const PredictionsTableSkeleton: React.FC = () => {
  const rows = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-4">
              <NeonSkeleton width="80px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left py-3 px-4">
              <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left py-3 px-4">
              <NeonSkeleton width="70px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left py-3 px-4">
              <NeonSkeleton width="50px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left py-3 px-4">
              <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((rowIndex) => (
            <motion.tr
              key={rowIndex}
              className="border-b border-gray-800"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: rowIndex * 0.1 }}
            >
              <td className="py-4 px-4">
                <NeonSkeleton width="120px" height="1rem" glowColor="yellow" />
              </td>
              <td className="py-4 px-4">
                <NeonSkeleton width="80px" height="1rem" glowColor="yellow" />
              </td>
              <td className="py-4 px-4">
                <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
              </td>
              <td className="py-4 px-4">
                <NeonSkeleton width="90px" height="1rem" glowColor="yellow" />
              </td>
              <td className="py-4 px-4">
                <div className="flex space-x-2">
                  <NeonSkeleton width="32px" height="32px" borderRadius="0.375rem" glowColor="yellow" />
                  <NeonSkeleton width="32px" height="32px" borderRadius="0.375rem" glowColor="yellow" />
                  <NeonSkeleton width="32px" height="32px" borderRadius="0.375rem" glowColor="yellow" />
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PredictionsTableSkeleton;