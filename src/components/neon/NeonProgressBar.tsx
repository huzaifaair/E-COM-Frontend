import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NeonProgressBarProps {
  progress: number; // 0-100
  gradient?: boolean;
  showParticles?: boolean;
  pulseOnComplete?: boolean;
  glowColor?: 'yellow';
  height?: number;
  showPercentage?: boolean;
}

const NeonProgressBar: React.FC<NeonProgressBarProps> = ({
  progress,
  gradient = true,
  showParticles = true,
  pulseOnComplete = true,
  glowColor = 'yellow',
  height = 8,
  showPercentage = true,
}) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
      if (progress >= 100) {
        setIsComplete(true);
      } else {
        setIsComplete(false);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [progress]);

  const colorMap = {
    yellow: '#FFD700',
  };

  const gradientStyle = gradient
    ? `linear-gradient(90deg, ${colorMap[glowColor]} 0%, ${colorMap[glowColor]}80 50%, ${colorMap[glowColor]} 100%)`
    : colorMap[glowColor];

  const glowStyle = `0 0 2px 0px ${colorMap[glowColor]}, 0 0 4px 1px ${colorMap[glowColor]}, 0 0 5px 0px ${colorMap[glowColor]}`;

  return (
    <div className="relative w-full">
      {/* Background Bar */}
      <div
        className="w-full rounded-full bg-surface/50 border"
        style={{
          height,
          borderColor: `${colorMap[glowColor]}40`,
        }}
      />

      {/* Progress Bar */}
      <motion.div
        className="absolute top-0 left-0 rounded-full"
        style={{
          height,
          background: gradientStyle,
          boxShadow: glowStyle,
        }}
        initial={{ width: 0 }}
        animate={{ width: `${animatedProgress}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />

      {/* Particles */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: Math.floor(animatedProgress / 10) }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: colorMap[glowColor],
                boxShadow: `0 0 3px ${colorMap[glowColor]}`,
                top: height / 2 - 2,
              }}
              initial={{
                x: `${(i * 10)}%`,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          ))}
        </div>
      )}

      {/* Pulse Effect on Complete */}
      <AnimatePresence>
        {isComplete && pulseOnComplete && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: gradientStyle,
              boxShadow: `0 0 5px 1px ${colorMap[glowColor]}, 0 0 10px 2px ${colorMap[glowColor]}`,
            }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [1, 1.2, 1],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          />
        )}
      </AnimatePresence>

      {/* Percentage Text */}
      {showPercentage && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span
            className="text-white font-bold text-xs md:text-sm"
            style={{
              textShadow: `0 0 5px ${colorMap[glowColor]}`,
              color: colorMap[glowColor],
            }}
          >
            {Math.round(animatedProgress)}%
          </span>
        </motion.div>
      )}
    </div>
  );
};

export default NeonProgressBar;