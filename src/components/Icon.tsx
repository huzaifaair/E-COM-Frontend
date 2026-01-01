'use client';

import React from 'react';
import * as LucideIcons from 'lucide-react';

interface IconProps {
  name: keyof typeof LucideIcons;
  size?: number;
  className?: string;
  hover?: boolean;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  className = '',
  hover = true
}) => {
  const IconComponent = LucideIcons[name] as React.ComponentType<any>;

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide icons`);
    return null;
  }

  return (
    <IconComponent
      size={size}
      className={`icon-yellow ${hover ? 'hover-lift' : ''} ${className}`}
      style={{ color: '#FFD700' }}
    />
  );
};

export default Icon;