// 'use client';

// import { useEffect, useRef } from 'react';

// export default function AnimatedBackground() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     // Set canvas size
//     const resizeCanvas = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };

//     resizeCanvas();
//     window.addEventListener('resize', resizeCanvas);

//     // Particles array
//     const particles: Array<{
//       x: number;
//       y: number;
//       vx: number;
//       vy: number;
//       size: number;
//       opacity: number;
//     }> = [];

//     // Create particles
//     const createParticles = () => {
//       const particleCount = 50;
//       for (let i = 0; i < particleCount; i++) {
//         particles.push({
//           x: Math.random() * canvas.width,
//           y: Math.random() * canvas.height,
//           vx: (Math.random() - 0.5) * 0.5,
//           vy: (Math.random() - 0.5) * 0.5,
//           size: Math.random() * 2 + 1,
//           opacity: Math.random() * 0.3 + 0.1,
//         });
//       }
//     };

//     createParticles();

//     let time = 0;
//     const animate = () => {
//       time += 0.01;

//       // Clear canvas
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // Draw animated grid
//       ctx.strokeStyle = `rgba(255, 215, 0, ${0.08 + Math.sin(time * 0.5) * 0.03})`;
//       ctx.lineWidth = 1;

//       const gridSize = 60;
//       const offset = time * 10;

//       // Vertical lines
//       for (let x = -offset % gridSize; x < canvas.width; x += gridSize) {
//         ctx.beginPath();
//         ctx.moveTo(x, 0);
//         ctx.lineTo(x, canvas.height);
//         ctx.stroke();
//       }

//       // Horizontal lines
//       for (let y = -offset % gridSize; y < canvas.height; y += gridSize) {
//         ctx.beginPath();
//         ctx.moveTo(0, y);
//         ctx.lineTo(canvas.width, y);
//         ctx.stroke();
//       }

//       // Draw particles
//       particles.forEach((particle, index) => {
//         // Update position
//         particle.x += particle.vx;
//         particle.y += particle.vy;

//         // Wrap around edges
//         if (particle.x < 0) particle.x = canvas.width;
//         if (particle.x > canvas.width) particle.x = 0;
//         if (particle.y < 0) particle.y = canvas.height;
//         if (particle.y > canvas.height) particle.y = 0;

//         // Draw particle
//         ctx.fillStyle = `rgba(255, 215, 0, ${particle.opacity})`;
//         ctx.beginPath();
//         ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
//         ctx.fill();

//         // Draw connecting lines to nearby particles
//         particles.slice(index + 1).forEach(otherParticle => {
//           const dx = particle.x - otherParticle.x;
//           const dy = particle.y - otherParticle.y;
//           const distance = Math.sqrt(dx * dx + dy * dy);

//           if (distance < 100) {
//             ctx.strokeStyle = `rgba(255, 215, 0, ${(100 - distance) / 100 * 0.1})`;
//             ctx.lineWidth = 0.5;
//             ctx.beginPath();
//             ctx.moveTo(particle.x, particle.y);
//             ctx.lineTo(otherParticle.x, otherParticle.y);
//             ctx.stroke();
//           }
//         });
//       });

//       requestAnimationFrame(animate);
//     };

//     animate();

//     return () => {
//       window.removeEventListener('resize', resizeCanvas);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 pointer-events-none z-0"
//       style={{ opacity: 0.12 }}
//     />
//   );
// }

'use client';

import { useEffect, useRef } from 'react';

interface AnimatedBackgroundProps {
  opacity?: number;
  intensity?: number;
}

export default function AnimatedBackground({ 
  opacity = 0.08, 
  intensity = 1 
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particles array
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
    }> = [];

    // Create particles with yellow/black theme
    const createParticles = () => {
      const particleCount = Math.floor(40 * intensity);
      const colors = [
        'rgba(255, 215, 0, ', // Gold Yellow
        'rgba(255, 230, 0, ', // Bright Yellow
        'rgba(255, 200, 0, ', // Orange Yellow
      ];
      
      for (let i = 0; i < particleCount; i++) {
        const colorIndex = Math.floor(Math.random() * colors.length);
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3 * intensity,
          vy: (Math.random() - 0.5) * 0.3 * intensity,
          size: Math.random() * 2 * intensity + 0.5,
          opacity: Math.random() * 0.2 * opacity + 0.05,
          color: colors[colorIndex],
        });
      }
    };

    createParticles();

    let time = 0;
    const animate = () => {
      time += 0.005;

      // Clear canvas with slight fade effect
      ctx.fillStyle = `rgba(0, 0, 0, ${0.05})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid (less intense for hero section)
      ctx.strokeStyle = `rgba(255, 215, 0, ${0.03 + Math.sin(time * 0.3) * 0.02})`;
      ctx.lineWidth = 0.5;

      const gridSize = 80;
      const offset = time * 5;

      // Vertical lines
      for (let x = -offset % gridSize; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -offset % gridSize; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw particles
      particles.forEach((particle, index) => {
        // Update position with slight noise
        particle.x += particle.vx + Math.sin(time + index) * 0.1;
        particle.y += particle.vy + Math.cos(time + index) * 0.1;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.fillStyle = `${particle.color}${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw subtle connecting lines
        particles.slice(index + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.strokeStyle = `rgba(255, 215, 0, ${(120 - distance) / 120 * 0.08})`;
            ctx.lineWidth = 0.3;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });

      // Draw center glow effect
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, 300
      );
      gradient.addColorStop(0, 'rgba(255, 215, 0, 0.02)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [opacity, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity }}
    />
  );
}