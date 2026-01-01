import React from 'react';
import { motion } from 'framer-motion';

interface NeonSkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
  glowColor?: 'yellow';
  pulse?: boolean;
}

const NeonSkeleton: React.FC<NeonSkeletonProps> = ({
  width = '100%',
  height = '1rem',
  borderRadius = '0.375rem',
  className = '',
  glowColor = 'yellow',
  pulse = true,
}) => {
  const colorMap = {
    yellow: '#FFD700',
  };

  const skeletonVariants = {
    pulse: {
      opacity: [0.4, 0.8, 0.4],
      boxShadow: [
        `0 0 2px 0px ${colorMap[glowColor]}40`,
        `0 0 4px 1px ${colorMap[glowColor]}80`,
        `0 0 2px 0px ${colorMap[glowColor]}40`,
      ],
    },
  };

  return (
    <motion.div
      className={`bg-black/50 border ${className}`}
      style={{
        width,
        height,
        borderRadius,
        borderColor: `${colorMap[glowColor]}40`,
      }}
      variants={pulse ? skeletonVariants : {}}
      animate={pulse ? 'pulse' : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

export default NeonSkeleton;