// 'use client';

// import { motion } from 'framer-motion';
// import Card from './Card';
// import Icon from './Icon';

// interface Feature {
//   title: string;
//   description: string;
//   icon: string;
// }

// interface Props {
//   features: Feature[];
// }

// // Map emoji icons to Lucide icon names
// const iconMap: { [key: string]: keyof typeof import('lucide-react') } = {
//   '🖼️': 'Image',
//   '📊': 'BarChart3',
//   '💰': 'DollarSign',
//   '👀': 'Eye',
//   '🤖': 'Bot',
//   '🔒': 'Shield',
// };

// export default function FeaturesSection({ features }: Props) {
//   return (
//     <section className="py-20 px-4">
//       <div className="max-w-6xl mx-auto">
//         <motion.h2
//           className="text-3xl md:text-4xl font-bold text-center mb-16 text-white text-glow"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           Powerful Features
//         </motion.h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, index) => {
//             const iconName = iconMap[feature.icon] || 'Star';
//             return (
//               <motion.div
//                 key={feature.title}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//               >
//                 <Card>
//                   <div className="text-center">
//                     <div className="mb-4">
//                       <Icon name={iconName} size={48} />
//                     </div>
//                     <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
//                     <p className="text-gray-300">{feature.description}</p>
//                   </div>
//                 </Card>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


'use client';

import { motion } from 'framer-motion';
import Card from './Card';
import Icon from './Icon';
import { 
  BarChart3, 
  DollarSign, 
  Eye, 
  Shield, 
  Zap, 
  TrendingUp, 
  Cpu, 
  Clock, 
  LineChart,
  Target,
  Globe,
  Users
} from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: keyof typeof iconComponents;
  delay?: number;
}

interface Props {
  features?: Feature[];
}

// Define icon components
const iconComponents = {
  BarChart3,
  DollarSign,
  Eye,
  Shield,
  Zap,
  TrendingUp,
  Cpu,
  Clock,
  LineChart,
  Target,
  Globe,
  Users
};

// Default features if none provided
const defaultFeatures: Feature[] = [
  {
    title: 'AI Price Prediction',
    description: 'Advanced machine learning algorithms predict optimal pricing strategies with 99.5% accuracy.',
    icon: 'Cpu',
    delay: 0.1
  },
  {
    title: 'Real-time Analytics',
    description: 'Monitor market trends and competitor pricing with live dashboards and instant insights.',
    icon: 'BarChart3',
    delay: 0.2
  },
  {
    title: 'Competitor Tracking',
    description: 'Automatically track and analyze competitor pricing strategies across multiple platforms.',
    icon: 'Eye',
    delay: 0.3
  },
  {
    title: 'Profit Optimization',
    description: 'Maximize your profits with intelligent pricing recommendations based on demand patterns.',
    icon: 'DollarSign',
    delay: 0.4
  },
  {
    title: 'Market Trends',
    description: 'Stay ahead with predictive insights into emerging market trends and seasonal fluctuations.',
    icon: 'TrendingUp',
    delay: 0.5
  },
  {
    title: 'Data Security',
    description: 'Enterprise-grade security ensures your pricing data and strategies remain completely confidential.',
    icon: 'Shield',
    delay: 0.6
  },
];

export default function FeaturesSection({ features = defaultFeatures }: Props) {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
            <span className="text-yellow-400 text-sm font-medium">FEATURES</span>
          </div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Everything You Need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Dominate
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Powerful tools designed to give you the competitive edge in e-commerce pricing
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = iconComponents[feature.icon] || Zap;
            const delay = feature.delay || index * 0.1;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: delay,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                viewport={{ once: true, margin: "-50px" }}
                className="h-full"
              >
                <Card className="h-full group hover:border-yellow-500/50 transition-all duration-300 bg-black/40 backdrop-blur-sm">
                  <div className="p-6 text-center h-full flex flex-col items-center">
                    {/* Icon Container with Animation */}
                    <motion.div 
                      className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-black to-gray-900 border border-gray-800 group-hover:border-yellow-500/50 group-hover:bg-gradient-to-br group-hover:from-gray-900 group-hover:to-black transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="relative">
                        <IconComponent 
                          className="w-12 h-12 text-yellow-500"
                          strokeWidth={1.5}
                        />
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-yellow-500/10 blur-xl rounded-full"></div>
                      </div>
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-400 transition-colors duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 flex-grow mb-6">
                      {feature.description}
                    </p>

                    {/* Learn More Link */}
                    <motion.div
                      className="inline-flex items-center gap-2 text-yellow-500 font-medium text-sm group-hover:text-yellow-400 transition-colors duration-300"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: delay + 0.2 }}
                    >
                      <span>Learn more</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ 
                          duration: 1.5, 
                          repeat: Infinity,
                          repeatType: "loop"
                        }}
                        className="inline-block"
                      >
                        →
                      </motion.span>
                    </motion.div>

                    {/* Background Effect on Hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:via-yellow-500/2 group-hover:to-yellow-500/0 transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10"></div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-block p-px rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-600">
            <div className="bg-black rounded-2xl p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Transform Your Pricing Strategy?
              </h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Join thousands of successful sellers who are already maximizing their profits with E-Com Price Genius.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
                >
                  Start Free Trial
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-bold rounded-lg hover:bg-yellow-500/10 transition-all duration-300"
                >
                  Schedule Demo
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}