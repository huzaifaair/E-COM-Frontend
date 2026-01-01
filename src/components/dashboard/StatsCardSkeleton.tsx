import React from 'react';
import { motion } from 'framer-motion';
import NeonCard from '../neon/NeonCard';
import NeonSkeleton from '../neon/NeonSkeleton';

interface StatsCardSkeletonProps {
  borderColor?: 'yellow';
}

const StatsCardSkeleton: React.FC<StatsCardSkeletonProps> = ({
  borderColor = 'yellow'
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <NeonCard borderColor={borderColor} innerGlow>
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-surface/50">
            <NeonSkeleton
              width={24}
              height={24}
              borderRadius="0.375rem"
              glowColor={borderColor}
            />
          </div>
          <div className="flex-1">
            <NeonSkeleton
              width="60%"
              height="0.875rem"
              className="mb-2"
              glowColor={borderColor}
            />
            <NeonSkeleton
              width="40%"
              height="1.5rem"
              glowColor={borderColor}
            />
          </div>
        </div>
      </NeonCard>
    </motion.div>
  );
};

export default StatsCardSkeleton;