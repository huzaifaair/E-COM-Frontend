
// 'use client'

// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import Button from './Button';

// export default function HeroSection() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
//       <div className="max-w-6xl mx-auto text-center">
//         <motion.h1
//           className="text-5xl md:text-7xl font-bold mb-6 text-white text-glow"
//           style={{ textShadow: '0 0 20px rgba(255, 215, 0, 0.5)' }}
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           E-Com Price Genius
//         </motion.h1>
//         <motion.p
//           className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//         >
//           AI-Powered Price Prediction for Smart Selling
//         </motion.p>
//         <motion.div
//           className="flex flex-col sm:flex-row gap-6 justify-center"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//         >
//           <Link href="/register">
//             <Button size="lg" className="text-lg font-bold">
//               Get Started Free
//             </Button>
//           </Link>
//           <Link href="/login">
//             <Button variant="secondary" size="lg" className="text-lg">
//               Sign In
//             </Button>
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


'use client'

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from './Button';
import AnimatedBackground from './AnimatedBackground';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated Background - Hero specific */}
      <div className="absolute inset-0 z-0">
        <AnimatedBackground opacity={0.15} intensity={0.8} />
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80"></div>
        
        {/* Subtle center glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-yellow-500/5 blur-[100px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
            E-Com Price
          </span>
          <br />
          <span className="text-white">Genius</span>
        </motion.h1>
        
        <motion.p
          className="text-xl md:text-2xl lg:text-3xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          AI-Powered Price Prediction for{' '}
          <span className="text-yellow-400 font-semibold">Smart Selling</span>
        </motion.p>

        {/* <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm mb-2">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-yellow-500/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-yellow-500 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </motion.div> */}
        
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="/register" className="group">
            <Button 
              size="lg" 
              className="text-lg font-bold px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 border-0 text-black shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 transition-all duration-300"
            >
              Get Started Free
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Button>
          </Link>
          
          <Link href="/login">
            <Button 
              variant="secondary" 
              size="lg" 
              className="text-lg px-8 py-4 border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300"
            >
              Sign In
            </Button>
          </Link>
        </motion.div>

        {/* Stats/Highlights
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { value: '99.5%', label: 'Prediction Accuracy' },
            { value: '10M+', label: 'Products Analyzed' },
            { value: '50K+', label: 'Active Sellers' },
            { value: '24/7', label: 'Real-time Updates' },
          ].map((stat, index) => (
            <div 
              key={index}
              className="p-4 rounded-xl bg-black/40 backdrop-blur-sm border border-gray-800 hover:border-yellow-500/30 transition-colors duration-300"
            >
              <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div> */}

        
      </div>
    </section>
  );
}