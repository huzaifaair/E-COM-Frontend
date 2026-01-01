// 'use client';

// import { motion } from 'framer-motion';
// import Card from './Card';

// interface Step {
//   step: number;
//   title: string;
//   description: string;
// }

// interface Props {
//   howItWorks: Step[];
// }

// export default function HowItWorksSection({ howItWorks }: Props) {
//   return (
//     <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #000000 100%)' }}>
//       <div className="max-w-6xl mx-auto">
//         <motion.h2
//           className="text-3xl md:text-4xl font-bold text-center mb-16 text-white text-glow"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           How It Works
//         </motion.h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {howItWorks.map((step, index) => (
//             <motion.div
//               key={step.step}
//               className="text-center"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//             >
//               <Card>
//                 <div className="mb-4">
//                   <div className="w-16 h-16 mx-auto rounded-full bg-yellow-400 flex items-center justify-center text-2xl font-bold text-black shadow-lg">
//                     {step.step}
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-semibold mb-3 text-white">{step.title}</h3>
//                 <p className="text-gray-300">{step.description}</p>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


'use client';

import { motion } from 'framer-motion';
import Card from './Card';
import { 
  Upload, 
  Cpu, 
  LineChart, 
  TrendingUp,
  Zap,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface Step {
  step: number;
  title: string;
  description: string;
  icon?: keyof typeof iconComponents;
}

interface Props {
  howItWorks?: Step[];
}

// Define icon components for each step
const iconComponents = {
  Upload,
  Cpu,
  LineChart,
  TrendingUp,
  Zap,
  CheckCircle
};

// Default steps if none provided
const defaultSteps: Step[] = [
  {
    step: 1,
    title: 'Upload Your Product',
    description: 'Simply upload your product details or connect your e-commerce store directly.',
    icon: 'Upload'
  },
  {
    step: 2,
    title: 'AI Analysis',
    description: 'Our advanced AI analyzes market data, competitors, and pricing trends in real-time.',
    icon: 'Cpu'
  },
  {
    step: 3,
    title: 'Get Insights',
    description: 'Receive detailed reports and actionable pricing recommendations instantly.',
    icon: 'LineChart'
  },
  {
    step: 4,
    title: 'Maximize Profits',
    description: 'Implement optimized prices and watch your sales and profits grow exponentially.',
    icon: 'TrendingUp'
  },
];

export default function HowItWorksSection({ howItWorks = defaultSteps }: Props) {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black"></div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, #FFD700 1px, transparent 1px),
                             linear-gradient(to bottom, #FFD700 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        ></div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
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
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">PROCESS</span>
          </div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Simple Steps to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Success
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Get started in minutes and transform your pricing strategy with our streamlined process
          </motion.p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <motion.div
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            viewport={{ once: true }}
          />
          
          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {howItWorks.map((step, index) => {
              const IconComponent = step.icon ? iconComponents[step.icon] : Zap;
              const delay = index * 0.2;
              
              return (
                <motion.div
                  key={step.step}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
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
                  <Card className="h-full group hover:border-yellow-500/50 transition-all duration-300 bg-black/40 backdrop-blur-sm overflow-hidden">
                    {/* Step Number Badge */}
                    <div className="absolute top-4 right-4">
                      <motion.div 
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <span className="text-black font-bold text-sm">
                          {step.step}
                        </span>
                      </motion.div>
                    </div>

                    {/* Icon Container */}
                    <div className="mb-6 flex justify-center">
                      <motion.div 
                        className="p-4 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-yellow-500/50 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <IconComponent className="w-10 h-10 text-yellow-500" strokeWidth={1.5} />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-400 transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 mb-6">
                        {step.description}
                      </p>
                    </div>

                    {/* Step Indicator (Mobile) */}
                    <div className="lg:hidden flex justify-center items-center mt-6">
                      {index < howItWorks.length - 1 && (
                        <motion.div
                          animate={{ y: [0, 5, 0] }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity,
                            repeatType: "loop" 
                          }}
                        >
                          <ArrowRight className="w-6 h-6 text-yellow-500/50" />
                        </motion.div>
                      )}
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:via-yellow-500/2 group-hover:to-yellow-500/0 transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10"></div>
                  </Card>

                  {/* Connecting Arrow (Desktop) */}
                  {index < howItWorks.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: delay
                      }}
                    >
                      <ArrowRight className="w-8 h-8 text-yellow-500/50" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}