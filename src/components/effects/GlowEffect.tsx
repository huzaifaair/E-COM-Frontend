'use client';

import { ReactNode } from 'react';

interface GlowEffectProps {
  children: ReactNode;
  intensity?: number;
  color?: string;
  pulse?: boolean;
}

export default function GlowEffect({
  children,
  intensity = 10,
  color = '#FFD700',
  pulse = false,
}: GlowEffectProps) {
  const glowStyle = {
    filter: `drop-shadow(0 0 ${intensity}px ${color})`,
  };

  return (
    <div
      className={pulse ? 'animate-pulse' : ''}
      style={glowStyle}
    >
      {children}
    </div>
  );
}