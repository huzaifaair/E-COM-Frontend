import React from 'react';
import { motion } from 'framer-motion';

interface NeonLoaderProps {
  size?: 'small' | 'medium' | 'large';
}

const NeonLoader: React.FC<NeonLoaderProps> = ({ size = 'medium' }) => {
  const sizeMap = {
    small: 40,
    medium: 60,
    large: 80,
  };

  const loaderSize = sizeMap[size];
  const colors = ['#FFD700', '#FFE600', '#FFD700'];

  return (
    <div className="relative flex items-center justify-center" style={{ width: loaderSize, height: loaderSize }}>
      {/* Radar scan background */}
      <div
        className="absolute rounded-full border-2 opacity-20"
        style={{
          width: loaderSize,
          height: loaderSize,
          borderColor: colors[0],
          boxShadow: `0 0 2px 0px ${colors[0]}, 0 0 4px 1px ${colors[0]}`,
        }}
      />
      {/* Rotating rings */}
      {colors.map((color, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full border-2"
          style={{
            width: loaderSize - (index + 1) * 8,
            height: loaderSize - (index + 1) * 8,
            borderColor: color,
            boxShadow: `0 0 3px 1px ${color}, 0 0 5px 0px ${color}`,
            top: (index + 1) * 4,
            left: (index + 1) * 4,
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 2 - index * 0.3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
      {/* Radar scan line */}
      <motion.div
        className="absolute top-0 left-1/2 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent opacity-80"
        style={{
          height: loaderSize / 2,
          transformOrigin: 'bottom center',
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
};

export default NeonLoader;