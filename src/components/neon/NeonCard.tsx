import React from 'react';
import { motion } from 'framer-motion';
import GlowEffect from '../effects/GlowEffect';

interface NeonCardProps {
  borderColor?: 'yellow';
  innerGlow?: boolean;
  particleEffect?: boolean;
  children: React.ReactNode;
}

const NeonCard: React.FC<NeonCardProps> = ({
  borderColor = 'blue',
  innerGlow = false,
  particleEffect = false,
  children,
}) => {
  const colorMap = {
    yellow: '#FFD700',
  };

  const borderGlow = `0 0 2px 0px ${colorMap[borderColor]}, 0 0 4px 1px ${colorMap[borderColor]}, 0 0 5px 0px ${colorMap[borderColor]}`;
  const innerGlowStyle = innerGlow ? `inset 0 0 5px 1px ${colorMap[borderColor]}` : '';

  const cardStyle = {
    boxShadow: `${borderGlow}${innerGlowStyle ? ', ' + innerGlowStyle : ''}`,
    borderColor: colorMap[borderColor],
  };

  const enhancedGlow = `0 0 4px 1px ${colorMap[borderColor]}, 0 0 8px 2px ${colorMap[borderColor]}, 0 0 12px 1px ${colorMap[borderColor]}`;

  return (
    <GlowEffect color={colorMap[borderColor]} intensity={10} pulse={false}>
      <motion.div
        className="bg-black/50 border-2 rounded-lg p-4 md:p-6 relative overflow-hidden backdrop-blur-sm hover-lift transition-all duration-300"
        style={cardStyle}
        whileHover={{}}
        transition={{ duration: 0.3 }}
      >
        {particleEffect && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Enhanced particle effects */}
            <motion.div
              className="absolute top-2 left-2 w-1 h-1 rounded-full"
              style={{ backgroundColor: colorMap[borderColor] }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute top-4 right-4 w-1 h-1 rounded-full"
              style={{ backgroundColor: colorMap[borderColor] }}
              animate={{
                x: [-5, 5, -5],
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
            />
            <motion.div
              className="absolute bottom-2 left-1/2 w-1 h-1 rounded-full"
              style={{ backgroundColor: colorMap[borderColor] }}
              animate={{
                rotate: [0, 360],
                opacity: [0.4, 0.9, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
                delay: 1,
              }}
            />
            <motion.div
              className="absolute top-1/2 right-2 w-0.5 h-0.5 rounded-full"
              style={{ backgroundColor: colorMap[borderColor] }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.5,
              }}
            />
          </div>
        )}
        {children}
      </motion.div>
    </GlowEffect>
  );
};

export default NeonCard;