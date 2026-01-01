'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  glass?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  padding = 'md',
  glass = false,
}) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <motion.div
      className={`card ${paddingClasses[padding]} ${glass ? 'glass' : ''} ${hover ? 'hover-lift' : ''} ${className}`}
      whileHover={hover ? {} : {}}
      transition={{ duration: 0.3 }}
      style={{
        background: glass
          ? 'rgba(15, 15, 15, 0.8)'
          : 'linear-gradient(135deg, #0F0F0F 0%, #111111 100%)',
        border: '1px solid #333333',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      {children}
    </motion.div>
  );
};

export default Card;