'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../stores/auth.store';
import Button from './Button';
import Icon from './Icon';

const Navbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  return (
    <motion.nav
      className="bg-black border-b border-gray-800 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between relative z-50"
      style={{ boxShadow: '0 0 20px rgba(255, 215, 0, 0.1)' }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <motion.div
        className="text-2xl font-bold text-white cursor-pointer text-glow"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        E-Com Price Genius
      </motion.div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notification Icon */}
        <motion.button
          className="relative p-2 rounded-lg border border-gray-600 text-yellow-400 hover:border-yellow-400 transition-all duration-300 hover-lift focus-scale active-scale"
          whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(255, 215, 0, 0.3)' }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon name="Bell" size={20} />
          {/* Notification badge */}
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <motion.button
            className="flex items-center space-x-2 p-2 rounded-lg border border-gray-600 text-gray-300 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 hover-lift focus-scale active-scale"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(255, 215, 0, 0.3)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="User" size={20} />
            <span className="hidden md:block">{user?.name || 'User'}</span>
            <Icon name="ChevronDown" size={16} />
          </motion.button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50"
                style={{ boxShadow: '0 0 20px rgba(255, 215, 0, 0.1)' }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-4 border-b border-gray-700">
                  <p className="text-white font-semibold">{user?.name}</p>
                  <p className="text-yellow-400 text-sm capitalize">{user?.role}</p>
                </div>
                <div className="p-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full justify-center"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Icon name="LogOut" size={16} />
                      <span>Logout</span>
                    </div>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;