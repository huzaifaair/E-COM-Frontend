'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vy: number;
  color: string;
}

interface FloatingParticlesProps {
  count?: number;
  colors?: string[];
  speed?: number;
}

export default function FloatingParticles({
  count = 50,
  colors = ['#FFD700', '#FFE600', '#FFFFFF'],
  speed = 1,
}: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const initParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        newParticles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vy: -(Math.random() * speed + 0.5),
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setParticles(newParticles);
    };

    initParticles();

    const animate = () => {
      setParticles(prev =>
        prev.map(p => {
          let newY = p.y + p.vy;
          if (newY < -10) {
            newY = window.innerHeight + 10;
            return { ...p, y: newY, x: Math.random() * window.innerWidth };
          }
          return { ...p, y: newY };
        })
      );
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [count, colors, speed]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {particles.map((particle, index) => (
        <div
          key={index}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: particle.color,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}