'use client';

import React from 'react';
import { motion } from 'framer-motion';
import NeonNavbar from '../../components/layout/NeonNavbar';
import NeonSidebar from '../../components/layout/NeonSidebar';
import NeonFooter from '../../components/layout/NeonFooter';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-dark flex flex-col">
      {/* Navbar */}
      {/* <NeonNavbar /> */}

      {/* Main Content Area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <motion.div
          className="hidden md:block"
          initial={{ x: -240 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <NeonSidebar />
        </motion.div>

        {/* Main Content */}
        <motion.main
          className="flex-1 p-6 overflow-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </motion.main>
      </div>

      {/* Footer */}
      <NeonFooter />
    </div>
  );
}