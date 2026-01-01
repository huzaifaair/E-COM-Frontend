// // "use client"

// // import React, { useState, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { Home, Upload, Clock, Shield, ChevronLeft, ChevronRight, BarChart3, Heart, TrendingUp, Users, Activity, LucideProps } from 'lucide-react';
// // import Link from 'next/link';
// // import { usePathname } from 'next/navigation';
// // import { useAuthStore } from '../../stores/auth.store';

// // interface NavItem {
// //   label: string;
// //   href: string;
// //   icon: React.ComponentType<LucideProps>;
// //   adminOnly?: boolean;
// // }

// // const navItems: NavItem[] = [
// //   { label: 'Dashboard', href: '/dashboard', icon: Home },
// //   { label: 'Predictions', href: '/history/predictions', icon: Clock },
// //   { label: 'Favorites', href: '/history/favorites', icon: Heart },
// //   { label: 'Statistics', href: '/history/statistics', icon: BarChart3 },
// //   { label: 'Users', href: '/admin/users', icon: Users, adminOnly: true },
// //   { label: 'Analytics', href: '/admin/analytics', icon: Activity, adminOnly: true },
// // ];

// // const NeonSidebar: React.FC = () => {
// //   const { user } = useAuthStore();
// //   const pathname = usePathname();
// //   const [collapsed, setCollapsed] = useState(false);

// //   useEffect(() => {
// //     const checkMobile = () => {
// //       setCollapsed(window.innerWidth < 768);
// //     };
// //     checkMobile();
// //     window.addEventListener('resize', checkMobile);
// //     return () => window.removeEventListener('resize', checkMobile);
// //   }, []);

// //   const filteredNavItems = navItems.filter(item => !item.adminOnly || user?.role === 'ADMIN');

// //   const containerVariants = {
// //     expanded: { width: 260 }, // Increased for better text fit
// //     collapsed: { width: 72 }, // Increased to ensure icons are fully visible
// //   };

// //   const itemVariants = {
// //     hidden: { opacity: 0, x: -20 },
// //     visible: (i: number) => ({
// //       opacity: 1,
// //       x: 0,
// //       transition: { delay: i * 0.1 },
// //     }),
// //   };

// //   return (
// //     <motion.aside
// //       className="bg-black border-r border-gray-800 h-full flex flex-col relative overflow-hidden"
// //       variants={containerVariants}
// //       animate={collapsed ? 'collapsed' : 'expanded'}
// //       initial={collapsed ? 'collapsed' : 'expanded'}
// //       transition={{ duration: 0.3, ease: 'easeInOut' }}
// //     >
// //       {/* Header Section - Fixed */}
// //       <div className="flex-shrink-0 border-b border-gray-800">
// //         <div className="p-4 flex items-center justify-between">
// //           {/* App Title - Only shown when sidebar is expanded */}
// //           {/* <AnimatePresence>
// //             {!collapsed && (
// //               <motion.h1
// //                 className="text-white font-bold text-lg truncate whitespace-nowrap overflow-hidden flex-1 mr-3"
// //                 initial={{ opacity: 0, width: 0 }}
// //                 animate={{ opacity: 1, width: 'auto' }}
// //                 exit={{ opacity: 0, width: 0 }}
// //                 transition={{ duration: 0.2 }}
// //               >
// //                 E-Com Price Genius
// //               </motion.h1>
// //             )}
// //           </AnimatePresence> */}

// //           {/* Toggle Button - Always visible */}
// //           <button
// //             className="p-2 rounded-lg bg-gray-900 text-yellow-500 hover:bg-gray-800 hover:text-yellow-400 transition-all duration-200 flex-shrink-0"
// //             onClick={() => setCollapsed(!collapsed)}
// //             aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
// //           >
// //             {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Navigation Items */}
// //       <nav className="flex-1 px-3 py-4 overflow-y-auto">
// //         <motion.ul
// //           className="space-y-2"
// //           initial="hidden"
// //           animate="visible"
// //           variants={{
// //             visible: {
// //               transition: { staggerChildren: 0.1 }
// //             }
// //           }}
// //         >
// //           {filteredNavItems.map((item, index) => {
// //             const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

// //             return (
// //               <motion.li
// //                 key={item.href}
// //                 custom={index}
// //                 variants={itemVariants}
// //               >
// //                 <Link href={item.href} className="block">
// //                   <div
// //                     className={`
// //                       flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer
// //                       ${isActive
// //                         ? 'bg-yellow-500/20 border-l-4 border-yellow-500'
// //                         : 'hover:bg-gray-900/50 hover:border-l-4 hover:border-yellow-500/50'
// //                       }
// //                       ${collapsed ? 'justify-center' : 'justify-start'}
// //                     `}
// //                   >
// //                     {/* Icon - Always visible */}
// //                     <div className={`
// //                       flex items-center justify-center
// //                       ${isActive ? 'text-yellow-500' : 'text-gray-400'}
// //                       ${collapsed ? '' : 'mr-3'}
// //                       transition-colors duration-200
// //                     `}>
// //                       <item.icon size={20} />
// //                     </div>

// //                     {/* Text Label - Only shown when expanded */}
// //                     <AnimatePresence>
// //                       {!collapsed && (
// //                         <motion.span
// //                           className={`
// //                             font-medium transition-colors duration-200
// //                             ${isActive ? 'text-yellow-500' : 'text-white'}
// //                             truncate whitespace-nowrap
// //                           `}
// //                           initial={{ opacity: 0, width: 0 }}
// //                           animate={{ opacity: 1, width: 'auto' }}
// //                           exit={{ opacity: 0, width: 0 }}
// //                           transition={{ duration: 0.2 }}
// //                         >
// //                           {item.label}
// //                         </motion.span>
// //                       )}
// //                     </AnimatePresence>
// //                   </div>
// //                 </Link>
// //               </motion.li>
// //             );
// //           })}
// //         </motion.ul>
// //       </nav>

// //       {/* Subtle Background Effect */}
// //       <div className="absolute inset-0 pointer-events-none -z-10">
// //         <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
// //       </div>

// //       {/* Footer Area (optional for user info) */}
// //       {user && !collapsed && (
// //         <div className="border-t border-gray-800 p-4">
// //           <div className="flex items-center">
// //             <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center mr-3">
// //               <span className="text-yellow-500 text-sm font-bold">
// //                 {user.email?.charAt(0).toUpperCase() || 'U'}
// //               </span>
// //             </div>
// //             <div className="overflow-hidden">
// //               <p className="text-white text-sm font-medium truncate">
// //                 {user.email}
// //               </p>
// //               <p className="text-gray-400 text-xs capitalize">
// //                 {user.role}
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </motion.aside>
// //   );
// // };

// // export default NeonSidebar;

// "use client"

// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Home, Upload, Clock, Shield, ChevronLeft, ChevronRight, BarChart3, Heart, TrendingUp, Users, Activity, LucideProps } from 'lucide-react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { useAuthStore } from '../../stores/auth.store';

// interface NavItem {
//   label: string;
//   href: string;
//   icon: React.ComponentType<LucideProps>;
//   adminOnly?: boolean;
// }

// const navItems: NavItem[] = [
//   { label: 'Dashboard', href: '/dashboard', icon: Home },
//   { label: 'Predictions', href: '/history/predictions', icon: Clock },
//   { label: 'Favorites', href: '/history/favorites', icon: Heart },
//   { label: 'Statistics', href: '/history/statistics', icon: BarChart3 },
//   { label: 'Users', href: '/admin/users', icon: Users, adminOnly: true },
//   { label: 'Analytics', href: '/admin/analytics', icon: Activity, adminOnly: true },
// ];

// const NeonSidebar: React.FC = () => {
//   const { user } = useAuthStore();
//   const pathname = usePathname();
//   const [collapsed, setCollapsed] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setCollapsed(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   // ✅ CORRECTED: Filter items based on user role
//   const filteredNavItems = navItems.filter(item => {
//     // If item requires admin
//     if (item.adminOnly) {
//       // Only show if user is ADMIN
//       return user?.role === 'ADMIN';
//     }
//     // For non-admin items
//     if (user?.role === 'ADMIN') {
//       // Admin ko sab dikhao (including non-admin items)
//       return true;
//     } else if (user?.role === 'SELLER' || user?.role === 'USER') {
//       // Seller/User ke liye sirf non-admin items
//       return true;
//     }
//     return false; // Default case
//   });

//   // ✅ ALTERNATIVE: Simple and clear approach
//   // const filteredNavItems = user?.role === 'ADMIN' 
//   //   ? navItems // Admin ko sab dikhao
//   //   : navItems.filter(item => !item.adminOnly); // Others ke liye sirf non-admin items

//   const containerVariants = {
//     expanded: { width: 260 },
//     collapsed: { width: 72 },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: (i: number) => ({
//       opacity: 1,
//       x: 0,
//       transition: { delay: i * 0.1 },
//     }),
//   };

//   return (
//     <motion.aside
//       className="bg-black border-r border-gray-800 h-full flex flex-col relative overflow-hidden"
//       variants={containerVariants}
//       animate={collapsed ? 'collapsed' : 'expanded'}
//       initial={collapsed ? 'collapsed' : 'expanded'}
//       transition={{ duration: 0.3, ease: 'easeInOut' }}
//     >
//       {/* Header Section - Fixed */}
//       <div className="flex-shrink-0 border-b border-gray-800">
//         <div className="p-4 flex items-center justify-between">
//           {/* App Title - Only shown when sidebar is expanded */}
//           {/* <AnimatePresence>
//             {!collapsed && (
//               <motion.h1
//                 className="text-white font-bold text-lg truncate whitespace-nowrap overflow-hidden flex-1 mr-3"
//                 initial={{ opacity: 0, width: 0 }}
//                 animate={{ opacity: 1, width: 'auto' }}
//                 exit={{ opacity: 0, width: 0 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 Price Genius
//               </motion.h1>
//             )}
//           </AnimatePresence> */}

//           {/* Toggle Button - Always visible */}
//           <button
//             className="p-2 rounded-lg bg-gray-900 text-yellow-500 hover:bg-gray-800 hover:text-yellow-400 transition-all duration-200 flex-shrink-0"
//             onClick={() => setCollapsed(!collapsed)}
//             aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//           >
//             {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//           </button>
//         </div>
//       </div>

//       {/* Navigation Items */}
//       <nav className="flex-1 px-3 py-4 overflow-y-auto">
//         <motion.ul
//           className="space-y-2"
//           initial="hidden"
//           animate="visible"
//           variants={{
//             visible: {
//               transition: { staggerChildren: 0.1 }
//             }
//           }}
//         >
//           {filteredNavItems.map((item, index) => {
//             const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

//             return (
//               <motion.li
//                 key={item.href}
//                 custom={index}
//                 variants={itemVariants}
//               >
//                 <Link href={item.href} className="block">
//                   <div
//                     className={`
//                       flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer
//                       ${isActive
//                         ? 'bg-yellow-500/20 border-l-4 border-yellow-500'
//                         : 'hover:bg-gray-900/50 hover:border-l-4 hover:border-yellow-500/50'
//                       }
//                       ${collapsed ? 'justify-center' : 'justify-start'}
//                     `}
//                   >
//                     {/* Icon - Always visible */}
//                     <div className={`
//                       flex items-center justify-center
//                       ${isActive ? 'text-yellow-500' : 'text-gray-400'}
//                       ${collapsed ? '' : 'mr-3'}
//                       transition-colors duration-200
//                     `}>
//                       <item.icon size={20} />
//                     </div>

//                     {/* Text Label - Only shown when expanded */}
//                     <AnimatePresence>
//                       {!collapsed && (
//                         <motion.span
//                           className={`
//                             font-medium transition-colors duration-200
//                             ${isActive ? 'text-yellow-500' : 'text-white'}
//                             truncate whitespace-nowrap
//                           `}
//                           initial={{ opacity: 0, width: 0 }}
//                           animate={{ opacity: 1, width: 'auto' }}
//                           exit={{ opacity: 0, width: 0 }}
//                           transition={{ duration: 0.2 }}
//                         >
//                           {item.label}
//                         </motion.span>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 </Link>
//               </motion.li>
//             );
//           })}
//         </motion.ul>
//       </nav>

//       {/* Subtle Background Effect */}
//       <div className="absolute inset-0 pointer-events-none -z-10">
//         <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
//       </div>

//       {/* Footer Area (optional for user info) */}
//       {user && !collapsed && (
//         <div className="border-t border-gray-800 p-4">
//           <div className="flex items-center">
//             <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center mr-3">
//               <span className="text-yellow-500 text-sm font-bold">
//                 {user.email?.charAt(0).toUpperCase() || 'U'}
//               </span>
//             </div>
//             <div className="overflow-hidden">
//               <p className="text-white text-sm font-medium truncate">
//                 {user.email}
//               </p>
//               <p className="text-gray-400 text-xs capitalize">
//                 {user.role}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </motion.aside>
//   );
// };

// export default NeonSidebar;

// "use client"

// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Home, Upload, Clock, Shield, ChevronLeft, ChevronRight, 
//   BarChart3, Heart, TrendingUp, Users, Activity, LucideProps,
//   User, Settings
// } from 'lucide-react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { useAuthStore } from '../../stores/auth.store';

// interface NavItem {
//   label: string;
//   href: string;
//   icon: React.ComponentType<LucideProps>;
//   adminOnly?: boolean;
// }

// const NeonSidebar: React.FC = () => {
//   const { user } = useAuthStore();
//   const pathname = usePathname();
//   const [collapsed, setCollapsed] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setCollapsed(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   // Debug user object
//   useEffect(() => {
//     console.log('🔍 Sidebar - User object:', user);
//     console.log('🔍 Sidebar - User role:', user?.role);
//     console.log('🔍 Sidebar - User role type:', typeof user?.role);
//   }, [user]);

//   // Define navigation items
//   const navItems: NavItem[] = [
//     { label: 'Dashboard', href: '/dashboard', icon: Home },
//     { label: 'Predictions', href: '/history/predictions', icon: Clock },
//     { label: 'Favorites', href: '/history/favorites', icon: Heart },
//     { label: 'Statistics', href: '/history/statistics', icon: BarChart3 },
//     { label: 'Users', href: '/admin/users', icon: Users, adminOnly: true },
//     { label: 'Analytics', href: '/admin/analytics', icon: Activity, adminOnly: true },
//   ];

//   // ✅ SIMPLE & CLEAR FILTERING
//   const filteredNavItems = React.useMemo(() => {
//     if (!user) return navItems.filter(item => !item.adminOnly);
    
//     const userRole = user.role?.toUpperCase(); // Convert to uppercase for consistency
    
//     console.log('🔄 Filtering for role:', userRole);
    
//     // ADMIN gets all items
//     if (userRole === 'ADMIN') {
//       console.log('✅ Showing ALL items for ADMIN');
//       return navItems;
//     }
    
//     // SELLER/USER gets only non-admin items
//     if (userRole === 'SELLER' || userRole === 'USER') {
//       console.log('✅ Showing NON-ADMIN items for', userRole);
//       return navItems.filter(item => !item.adminOnly);
//     }
    
//     // Default fallback
//     console.log('⚠️ Unknown role, showing non-admin items');
//     return navItems.filter(item => !item.adminOnly);
//   }, [user]);

//   const containerVariants = {
//     expanded: { width: 260 },
//     collapsed: { width: 72 },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: (i: number) => ({
//       opacity: 1,
//       x: 0,
//       transition: { delay: i * 0.1 },
//     }),
//   };

//   return (
//     <motion.aside
//       className="bg-black border-r border-gray-800 h-full flex flex-col relative overflow-hidden"
//       variants={containerVariants}
//       animate={collapsed ? 'collapsed' : 'expanded'}
//       initial={collapsed ? 'collapsed' : 'expanded'}
//       transition={{ duration: 0.3, ease: 'easeInOut' }}
//     >
//       {/* Header */}
//       <div className="flex-shrink-0 border-b border-gray-800">
//         <div className="p-4 flex items-center justify-between">
//           <AnimatePresence>
//             {!collapsed && (
//               <motion.div
//                 className="flex-1 mr-3"
//                 initial={{ opacity: 0, width: 0 }}
//                 animate={{ opacity: 1, width: 'auto' }}
//                 exit={{ opacity: 0, width: 0 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <h1 className="text-white font-bold text-lg truncate">
//                   Price Genius
//                 </h1>
//                 {user && (
//                   <p className="text-yellow-500 text-xs capitalize mt-1">
//                     Role: {user.role}
//                   </p>
//                 )}
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <button
//             className="p-2 rounded-lg bg-gray-900 text-yellow-500 hover:bg-gray-800 hover:text-yellow-400 transition-all duration-200 flex-shrink-0"
//             onClick={() => setCollapsed(!collapsed)}
//             aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//           >
//             {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//           </button>
//         </div>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 px-3 py-4 overflow-y-auto">
//         <motion.ul
//           className="space-y-2"
//           initial="hidden"
//           animate="visible"
//           variants={{
//             visible: {
//               transition: { staggerChildren: 0.1 }
//             }
//           }}
//         >
//           {filteredNavItems.map((item, index) => {
//             const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

//             return (
//               <motion.li
//                 key={item.href}
//                 custom={index}
//                 variants={itemVariants}
//               >
//                 <Link href={item.href} className="block">
//                   <div
//                     className={`
//                       flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer
//                       ${isActive
//                         ? 'bg-yellow-500/20 border-l-4 border-yellow-500'
//                         : 'hover:bg-gray-900/50 hover:border-l-4 hover:border-yellow-500/50'
//                       }
//                       ${collapsed ? 'justify-center' : 'justify-start'}
//                     `}
//                     title={item.label}
//                   >
//                     <div className={`
//                       flex items-center justify-center
//                       ${isActive ? 'text-yellow-500' : 'text-gray-400'}
//                       ${collapsed ? '' : 'mr-3'}
//                       transition-colors duration-200
//                     `}>
//                       <item.icon size={20} />
//                     </div>

//                     <AnimatePresence>
//                       {!collapsed && (
//                         <motion.span
//                           className={`
//                             font-medium transition-colors duration-200
//                             ${isActive ? 'text-yellow-500' : 'text-white'}
//                             truncate whitespace-nowrap
//                           `}
//                           initial={{ opacity: 0, width: 0 }}
//                           animate={{ opacity: 1, width: 'auto' }}
//                           exit={{ opacity: 0, width: 0 }}
//                           transition={{ duration: 0.2 }}
//                         >
//                           {item.label}
//                           {item.adminOnly && (
//                             <span className="ml-2 text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
//                               Admin
//                             </span>
//                           )}
//                         </motion.span>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 </Link>
//               </motion.li>
//             );
//           })}
//         </motion.ul>
//       </nav>

//       {/* Footer - User Info */}
//       {user && !collapsed && (
//         <div className="border-t border-gray-800 p-4">
//           <div className="flex items-center">
//             <div className={`
//               w-8 h-8 rounded-full flex items-center justify-center mr-3
//               ${user.role === 'ADMIN' ? 'bg-red-500/20' : 'bg-yellow-500/20'}
//             `}>
//               <span className={`
//                 text-sm font-bold
//                 ${user.role === 'ADMIN' ? 'text-red-400' : 'text-yellow-400'}
//               `}>
//                 {user.role === 'ADMIN' ? 'A' : user.email?.charAt(0).toUpperCase() || 'U'}
//               </span>
//             </div>
//             <div className="overflow-hidden">
//               <p className="text-white text-sm font-medium truncate">
//                 {user.email}
//               </p>
//               <p className={`
//                 text-xs capitalize font-semibold
//                 ${user.role === 'ADMIN' ? 'text-red-400' : 'text-yellow-400'}
//               `}>
//                 {user.role}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </motion.aside>
//   );
// };

// export default NeonSidebar;

"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Activity, LucideProps,
  LogOut,Home, Upload, Clock, Shield, ChevronLeft, ChevronRight, 
  BarChart3, Heart, TrendingUp, Settings
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '../../stores/auth.store';


interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<LucideProps>;
}

const NeonSidebar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setCollapsed(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Define navigation items based on user role
  const getNavItems = (): NavItem[] => {
    if (!user) return [];

    const userRole = user.role?.toUpperCase();
    
    if (userRole === 'ADMIN') {
      // ADMIN: Only Users & Analytics
      return [
        { label: 'Users', href: '/admin/users', icon: Users },
        { label: 'Analytics', href: '/admin/analytics', icon: Activity },
      ];
    }
    
    if (userRole === 'SELLER' || userRole === 'USER') {
      // SELLER/USER: All regular dashboard items
      return [
        { label: 'Dashboard', href: '/dashboard', icon: Users }, // Changed icon
        { label: 'Predictions', href: '/history/predictions', icon: BarChart3 }, // Changed icon
        { label: 'Favorites', href: '/history/favorites', icon: Heart }, // Changed icon
        { label: 'Statistics', href: '/history/statistics', icon: Activity },
      ];
    }
    
    return [];
  };

  const navItems = getNavItems();

  const containerVariants = {
    expanded: { width: 260 },
    collapsed: { width: 72 },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <motion.aside
      className="bg-black border-r border-gray-800 h-full flex flex-col relative overflow-hidden"
      variants={containerVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      initial={collapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Header */}
      <div className="flex-shrink-0 border-b border-gray-800">
        <div className="p-4 flex items-center justify-between">
          {/* <AnimatePresence>
            {!collapsed && (
              <motion.div
                className="flex-1 mr-3"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="text-white font-bold text-lg truncate">
                  {user?.role === 'ADMIN' ? 'Admin Panel' : 'Price Genius'}
                </h1>
                {user && (
                  <p className={`text-xs capitalize mt-1 ${
                    user.role === 'ADMIN' ? 'text-red-400' : 'text-yellow-500'
                  }`}>
                    {user.role} Dashboard
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence> */}

          <button
            className="p-2 rounded-lg bg-gray-900 text-yellow-500 hover:bg-gray-800 hover:text-yellow-400 transition-all duration-200 flex-shrink-0"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {navItems.length === 0 ? (
          <div className="text-center p-4">
            <p className="text-gray-400 text-sm">No menu items available</p>
          </div>
        ) : (
          <motion.ul
            className="space-y-2"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {navItems.map((item, index) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

              return (
                <motion.li
                  key={item.href}
                  custom={index}
                  variants={itemVariants}
                >
                  <Link href={item.href} className="block">
                    <div
                      className={`
                        flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer
                        ${isActive
                          ? 'bg-yellow-500/20 border-l-4 border-yellow-500'
                          : 'hover:bg-gray-900/50 hover:border-l-4 hover:border-yellow-500/50'
                        }
                        ${collapsed ? 'justify-center' : 'justify-start'}
                      `}
                      title={item.label}
                    >
                      <div className={`
                        flex items-center justify-center
                        ${isActive ? 'text-yellow-500' : 'text-gray-400'}
                        ${collapsed ? '' : 'mr-3'}
                        transition-colors duration-200
                      `}>
                        <item.icon size={20} />
                      </div>

                      <AnimatePresence>
                        {!collapsed && (
                          <motion.span
                            className={`
                              font-medium transition-colors duration-200
                              ${isActive ? 'text-yellow-500' : 'text-white'}
                              truncate whitespace-nowrap
                            `}
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </nav>

      {/* Footer - User Info & Logout */}
      {user && (
        <div className="border-t border-gray-800 p-4 space-y-3">
          {!collapsed && (
            <div className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center mr-3
                ${user.role === 'ADMIN' ? 'bg-red-500/20' : 'bg-yellow-500/20'}
              `}>
                <span className={`
                  text-sm font-bold
                  ${user.role === 'ADMIN' ? 'text-red-400' : 'text-yellow-400'}
                `}>
                  {user.role === 'ADMIN' ? 'A' : user.email?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div className="overflow-hidden">
                <p className="text-white text-sm font-medium truncate">
                  {user.email}
                </p>
                <p className={`
                  text-xs capitalize font-semibold
                  ${user.role === 'ADMIN' ? 'text-red-400' : 'text-yellow-400'}
                `}>
                  {user.role}
                </p>
              </div>
            </div>
          )}
          
          <button
            onClick={handleLogout}
            className={`
              flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer w-full
              hover:bg-red-500/20 hover:border-l-4 hover:border-red-500
              ${collapsed ? 'justify-center' : 'justify-start'}
            `}
            title="Logout"
          >
            <div className={`
              flex items-center justify-center
              text-gray-400 hover:text-red-400
              ${collapsed ? '' : 'mr-3'}
            `}>
              <LogOut size={20} />
            </div>
            
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  className="font-medium text-gray-400 hover:text-red-400 truncate whitespace-nowrap"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      )}
    </motion.aside>
  );
};

export default NeonSidebar;