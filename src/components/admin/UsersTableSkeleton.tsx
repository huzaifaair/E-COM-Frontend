import React from 'react';
import { motion } from 'framer-motion';
import NeonSkeleton from '../neon/NeonSkeleton';

const UsersTableSkeleton: React.FC = () => {
  const rows = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-yellow-500/20">
            <th className="text-left p-4">
              <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left p-4">
              <NeonSkeleton width="80px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left p-4">
              <NeonSkeleton width="120px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left p-4">
              <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left p-4">
              <NeonSkeleton width="90px" height="1rem" glowColor="yellow" />
            </th>
            <th className="text-left p-4">
              <NeonSkeleton width="70px" height="1rem" glowColor="yellow" />
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((rowIndex) => (
            <motion.tr
              key={rowIndex}
              className="border-b border-gray-700/50"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: rowIndex * 0.1 }}
            >
              <td className="p-4">
                <NeonSkeleton width="80px" height="1rem" glowColor="yellow" />
              </td>
              <td className="p-4">
                <NeonSkeleton width="100px" height="1rem" glowColor="yellow" />
              </td>
              <td className="p-4">
                <NeonSkeleton width="140px" height="1rem" glowColor="yellow" />
              </td>
              <td className="p-4">
                <NeonSkeleton width="60px" height="1rem" glowColor="yellow" />
              </td>
              <td className="p-4">
                <NeonSkeleton width="100px" height="1rem" glowColor="yellow" />
              </td>
              <td className="p-4">
                <NeonSkeleton width="32px" height="32px" borderRadius="0.375rem" glowColor="yellow" />
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTableSkeleton;