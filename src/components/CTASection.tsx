// 'use client';

// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import Button from './Button';

// export default function CTASection() {
//   return (
//     <section className="py-20 px-4">
//       <div className="max-w-4xl mx-auto text-center">
//         <motion.h2
//           className="text-3xl md:text-4xl font-bold mb-6 text-white text-glow"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           Ready to Revolutionize Your Pricing?
//         </motion.h2>
//         <motion.p
//           className="text-xl mb-12 text-gray-300"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//         >
//           Join thousands of successful sellers using AI-powered price predictions.
//         </motion.p>
//         <motion.div
//           className="flex flex-col sm:flex-row gap-6 justify-center"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//         >
//           <Link href="/register">
//             <Button size="lg" className="text-lg font-bold">
//               Start Free Trial
//             </Button>
//           </Link>
//           <Link href="/login">
//             <Button variant="secondary" size="lg" className="text-lg">
//               Login to Dashboard
//             </Button>
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from './Button';
import { ArrowRight, Zap, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-28 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/10 to-black"></div>
        
        {/* Animated Glow Effects */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          animate={{
            background: [
              'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, rgba(255, 215, 0, 0.05) 30%, transparent 70%)',
              'radial-gradient(circle, rgba(255, 215, 0, 0.15) 0%, rgba(255, 215, 0, 0.08) 30%, transparent 70%)',
              'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, rgba(255, 215, 0, 0.05) 30%, transparent 70%)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Floating Icons */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-yellow-500/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                rotate: [0, 180, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              {i % 3 === 0 ? (
                <Zap className="w-8 h-8" />
              ) : i % 3 === 1 ? (
                <TrendingUp className="w-8 h-8" />
              ) : (
                <Sparkles className="w-8 h-8" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main CTA Card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-br from-black via-gray-900/50 to-black p-8 md:p-12 lg:p-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Glow Border Effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-yellow-500/0 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Content */}
          <div className="relative">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 text-sm font-medium">LIMITED TIME OFFER</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Ready to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
                Revolutionize
              </span>{' '}
              <br />
              Your Pricing Strategy?
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-xl md:text-2xl mb-10 text-gray-300 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Join <span className="text-yellow-400 font-semibold">10,000+</span> successful sellers who have increased profits by an average of{' '}
              <span className="text-yellow-400 font-semibold">42%</span> using our AI-powered platform.
            </motion.p>

            {/* Benefits */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              {[
                { text: 'No credit card required', icon: CheckCircle },
                { text: '14-day free trial', icon: CheckCircle },
                { text: 'Cancel anytime', icon: CheckCircle },
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  className="flex items-center gap-3 p-3 rounded-xl bg-black/40 backdrop-blur-sm border border-gray-800"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <benefit.icon className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-gray-300">{benefit.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <Link href="/register" className="group w-full sm:w-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden"
                >
                  <Button
                    size="xl"
                    className="w-full text-lg font-bold px-10 py-5 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 border-0 text-black shadow-xl shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all duration-300 group"
                  >
                    <span className="flex items-center justify-center gap-3">
                      Start Your Free Trial
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="inline-block"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.span>
                    </span>
                  </Button>
                  {/* Button Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/30 to-yellow-500/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </motion.div>
              </Link>

              <Link href="/login" className="w-full sm:w-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="secondary"
                    size="xl"
                    className="w-full text-lg px-10 py-5 border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 backdrop-blur-sm"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      Login to Dashboard
                    </span>
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-400 text-sm mb-4">Trusted by leading e-commerce brands</p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                {/* Brand logos would go here */}
                <div className="text-gray-500 font-bold text-lg">AMAZON</div>
                <div className="text-gray-500 font-bold text-lg">SHOPIFY</div>
                <div className="text-gray-500 font-bold text-lg">EBAY</div>
                <div className="text-gray-500 font-bold text-lg">WOOCOMMERCE</div>
              </div>
            </motion.div>
          </div>

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-yellow-500/30 rounded-tl-3xl"></div>
          <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-yellow-500/30 rounded-tr-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-yellow-500/30 rounded-bl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-yellow-500/30 rounded-br-3xl"></div>
        </motion.div>

        {/* Stats Footer */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            { value: '30-Day', label: 'Money Back Guarantee' },
            { value: '99.9%', label: 'Platform Uptime' },
            { value: '24/7', label: 'Expert Support' },
            { value: '1M+', label: 'Daily Predictions' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-black/30 backdrop-blur-sm border border-gray-800"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl font-bold text-yellow-400 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}