'use client';

import { motion } from 'framer-motion';
import { useLoading } from '../contexts/LoadingContext';
import Loader from './Loader';

interface GlobalLoaderProps {
  message?: string;
}

export default function GlobalLoader({ message = 'Loading...' }: GlobalLoaderProps) {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <Loader size="large" variant="spinner" />
        <motion.p
          className="text-yellow-400 mt-4 text-lg font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {message}
        </motion.p>
      </motion.div>
    </div>
  );
}