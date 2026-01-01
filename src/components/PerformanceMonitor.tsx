'use client';

import { useFPS } from '../hooks/useFPS';
import { useEffect } from 'react';

const PerformanceMonitor: React.FC = () => {
  const fps = useFPS();

  useEffect(() => {
    if (fps < 30) {
      console.warn(`Low FPS detected: ${fps}. Consider disabling heavy animations.`);
    }
  }, [fps]);

  // Optionally render FPS display in development
  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded z-50">
        FPS: {fps}
      </div>
    );
  }

  return null;
};

export default PerformanceMonitor;