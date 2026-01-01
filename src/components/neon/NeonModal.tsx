import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NeonModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  neonColor?: 'yellow';
  children: React.ReactNode;
}

const NeonModal: React.FC<NeonModalProps> = ({
  isOpen,
  onClose,
  title,
  neonColor = 'yellow',
  children,
}) => {
  const colorMap = {
    yellow: '#FFD700',
  };

  const backdropGlow = `0 0 10px ${colorMap[neonColor]}, 0 0 20px ${colorMap[neonColor]}, 0 0 30px ${colorMap[neonColor]}`;
  const modalGlow = `0 0 2px 0px ${colorMap[neonColor]}, 0 0 4px 1px ${colorMap[neonColor]}, 0 0 5px 0px ${colorMap[neonColor]}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            style={{ boxShadow: `inset 0 0 50px ${colorMap[neonColor]}20, ${backdropGlow}` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              className="bg-black/80 border-2 rounded-lg p-6 max-w-md w-full mx-4 relative"
              style={{ boxShadow: modalGlow, borderColor: colorMap[neonColor] }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                {title && <h2 className="text-white text-xl font-bold">{title}</h2>}
                <button
                  onClick={onClose}
                  className="text-white hover:text-current transition-colors"
                  style={{ color: colorMap[neonColor] }}
                >
                  ✕
                </button>
              </div>
              {children}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NeonModal;