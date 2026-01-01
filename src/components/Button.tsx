'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ButtonLoader from './ButtonLoader';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  loading = false,
  className = '',
  type = 'button',
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-black text-white border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black',
    secondary: 'bg-gray-800 text-gray-300 border border-gray-600 hover:border-yellow-400 hover:text-yellow-400',
  };

  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      className={`btn font-semibold transition-all duration-300 hover-lift focus-scale active-scale ${sizeClasses[size]} ${variantClasses[variant]} ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={isDisabled ? undefined : onClick}
      whileHover={isDisabled ? {} : { scale: 1.05 }}
      whileTap={isDisabled ? {} : { scale: 0.98 }}
      disabled={isDisabled}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <ButtonLoader size="small" />
          <span>Loading...</span>
        </div>
      ) : (
        <>
          <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: '#FFD700',
              transition: 'left 0.3s ease',
              zIndex: 0,
            }}
          />
        </>
      )}
    </motion.button>
  );
};

export default Button;