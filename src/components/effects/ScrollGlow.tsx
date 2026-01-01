'use client';

import { ReactNode, useEffect, useState } from 'react';

interface ScrollGlowProps {
  children: ReactNode;
  threshold?: number;
  glowColor?: string;
  intensity?: number;
}

export default function ScrollGlow({
  children,
  threshold = 100,
  glowColor = '#FFD700',
  intensity = 10,
}: ScrollGlowProps) {
  const [isGlowing, setIsGlowing] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsGlowing(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const glowStyle = isGlowing
    ? { filter: `drop-shadow(0 0 ${intensity}px ${glowColor})` }
    : {};

  return (
    <div style={glowStyle}>
      {children}
    </div>
  );
}