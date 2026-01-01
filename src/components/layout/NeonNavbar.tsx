"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, User, ChevronDown, LogOut } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store';
import NeonButton from '../neon/NeonButton';

const NeonNavbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  return (
    <motion.nav
      className="bg-gray-900 border-b border-yellow-500/20 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between relative z-50"
      style={{
        boxShadow: '0 0 10px rgba(255, 215, 0, 0.1), 0 0 20px rgba(255, 215, 0, 0.05)'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <motion.div
        className="text-2xl font-bold text-white cursor-pointer"
        style={{
          textShadow: '0 0 5px #FFD700, 0 0 10px #FFD700, 0 0 15px #FFD700'
        }}
        whileHover={{
          scale: 1.05,
          textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700'
        }}
        transition={{ duration: 0.2 }}
      >
        NeonEcom
      </motion.div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notification Icon */}
        <motion.button
          className="relative p-2 rounded-lg border border-yellow-500/30 text-yellow-400 hover:border-yellow-500 transition-all duration-300 hover-lift focus-scale active-scale"
          whileHover={{
            boxShadow: '0 0 10px #FFD700, 0 0 20px #FFD700',
            scale: 1.05,
            y: -2
          }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={20} />
          {/* Notification badge */}
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <motion.button
            className="flex items-center space-x-2 p-2 rounded-lg border border-yellow-500/30 text-white hover:border-yellow-500 transition-all duration-300 hover-lift focus-scale active-scale"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            whileHover={{
              boxShadow: '0 0 10px #FFD700, 0 0 20px #FFD700',
              scale: 1.05,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
          >
            <User size={20} />
            <span className="hidden md:block">{user?.name || 'User'}</span>
            <ChevronDown size={16} />
          </motion.button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                className="absolute right-0 mt-2 w-48 bg-gray-900 border border-yellow-500/30 rounded-lg shadow-lg z-50"
                style={{
                  boxShadow: '0 0 10px rgba(255, 215, 0, 0.2), 0 0 20px rgba(255, 215, 0, 0.1)'
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-4 border-b border-yellow-500/20">
                  <p className="text-white font-semibold">{user?.name}</p>
                  <p className="text-yellow-400 text-sm capitalize">{user?.role}</p>
                </div>
                <div className="p-2">
                  <div className="w-full">
                    <NeonButton
                      glowColor="yellow"
                      size="sm"
                      variant="secondary"
                      onClick={handleLogout}
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <LogOut size={16} />
                        <span>Logout</span>
                      </div>
                    </NeonButton>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default NeonNavbar;