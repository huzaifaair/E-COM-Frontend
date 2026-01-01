'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

interface ThemeCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function ThemeCard({
  children,
  className = '',
  hover = true,
  glow = true
}: ThemeCardProps) {
  const cardClass = `bg-gray-900 border border-yellow-500/20 ${hover ? 'hover-lift' : ''} ${glow ? 'hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/20' : ''} ${className}`;

  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 10px 30px rgba(255, 215, 0, 0.2)' } : {}}
      transition={{ duration: 0.3 }}
    >
      <Card className={cardClass}>
        {children}
      </Card>
    </motion.div>
  );
}