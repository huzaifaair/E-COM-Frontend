// 'use client';

// import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
// import { useEffect, useState } from 'react';
// import Card from './Card';
// import Icon from './Icon';

// const stats = [
//   { value: 10000000, displayValue: '10M+', label: 'Active Sellers', icon: 'Users' as const },
//   { value: 500000, displayValue: '500K+', label: 'Monthly Transactions', icon: 'TrendingUp' as const },
//   { value: 99.9, displayValue: '99.9%', label: 'Uptime Guarantee', icon: 'Clock' as const },
//   { value: 24, displayValue: '24/7', label: 'Customer Support', icon: 'Headphones' as const },
// ];

// function AnimatedCounter({ value, isVisible }: { value: number; isVisible: boolean }) {
//   const count = useMotionValue(0);
//   const rounded = useTransform(count, (latest) => {
//     if (value >= 1000000) {
//       return `${Math.floor(latest / 1000000)}M+`;
//     } else if (value >= 1000) {
//       return `${Math.floor(latest / 1000)}K+`;
//     } else if (value % 1 !== 0) {
//       return `${latest.toFixed(1)}%`;
//     } else {
//       return Math.floor(latest).toString();
//     }
//   });

//   useEffect(() => {
//     if (isVisible) {
//       const controls = animate(count, value, {
//         duration: 2,
//         ease: 'easeOut',
//       });
//       return controls.stop;
//     }
//   }, [count, value, isVisible]);

//   return <motion.span>{rounded}</motion.span>;
// }

// export default function StatsSection() {
//   const [visibleStats, setVisibleStats] = useState<Set<number>>(new Set());

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = parseInt(entry.target.getAttribute('data-index') || '0');
//             setVisibleStats(prev => new Set([...prev, index]));
//           }
//         });
//       },
//       { threshold: 0.5 }
//     );

//     const statElements = document.querySelectorAll('[data-index]');
//     statElements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="py-20 px-4">
//       <div className="max-w-6xl mx-auto">
//         <motion.h2
//           className="text-3xl md:text-4xl font-bold text-center mb-16 text-white text-glow"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           Trusted by Sellers Worldwide
//         </motion.h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {stats.map((stat, index) => (
//             <motion.div
//               key={stat.label}
//               className="text-center"
//               data-index={index}
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//             >
//               <Card>
//                 <div className="mb-4">
//                   <Icon name={stat.icon} size={32} />
//                 </div>
//                 <div className="text-3xl font-bold mb-2 text-yellow-400">
//                   {visibleStats.has(index) ? (
//                     <AnimatedCounter value={stat.value} isVisible={true} />
//                   ) : (
//                     stat.displayValue
//                   )}
//                 </div>
//                 <div className="text-gray-300">{stat.label}</div>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// 'use client';

// import React from 'react';
// import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
// import { useEffect, useRef, useState } from 'react';
// import Card from './Card';
// import { Users, TrendingUp, Clock, Headphones, Globe, Shield, Zap, BarChart3 } from 'lucide-react';

// interface StatItem {
//   value: number;
//   displayValue: string;
//   label: string;
//   icon: keyof typeof iconComponents;
//   description?: string;
//   delay?: number;
// }

// // Define icon components
// const iconComponents = {
//   Users,
//   TrendingUp,
//   Clock,
//   Headphones,
//   Globe,
//   Shield,
//   Zap,
//   BarChart3
// };

// const stats: StatItem[] = [
//   { 
//     value: 99.5, 
//     displayValue: '99.5%', 
//     label: 'Prediction Accuracy', 
//     icon: 'BarChart3',
//     description: 'Industry-leading AI accuracy rate',
//     delay: 0.1
//   },
//   { 
//     value: 10000000, 
//     displayValue: '10M+', 
//     label: 'Products Analyzed', 
//     icon: 'Globe',
//     description: 'Across global marketplaces',
//     delay: 0.2
//   },
//   { 
//     value: 50000, 
//     displayValue: '50K+', 
//     label: 'Active Sellers', 
//     icon: 'Users',
//     description: 'Trusted by businesses worldwide',
//     delay: 0.3
//   },
//   { 
//     value: 24, 
//     displayValue: '24/7', 
//     label: 'Real-time Updates', 
//     icon: 'Clock',
//     description: 'Continuous price monitoring',
//     delay: 0.4
//   },
// ];

// function AnimatedCounter({ value, isVisible, suffix = '' }: { value: number; isVisible: boolean; suffix?: string }) {
//   const count = useMotionValue(0);
//   const rounded = useTransform(count, (latest) => {
//     if (value >= 1000000) {
//       return `${Math.floor(latest / 1000000)}M${suffix}`;
//     } else if (value >= 1000) {
//       return `${Math.floor(latest / 1000)}K${suffix}`;
//     } else if (value % 1 !== 0) {
//       return `${latest.toFixed(1)}${suffix}`;
//     } else {
//       return `${Math.floor(latest)}${suffix}`;
//     }
//   });

//   useEffect(() => {
//     if (isVisible) {
//       const controls = animate(count, value, {
//         duration: 2.5,
//         ease: [0.16, 1, 0.3, 1], // Custom easing for more natural feel
//       });
//       return controls.stop;
//     }
//   }, [count, value, isVisible]);

//   return <motion.span className="tabular-nums">{rounded}</motion.span>;
// }

// export default function StatsSection() {
//   const [visibleStats, setVisibleStats] = useState<Set<number>>(new Set());
//   const sectionRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = parseInt(entry.target.getAttribute('data-index') || '0');
//             setVisibleStats(prev => new Set([...prev, index]));
//           }
//         });
//       },
//       { threshold: 0.3, rootMargin: '-50px' }
//     );

//     const statElements = document.querySelectorAll('[data-index]');
//     statElements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
//       {/* Background Elements */}
//       <div className="absolute inset-0 z-0">
//         {/* Gradient Background */}
//         <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
        
//         {/* Animated Grid */}
//         <div className="absolute inset-0 opacity-[0.03]">
//           <div 
//             className="absolute inset-0"
//             style={{
//               backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 215, 0, 0.2) 0%, transparent 50%),
//                                radial-gradient(circle at 75% 75%, rgba(255, 215, 0, 0.2) 0%, transparent 50%)`,
//               backgroundSize: '400px 400px',
//             }}
//           ></div>
//         </div>
        
//         {/* Floating Particles */}
//         <div className="absolute inset-0">
//           {[...Array(20)].map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute w-1 h-1 bg-yellow-500 rounded-full"
//               style={{
//                 left: `${Math.random() * 100}%`,
//                 top: `${Math.random() * 100}%`,
//               }}
//               animate={{
//                 y: [0, -30, 0],
//                 opacity: [0.1, 0.3, 0.1],
//               }}
//               transition={{
//                 duration: 3 + Math.random() * 2,
//                 repeat: Infinity,
//                 delay: Math.random() * 2,
//               }}
//             />
//           ))}
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Section Header */}
//         <motion.div
//           className="text-center mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
//             <TrendingUp className="w-4 h-4 text-yellow-400" />
//             <span className="text-yellow-400 text-sm font-medium">TRUST METRICS</span>
//           </div>
//           <motion.h2
//             className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             Trusted by{' '}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
//               Sellers Worldwide
//             </span>
//           </motion.h2>
//           <motion.p
//             className="text-xl text-gray-300 max-w-3xl mx-auto"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.3 }}
//             viewport={{ once: true }}
//           >
//             Join thousands of successful e-commerce sellers who trust our platform to maximize their profits
//           </motion.p>
//         </motion.div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
//           {stats.map((stat, index) => {
//             const IconComponent = iconComponents[stat.icon];
//             const delay = stat.delay || index * 0.15;
//             const isVisible = visibleStats.has(index);
//             const suffix = stat.label.includes('%') ? '%' : '';

//             return (
//               <motion.div
//                 key={stat.label}
//                 className="h-full"
//                 data-index={index}
//                 initial={{ opacity: 0, y: 50, scale: 0.9 }}
//                 whileInView={{ opacity: 1, y: 0, scale: 1 }}
//                 transition={{ 
//                   duration: 0.6, 
//                   delay: delay,
//                   ease: "easeOut"
//                 }}
//                 whileHover={{ 
//                   y: -10,
//                   transition: { duration: 0.3 }
//                 }}
//                 viewport={{ once: true, margin: "-50px" }}
//               >
//                 <Card className="h-full group hover:border-yellow-500/50 transition-all duration-300 bg-black/40 backdrop-blur-sm relative overflow-hidden">
//                   {/* Hover Glow Effect */}
//                   <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:via-yellow-500/2 group-hover:to-yellow-500/0 transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10"></div>
                  
//                   {/* Icon Container */}
//                   <motion.div 
//                     className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-yellow-500/50 inline-flex"
//                     whileHover={{ scale: 1.1, rotate: 5 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <IconComponent className="w-10 h-10 text-yellow-500" strokeWidth={1.5} />
//                   </motion.div>

//                   {/* Animated Counter */}
//                   <motion.div 
//                     className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300"
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.5, delay: delay + 0.3 }}
//                   >
//                     {isVisible ? (
//                       <AnimatedCounter value={stat.value} isVisible={true} suffix={suffix} />
//                     ) : (
//                       stat.displayValue
//                     )}
//                   </motion.div>

//                   {/* Label */}
//                   <h3 className="text-xl font-bold mb-2 text-white group-hover:text-yellow-400 transition-colors duration-300">
//                     {stat.label}
//                   </h3>

//                   {/* Description */}
//                   {stat.description && (
//                     <p className="text-gray-400 text-sm mt-2">
//                       {stat.description}
//                     </p>
//                   )}

//                   {/* Animated Progress Ring for Accuracy */}
//                   {stat.label.includes('Accuracy') && (
//                     <motion.div 
//                       className="mt-6 relative w-24 h-24 mx-auto"
//                       initial={{ rotate: -90 }}
//                       animate={{ rotate: 270 }}
//                       transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
//                     >
//                       <svg className="w-full h-full" viewBox="0 0 100 100">
//                         {/* Background Circle */}
//                         <circle
//                           cx="50"
//                           cy="50"
//                           r="45"
//                           fill="none"
//                           stroke="rgba(255, 255, 255, 0.1)"
//                           strokeWidth="8"
//                         />
//                         {/* Animated Circle */}
//                         <motion.circle
//                           cx="50"
//                           cy="50"
//                           r="45"
//                           fill="none"
//                           stroke="url(#gradient)"
//                           strokeWidth="8"
//                           strokeLinecap="round"
//                           initial={{ strokeDasharray: "283", strokeDashoffset: "283" }}
//                           animate={{ strokeDashoffset: isVisible ? "28" : "283" }}
//                           transition={{ duration: 2, delay: 0.5 }}
//                         />
//                         <defs>
//                           <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                             <stop offset="0%" stopColor="#FFD700" />
//                             <stop offset="100%" stopColor="#FFA500" />
//                           </linearGradient>
//                         </defs>
//                       </svg>
//                     </motion.div>
//                   )}
//                 </Card>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Additional Trust Indicators */}
//         <motion.div
//           className="mt-20 text-center"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="inline-flex flex-wrap justify-center items-center gap-8 md:gap-12 p-6 rounded-2xl bg-black/30 backdrop-blur-sm border border-gray-800">
//             {[
//               { label: 'Enterprise Security', icon: 'Shield' },
//               { label: '99.9% Uptime', icon: 'Zap' },
//               { label: '24/7 Support', icon: 'Headphones' },
//               { label: 'GDPR Compliant', icon: 'Shield' },
//             ].map((item, index) => (
//               <motion.div
//                 key={item.label}
//                 className="flex items-center gap-3"
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <div className="p-2 rounded-lg bg-yellow-500/10">
//                   {React.createElement(iconComponents[item.icon as keyof typeof iconComponents], {
//                     className: "w-5 h-5 text-yellow-500"
//                   })}
//                 </div>
//                 <span className="text-gray-300 font-medium">{item.label}</span>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }



'use client';

import React from 'react'; // Add this import
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Card from './Card';
import { Users, TrendingUp, Clock, Headphones, Globe, Shield, Zap, BarChart3 } from 'lucide-react';

interface StatItem {
  value: number;
  displayValue: string;
  label: string;
  icon: keyof typeof iconComponents;
  description?: string;
  delay?: number;
}

// Define icon components
const iconComponents = {
  Users,
  TrendingUp,
  Clock,
  Headphones,
  Globe,
  Shield,
  Zap,
  BarChart3
};

const stats: StatItem[] = [
  { 
    value: 99.5, 
    displayValue: '99.5%', 
    label: 'Prediction Accuracy', 
    icon: 'BarChart3',
    description: 'Industry-leading AI accuracy rate',
    delay: 0.1
  },
  { 
    value: 10000000, 
    displayValue: '10M+', 
    label: 'Products Analyzed', 
    icon: 'Globe',
    description: 'Across global marketplaces',
    delay: 0.2
  },
  { 
    value: 50000, 
    displayValue: '50K+', 
    label: 'Active Sellers', 
    icon: 'Users',
    description: 'Trusted by businesses worldwide',
    delay: 0.3
  },
  { 
    value: 24, 
    displayValue: '24/7', 
    label: 'Real-time Updates', 
    icon: 'Clock',
    description: 'Continuous price monitoring',
    delay: 0.4
  },
];

function AnimatedCounter({ value, isVisible, suffix = '' }: { value: number; isVisible: boolean; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value >= 1000000) {
      return `${Math.floor(latest / 1000000)}M${suffix}`;
    } else if (value >= 1000) {
      return `${Math.floor(latest / 1000)}K${suffix}`;
    } else if (value % 1 !== 0) {
      return `${latest.toFixed(1)}${suffix}`;
    } else {
      return `${Math.floor(latest)}${suffix}`;
    }
  });

  useEffect(() => {
    if (isVisible) {
      const controls = animate(count, value, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [count, value, isVisible]);

  return <motion.span className="tabular-nums">{rounded}</motion.span>;
}

export default function StatsSection() {
  const [visibleStats, setVisibleStats] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleStats(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3, rootMargin: '-50px' }
    );

    const statElements = document.querySelectorAll('[data-index]');
    statElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 215, 0, 0.2) 0%, transparent 50%),
                               radial-gradient(circle at 75% 75%, rgba(255, 215, 0, 0.2) 0%, transparent 50%)`,
              backgroundSize: '400px 400px',
            }}
          ></div>
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-yellow-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">TRUST METRICS</span>
          </div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Sellers Worldwide
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Join thousands of successful e-commerce sellers who trust our platform to maximize their profits
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const IconComponent = iconComponents[stat.icon];
            const delay = stat.delay || index * 0.15;
            const isVisible = visibleStats.has(index);
            const suffix = stat.label.includes('%') ? '%' : '';

            return (
              <motion.div
                key={stat.label}
                className="h-full"
                data-index={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: delay,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <Card className="h-full group hover:border-yellow-500/50 transition-all duration-300 bg-black/40 backdrop-blur-sm relative overflow-hidden">
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:via-yellow-500/2 group-hover:to-yellow-500/0 transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10"></div>
                  
                  {/* Icon Container */}
                  <motion.div 
                    className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-yellow-500/50 inline-flex"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IconComponent className="w-10 h-10 text-yellow-500" strokeWidth={1.5} />
                  </motion.div>

                  {/* Animated Counter */}
                  <motion.div 
                    className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: delay + 0.3 }}
                  >
                    {isVisible ? (
                      <AnimatedCounter value={stat.value} isVisible={true} suffix={suffix} />
                    ) : (
                      stat.displayValue
                    )}
                  </motion.div>

                  {/* Label */}
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-yellow-400 transition-colors duration-300">
                    {stat.label}
                  </h3>

                  {/* Description */}
                  {stat.description && (
                    <p className="text-gray-400 text-sm mt-2">
                      {stat.description}
                    </p>
                  )}

                  {/* Animated Progress Ring for Accuracy */}
                  {stat.label.includes('Accuracy') && (
                    <motion.div 
                      className="mt-6 relative w-24 h-24 mx-auto"
                      initial={{ rotate: -90 }}
                      animate={{ rotate: 270 }}
                      transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
                    >
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        {/* Background Circle */}
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="rgba(255, 255, 255, 0.1)"
                          strokeWidth="8"
                        />
                        {/* Animated Circle */}
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          initial={{ strokeDasharray: "283", strokeDashoffset: "283" }}
                          animate={{ strokeDashoffset: isVisible ? "28" : "283" }}
                          transition={{ duration: 2, delay: 0.5 }}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFD700" />
                            <stop offset="100%" stopColor="#FFA500" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Trust Indicators - FIXED VERSION */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex flex-wrap justify-center items-center gap-8 md:gap-12 p-6 rounded-2xl bg-black/30 backdrop-blur-sm border border-gray-800">
            {[
              { label: 'Enterprise Security', icon: Shield },
              { label: '99.9% Uptime', icon: Zap },
              { label: '24/7 Support', icon: Headphones },
              { label: 'GDPR Compliant', icon: Shield },
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="p-2 rounded-lg bg-yellow-500/10">
                    <IconComponent className="w-5 h-5 text-yellow-500" />
                  </div>
                  <span className="text-gray-300 font-medium">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}