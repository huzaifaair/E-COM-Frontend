import React from 'react';
import { motion } from 'framer-motion';

interface NeonImagePreviewProps {
  image: string;
  overlayColor?: 'yellow';
  borderGlow?: boolean;
  scanLines?: boolean;
  width?: number;
  height?: number;
}

const NeonImagePreview: React.FC<NeonImagePreviewProps> = ({
  image,
  overlayColor = 'yellow',
  borderGlow = true,
  scanLines = true,
  width = 200,
  height = 200,
}) => {
  const colorMap = {
    yellow: '#FFD700',
  };

  const glowStyle = borderGlow
    ? `0 0 2px 0px ${colorMap[overlayColor]}, 0 0 4px 1px ${colorMap[overlayColor]}, 0 0 5px 0px ${colorMap[overlayColor]}`
    : undefined;

  return (
    <motion.div
      className="relative overflow-hidden rounded-lg"
      style={{
        width,
        height,
        boxShadow: glowStyle,
        border: borderGlow ? `2px solid ${colorMap[overlayColor]}` : undefined,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={image}
        alt="Preview"
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundColor: `${colorMap[overlayColor]}10`, // 10% opacity
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 0.8 }}
      />

      {/* Scan Lines Animation */}
      {scanLines && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-px"
              style={{
                backgroundColor: colorMap[overlayColor],
                boxShadow: `0 0 2px ${colorMap[overlayColor]}`,
                top: `${(i + 1) * 20}%`,
              }}
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* Corner Accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2"
           style={{ borderColor: colorMap[overlayColor] }} />
      <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2"
           style={{ borderColor: colorMap[overlayColor] }} />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2"
           style={{ borderColor: colorMap[overlayColor] }} />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2"
           style={{ borderColor: colorMap[overlayColor] }} />
    </motion.div>
  );
};

export default NeonImagePreview;