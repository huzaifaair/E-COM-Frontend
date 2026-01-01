// import React, { useEffect, useRef } from 'react';
// import { motion } from 'framer-motion';
// import { TrendingUp, DollarSign, BarChart3, Users, Target } from 'lucide-react';
// import { gsap } from 'gsap';
// import NeonCard from '../neon/NeonCard';
// import NeonBarChart from '../charts/NeonBarChart';
// import NeonLineChart from '../charts/NeonLineChart';
// import NeonGauge from '../charts/NeonGauge';
// import NeonRadar from '../charts/NeonRadar';

// interface PredictionResult {
//   predictedPrice: number;
//   confidence: number;
//   category: string;
//   marketData: {
//     averagePrice: number;
//     priceRange: { min: number; max: number };
//     marketTrend: 'up' | 'down' | 'stable';
//     demandLevel: 'high' | 'medium' | 'low';
//   };
//   competitors: Array<{
//     name: string;
//     price: number;
//     rating: number;
//     marketShare: number;
//   }>;
//   recommendations: {
//     optimalPrice: number;
//     priceStrategy: string;
//     expectedProfit: number;
//     riskLevel: 'low' | 'medium' | 'high';
//   };
// }

// interface ResultsDisplayProps {
//   result: PredictionResult;
//   onNewPrediction?: () => void;
// }

// const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onNewPrediction }) => {
//   const headerRef = useRef<HTMLDivElement>(null);
//   const analysisRef = useRef<HTMLDivElement>(null);
//   const marketRef = useRef<HTMLDivElement>(null);
//   const recommendationRef = useRef<HTMLDivElement>(null);
//   const competitorsRef = useRef<HTMLDivElement>(null);
//   const chartsRef = useRef<HTMLDivElement>(null);

//   const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
//   const formatPercentage = (value: number) => `${(value * 100).toFixed(1)}%`;

//   useEffect(() => {
//     const tl = gsap.timeline();

//     tl.fromTo(headerRef.current,
//       { y: -50, opacity: 0 },
//       { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
//     )
//     .fromTo(analysisRef.current,
//       { x: -100, opacity: 0 },
//       { x: 0, opacity: 1, duration: 0.6 },
//       '-=0.4'
//     )
//     .fromTo(marketRef.current,
//       { x: 100, opacity: 0 },
//       { x: 0, opacity: 1, duration: 0.6 },
//       '-=0.4'
//     )
//     .fromTo(recommendationRef.current,
//       { y: 50, opacity: 0 },
//       { y: 0, opacity: 1, duration: 0.6 },
//       '-=0.3'
//     )
//     .fromTo(competitorsRef.current,
//       { y: 50, opacity: 0 },
//       { y: 0, opacity: 1, duration: 0.6 },
//       '-=0.3'
//     )
//     .fromTo(chartsRef.current,
//       { scale: 0.9, opacity: 0 },
//       { scale: 1, opacity: 1, duration: 0.8 },
//       '-=0.3'
//     );
//   }, []);

//   // Prepare chart data
//   const competitorPrices = result.competitors.map(comp => ({
//     name: comp.name,
//     value: comp.price
//   }));

//   const marketTrends = [
//     { name: '6M ago', value: result.marketData.averagePrice * 0.85 },
//     { name: '3M ago', value: result.marketData.averagePrice * 0.92 },
//     { name: '1M ago', value: result.marketData.averagePrice * 0.98 },
//     { name: 'Now', value: result.marketData.averagePrice }
//   ];

//   const productAnalysis = [
//     { name: 'Quality', value: 85 },
//     { name: 'Price', value: result.confidence * 100 },
//     { name: 'Demand', value: result.marketData.demandLevel === 'high' ? 90 : result.marketData.demandLevel === 'medium' ? 70 : 50 },
//     { name: 'Competition', value: 100 - (result.competitors.length * 10) },
//     { name: 'Profit', value: (result.recommendations.expectedProfit / result.predictedPrice) * 100 }
//   ];

//   const getConfidenceColor = (confidence: number) => {
//     if (confidence >= 0.8) return 'yellow';
//     if (confidence >= 0.6) return 'yellow';
//     return 'yellow';
//   };

//   const getTrendColor = (trend: string) => {
//     switch (trend) {
//       case 'up': return 'yellow';
//       case 'down': return 'yellow';
//       default: return 'yellow';
//     }
//   };

//   const getRiskColor = (risk: string) => {
//     switch (risk) {
//       case 'low': return 'yellow';
//       case 'medium': return 'yellow';
//       case 'high': return 'yellow';
//       default: return 'yellow';
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="space-y-6"
//     >
//       {/* Header */}
//       <motion.div
//         ref={headerRef}
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//       >
//         <NeonCard borderColor="yellow" particleEffect>
//           <div className="text-center">
//             <motion.div
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 0.5, delay: 0.4 }}
//             >
//               <Target size={48} className="text-yellow-400 mx-auto mb-4" />
//             </motion.div>
//             <h2 className="text-2xl font-bold text-white mb-2">Prediction Results</h2>
//             <p className="text-gray-400">
//               AI-powered price analysis for your product
//             </p>
//           </div>
//         </NeonCard>
//       </motion.div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Product Analysis */}
//         <motion.div
//           ref={analysisRef}
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//         >
//           <NeonCard borderColor="yellow" innerGlow>
//             <div className="flex items-center mb-4">
//               <BarChart3 size={24} className="text-yellow-400 mr-3" />
//               <h3 className="text-xl font-semibold text-white">Product Analysis</h3>
//             </div>

//             <div className="space-y-4">
//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Predicted Price:</span>
//                 <span className="text-2xl font-bold text-yellow-400">
//                   {formatCurrency(result.predictedPrice)}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Confidence:</span>
//                 <motion.span
//                   className={`px-3 py-1 rounded-full text-sm font-semibold`}
//                   style={{
//                     backgroundColor: `var(--neon-${getConfidenceColor(result.confidence)})20`,
//                     color: `var(--neon-${getConfidenceColor(result.confidence)})`,
//                     border: `1px solid var(--neon-${getConfidenceColor(result.confidence)})`,
//                   }}
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ delay: 0.6 }}
//                 >
//                   {formatPercentage(result.confidence)}
//                 </motion.span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Category:</span>
//                 <span className="text-white font-semibold">{result.category}</span>
//               </div>
//             </div>
//           </NeonCard>
//         </motion.div>

//         {/* Market Data */}
//         <motion.div
//           ref={marketRef}
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//         >
//           <NeonCard borderColor="yellow" innerGlow>
//             <div className="flex items-center mb-4">
//               <TrendingUp size={24} className="text-yellow-400 mr-3" />
//               <h3 className="text-xl font-semibold text-white">Market Data</h3>
//             </div>

//             <div className="space-y-4">
//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Average Market Price:</span>
//                 <span className="text-white font-semibold">
//                   {formatCurrency(result.marketData.averagePrice)}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Price Range:</span>
//                 <span className="text-white font-semibold">
//                   {formatCurrency(result.marketData.priceRange.min)} - {formatCurrency(result.marketData.priceRange.max)}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Market Trend:</span>
//                 <motion.span
//                   className={`px-3 py-1 rounded-full text-sm font-semibold`}
//                   style={{
//                     backgroundColor: `var(--neon-${getTrendColor(result.marketData.marketTrend)})20`,
//                     color: `var(--neon-${getTrendColor(result.marketData.marketTrend)})`,
//                     border: `1px solid var(--neon-${getTrendColor(result.marketData.marketTrend)})`,
//                   }}
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ delay: 0.7 }}
//                 >
//                   {result.marketData.marketTrend.toUpperCase()}
//                 </motion.span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-gray-400">Demand Level:</span>
//                 <span className="text-white font-semibold capitalize">
//                   {result.marketData.demandLevel}
//                 </span>
//               </div>
//             </div>
//           </NeonCard>
//         </motion.div>
//       </div>

//       {/* Price Recommendation */}
//       <motion.div
//         ref={recommendationRef}
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.5 }}
//       >
//         <NeonCard borderColor="yellow" particleEffect>
//           <div className="flex items-center mb-4">
//             <DollarSign size={24} className="text-yellow-400 mr-3" />
//             <h3 className="text-xl font-semibold text-white">Price Recommendation</h3>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <p className="text-gray-400 text-sm mb-2">Optimal Price</p>
//               <p className="text-3xl font-bold text-yellow-400">
//                 {formatCurrency(result.recommendations.optimalPrice)}
//               </p>
//             </div>

//             <div className="text-center">
//               <p className="text-gray-400 text-sm mb-2">Strategy</p>
//               <p className="text-lg font-semibold text-white">
//                 {result.recommendations.priceStrategy}
//               </p>
//             </div>

//             <div className="text-center">
//               <p className="text-gray-400 text-sm mb-2">Expected Profit</p>
//               <p className="text-2xl font-bold text-yellow-400">
//                 {formatCurrency(result.recommendations.expectedProfit)}
//               </p>
//               <p className="text-sm text-gray-400 mt-1">
//                 Risk: <span style={{ color: `var(--neon-${getRiskColor(result.recommendations.riskLevel)})` }}>
//                   {result.recommendations.riskLevel.toUpperCase()}
//                 </span>
//               </p>
//             </div>
//           </div>
//         </NeonCard>
//       </motion.div>

//       {/* Competitors Table */}
//       <motion.div
//         ref={competitorsRef}
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         <NeonCard borderColor="yellow" innerGlow>
//           <div className="flex items-center mb-4">
//             <Users size={24} className="text-yellow-400 mr-3" />
//             <h3 className="text-xl font-semibold text-white">Competitor Analysis</h3>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-700">
//                   <th className="text-left py-3 px-4 text-gray-400 font-semibold">Competitor</th>
//                   <th className="text-left py-3 px-4 text-gray-400 font-semibold">Price</th>
//                   <th className="text-left py-3 px-4 text-gray-400 font-semibold">Rating</th>
//                   <th className="text-left py-3 px-4 text-gray-400 font-semibold">Market Share</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {result.competitors.map((competitor, index) => (
//                   <motion.tr
//                     key={competitor.name}
//                     className="border-b border-gray-800 hover:bg-surface/50 transition-colors"
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
//                   >
//                     <td className="py-3 px-4 text-white font-semibold">{competitor.name}</td>
//                     <td className="py-3 px-4 text-yellow-400 font-semibold">
//                       {formatCurrency(competitor.price)}
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="flex items-center">
//                         <span className="text-yellow-400 mr-1">★</span>
//                         <span className="text-white font-semibold">{competitor.rating.toFixed(1)}</span>
//                       </div>
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="flex items-center">
//                         <div className="w-16 bg-gray-700 rounded-full h-2 mr-3">
//                           <motion.div
//                             className="bg-yellow-500 h-2 rounded-full"
//                             initial={{ width: 0 }}
//                             animate={{ width: `${competitor.marketShare}%` }}
//                             transition={{ duration: 1, delay: 1 + index * 0.1 }}
//                           />
//                         </div>
//                         <span className="text-gray-400 text-sm">
//                           {formatPercentage(competitor.marketShare / 100)}
//                         </span>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </NeonCard>
//       </motion.div>

//       {/* Data Visualization Charts */}
//       <motion.div
//         ref={chartsRef}
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.7 }}
//       >
//         <NeonCard borderColor="yellow" innerGlow>
//           <div className="flex items-center mb-6">
//             <BarChart3 size={24} className="text-yellow-400 mr-3" />
//             <h3 className="text-xl font-semibold text-white">Data Visualization</h3>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* Competitor Prices Bar Chart */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6, delay: 0.8 }}
//             >
//               <h4 className="text-lg font-semibold text-white mb-4 text-center">Competitor Prices</h4>
//               <NeonBarChart
//                 data={competitorPrices}
//                 glowColor="#FFD700"
//                 height={250}
//               />
//             </motion.div>

//             {/* Market Trends Line Chart */}
//             <motion.div
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6, delay: 0.9 }}
//             >
//               <h4 className="text-lg font-semibold text-white mb-4 text-center">Market Trends</h4>
//               <NeonLineChart
//                 data={marketTrends}
//                 glowColor="#FFD700"
//                 height={250}
//               />
//             </motion.div>

//             {/* Price Confidence Gauge */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 1.0 }}
//               className="flex flex-col items-center"
//             >
//               <h4 className="text-lg font-semibold text-white mb-4 text-center">Price Confidence</h4>
//               <NeonGauge
//                 value={Math.round(result.confidence * 100)}
//                 max={100}
//                 glowColor="#FFD700"
//                 size={180}
//               />
//             </motion.div>

//             {/* Product Analysis Radar */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 1.1 }}
//             >
//               <h4 className="text-lg font-semibold text-white mb-4 text-center">Product Analysis</h4>
//               <NeonRadar
//                 data={productAnalysis}
//                 glowColor="#FFD700"
//               />
//             </motion.div>
//           </div>
//         </NeonCard>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default ResultsDisplay;

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  Users, 
  Target, 
  Tag,
  Shield,
  TrendingDown,
  Package,
  Star
} from 'lucide-react';
import type { UploadPredictionResponse } from '../../types/api.types';
import { formatCurrency, formatNumber } from '../../utils/formatters';

interface ResultsDisplayProps {
  result: UploadPredictionResponse;
  onNewPrediction?: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onNewPrediction }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const formatPercentage = (value: number) => `${value.toFixed(1)}%`;

  // Animation on mount
  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.result-card');
    if (cards) {
      cards.forEach((card, index) => {
        setTimeout(() => {
          (card as HTMLElement).style.opacity = '1';
          (card as HTMLElement).style.transform = 'translateY(0)';
        }, index * 100);
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Header Card */}
      <div 
        className="result-card bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg opacity-0 transform translate-y-4 transition-all duration-500"
        style={{ transitionDelay: '100ms' }}
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block p-3 bg-yellow-500/10 rounded-full mb-4"
          >
            <Target size={32} className="text-yellow-500" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">Price Prediction Results</h2>
          <p className="text-gray-400">
            AI-powered analysis for {result.product_analysis.product_name}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Analysis Card */}
        <div 
          className="result-card bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg opacity-0 transform translate-y-4 transition-all duration-500"
          style={{ transitionDelay: '200ms' }}
        >
          <div className="flex items-center mb-6">
            <div className="p-2 bg-yellow-500/10 rounded-lg mr-3">
              <Tag size={20} className="text-yellow-500" />
            </div>
            <h3 className="text-xl font-semibold text-white">Product Analysis</h3>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Product Name:</span>
              <span className="text-white font-semibold">{result.product_analysis.product_name}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">Category:</span>
              <span className="text-white font-semibold">{result.product_analysis.product_category}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">Confidence Score:</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${result.product_analysis.confidence_score}%` }}
                  />
                </div>
                <span className="font-semibold text-yellow-500">
                  {result.product_analysis.confidence_score}%
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <h4 className="text-gray-300 text-sm font-medium mb-2">Identified Tags:</h4>
              <div className="flex flex-wrap gap-2">
                {result.product_analysis.identified_tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Market Analysis Card */}
        <div 
          className="result-card bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg opacity-0 transform translate-y-4 transition-all duration-500"
          style={{ transitionDelay: '300ms' }}
        >
          <div className="flex items-center mb-6">
            <div className="p-2 bg-yellow-500/10 rounded-lg mr-3">
              <BarChart3 size={20} className="text-yellow-500" />
            </div>
            <h3 className="text-xl font-semibold text-white">Market Analysis</h3>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Products Found:</span>
              <span className="text-white font-semibold">{result.market_analysis.total_products_found}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">Average Price:</span>
              <span className="text-white font-semibold">
                {formatCurrency(result.market_analysis.average_price)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">Price Range:</span>
              <span className="text-white font-semibold">
                {formatCurrency(result.market_analysis.price_range[0])} - {formatCurrency(result.market_analysis.price_range[1])}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">Data Source:</span>
              <div className="flex items-center space-x-2">
                {result.market_analysis.marketplaces_analyzed.map((source, index) => (
                  <span 
                    key={index}
                    className="px-2 py-1 bg-gray-700 text-yellow-500 rounded text-xs font-medium"
                  >
                    {source}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Recommendation Card */}
      <div 
        className="result-card bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg opacity-0 transform translate-y-4 transition-all duration-500"
        style={{ transitionDelay: '400ms' }}
      >
        <div className="flex items-center mb-6">
          <div className="p-2 bg-yellow-500/10 rounded-lg mr-3">
            <DollarSign size={20} className="text-yellow-500" />
          </div>
          <h3 className="text-xl font-semibold text-white">Price Recommendation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Recommended Price</p>
            <p className="text-3xl font-bold text-yellow-500">
              {formatCurrency(result.price_recommendation.recommended_price)}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Your Total Cost</p>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(result.price_recommendation.your_total_cost)}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Potential Profit</p>
            <p className="text-2xl font-bold text-yellow-500">
              {formatCurrency(result.price_recommendation.potential_profit)}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Profit Margin</p>
            <p className="text-2xl font-bold text-yellow-500">
              {formatPercentage(result.price_recommendation.profit_percentage)}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-700 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Shield size={16} className="text-yellow-500" />
            <span className="text-gray-300">Confidence:</span>
            <span className="font-semibold text-yellow-500">
              {result.price_recommendation.confidence_level}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Package size={16} className="text-yellow-500" />
            <span className="text-gray-300">Analysis Source:</span>
            <span className="font-semibold text-yellow-500">
              {result.product_analysis.ai_analysis_source}
            </span>
          </div>
        </div>
      </div>

      {/* Competitive Analysis Card */}
      <div 
        className="result-card bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg opacity-0 transform translate-y-4 transition-all duration-500"
        style={{ transitionDelay: '500ms' }}
      >
        <div className="flex items-center mb-6">
          <div className="p-2 bg-yellow-500/10 rounded-lg mr-3">
            <Users size={20} className="text-yellow-500" />
          </div>
          <h3 className="text-xl font-semibold text-white">Competitive Analysis</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <TrendingDown size={20} className="text-red-400" />
              <p className="text-gray-400">Cheaper Than Yours</p>
            </div>
            <p className="text-3xl font-bold text-red-400">
              {result.competitive_analysis.cheaper_than_yours}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <TrendingUp size={20} className="text-green-400" />
              <p className="text-gray-400">More Expensive</p>
            </div>
            <p className="text-3xl font-bold text-green-400">
              {result.competitive_analysis.more_expensive_than_yours}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Target size={20} className="text-yellow-500" />
              <p className="text-gray-400">Competitiveness</p>
            </div>
            <p className={`text-2xl font-bold ${
              result.competitive_analysis.your_competitiveness === 'High' ? 'text-green-400' :
              result.competitive_analysis.your_competitiveness === 'Medium' ? 'text-yellow-500' : 'text-red-400'
            }`}>
              {result.competitive_analysis.your_competitiveness}
            </p>
          </div>
        </div>

        {/* Top Competitors Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Product</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Price</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Rating</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Seller</th>
              </tr>
            </thead>
            <tbody>
              {result.top_competitors.slice(0, 5).map((competitor, index) => (
                <tr key={index} className="border-b border-gray-800 hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="max-w-xs truncate" title={competitor.title}>
                      {competitor.title}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-yellow-500">
                      {formatCurrency(competitor.price)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <Star size={14} className="text-yellow-500 mr-1" />
                      <span className="text-white font-medium">{competitor.rating}</span>
                      <span className="text-gray-400 text-sm ml-2">({competitor.reviews} reviews)</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{competitor.seller}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;