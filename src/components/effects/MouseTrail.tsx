'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface MouseTrailProps {
  colors?: string[];
  particleCount?: number;
  trailLength?: number;
}

export default function MouseTrail({
  colors = ['#FFD700', '#FFE600', '#FFFFFF'],
  particleCount = 20,
  trailLength = 30,
}: MouseTrailProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      const newParticles: Particle[] = [];
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: trailLength,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      setParticles(prev => [...prev.slice(-100), ...newParticles]); // Keep max 100 particles
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vx: p.vx * 0.98,
            vy: p.vy * 0.98,
            life: p.life - 1,
          }))
          .filter(p => p.life > 0)
      );
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [colors, particleCount, trailLength]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle, index) => (
        <div
          key={index}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: particle.x - 4,
            top: particle.y - 4,
            backgroundColor: particle.color,
            opacity: particle.life / trailLength,
            transform: `scale(${particle.life / trailLength})`,
          }}
        />
      ))}
    </div>
  );
}