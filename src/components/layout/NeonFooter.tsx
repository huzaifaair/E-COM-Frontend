import React from 'react';
import { motion } from 'framer-motion';

const NeonFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 px-4 py-3 md:px-6 md:py-4 text-center">
      <p className="text-white font-medium">
        © {currentYear} E-com Price Genius. All rights reserved.
      </p>
    </footer>
  );
};

export default NeonFooter;