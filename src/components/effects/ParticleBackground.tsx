'use client';

import { Particles } from '@tsparticles/react';
import { MoveDirection, OutMode } from '@tsparticles/engine';

interface ParticleBackgroundProps {
  colors?: string[];
  particleCount?: number;
  opacity?: number;
  speed?: number;
}

export default function ParticleBackground({
  colors = ['#FFD700', '#FFE600', '#FFFFFF'],
  particleCount = 50,
  opacity = 0.5,
  speed = 1,
}: ParticleBackgroundProps) {
  const particlesConfig = {
    particles: {
      number: {
        value: particleCount,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: colors,
      },
      shape: {
        type: 'circle',
      },
      opacity: {
        value: opacity,
        random: true,
      },
      size: {
        value: 3,
        random: true,
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: colors[0],
        opacity: 0.4,
        width: 1,
      },
      move: {
        enable: true,
        speed: speed,
        direction: MoveDirection.none,
        random: true,
        straight: false,
        out_mode: OutMode.out,
        bounce: false,
      },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: {
          enable: true,
          mode: 'repulse',
        },
        onclick: {
          enable: true,
          mode: 'push',
        },
        resize: { enable: true },
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4,
        },
        push: {
          particles_nb: 4,
        },
      },
    },
    retina_detect: true,
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  if (isMobile) return null;

  return (
    <Particles
      id="particle-background"
      options={particlesConfig}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
}