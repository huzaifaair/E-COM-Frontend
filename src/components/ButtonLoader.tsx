'use client';

import { motion } from 'framer-motion';
import Loader from './Loader';

interface ButtonLoaderProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'spinner' | 'pulse' | 'dots';
  className?: string;
}

export default function ButtonLoader({
  size = 'small',
  variant = 'spinner',
  className = ''
}: ButtonLoaderProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Loader size={size} variant={variant} />
    </div>
  );
}