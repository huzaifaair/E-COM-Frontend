import React from 'react';
import { motion } from 'framer-motion';
import GlowEffect from '../effects/GlowEffect';

interface NeonButtonProps {
  glowColor?: 'yellow';
  pulseSpeed?: number;
  hoverEffect?: 'expand' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

const NeonButton: React.FC<NeonButtonProps> = ({
  glowColor = 'yellow',
  pulseSpeed = 3,
  hoverEffect = 'glow',
  size = 'md',
  variant = 'primary',
  children,
  onClick,
  disabled = false,
}) => {
  const colorMap = {
    yellow: '#FFD700',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-11',
    md: 'px-6 py-3 text-base min-h-11',
    lg: 'px-8 py-4 text-lg min-h-11',
  };

  const variantClasses = {
    primary: 'border-2 text-white',
    secondary: 'bg-surface/80 border border-white/20 text-white',
  };

  const glowStyle = {
    boxShadow: `0 0 2px 0px ${colorMap[glowColor]}, 0 0 4px 1px ${colorMap[glowColor]}, 0 0 5px 0px ${colorMap[glowColor]}`,
    borderColor: colorMap[glowColor],
    background: variant === 'primary' ? `linear-gradient(90deg, ${colorMap[glowColor]}, ${colorMap[glowColor]}cc)` : undefined,
  };

  const hoverVariants = {
    expand: {},
    glow: {
      boxShadow: `0 0 4px 1px ${colorMap[glowColor]}, 0 0 8px 2px ${colorMap[glowColor]}, 0 0 12px 1px ${colorMap[glowColor]}`,
    },
  };

  // Add pulsing animation for primary variants
  const shouldPulse = variant === 'primary' && !disabled;
  const pulseDuration = 3.5; // 3.5s for slow pulsing

  return (
    <GlowEffect color={colorMap[glowColor]} intensity={15} pulse={shouldPulse}>
      <motion.button
        className={`rounded-lg font-semibold transition-all duration-300 hover-lift focus-scale active-scale ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${shouldPulse ? 'neon-pulse-slow' : ''}`}
        style={disabled ? {} : glowStyle}
        onClick={disabled ? undefined : onClick}
        animate={disabled || shouldPulse ? {} : { opacity: [1, 0.7, 1] }}
        transition={disabled || shouldPulse ? {} : { duration: pulseSpeed, repeat: Infinity }}
        whileHover={disabled ? {} : hoverVariants[hoverEffect]}
        whileTap={disabled ? {} : { scale: 0.98 }}
        disabled={disabled}
      >
        {children}
      </motion.button>
    </GlowEffect>
  );
};

export default NeonButton;