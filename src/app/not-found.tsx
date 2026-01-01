'use client';

import React from 'react';
import { motion } from 'framer-motion';
import NeonButton from '../components/neon/NeonButton';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <motion.h1
          className="text-8xl font-bold mb-4"
          style={{
            color: 'var(--neon-pink)',
            textShadow: '0 0 5px var(--neon-pink), 0 0 10px var(--neon-pink), 0 0 15px var(--neon-pink), 0 0 20px var(--neon-pink)',
          }}
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          404
        </motion.h1>
        <motion.p
          className="text-xl mb-8 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Page not found
        </motion.p>
        <NeonButton onClick={() => window.location.href = '/'}>Go Home</NeonButton>
      </div>
    </div>
  );
}