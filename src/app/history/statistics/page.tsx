// // 'use client';

// // import React, { useMemo } from 'react';
// // import { motion } from 'framer-motion';
// // import dynamic from 'next/dynamic';
// // import { usePredictions } from '../../../hooks/usePredictions';
// // import NeonCard from '../../../components/neon/NeonCard';
// // import NeonLoader from '../../../components/neon/NeonLoader';
// // import ProtectedRoute from '../../../components/ProtectedRoute';

// // const NeonBarChart = dynamic(() => import('../../../components/charts/NeonBarChart'), { ssr: false });
// // const NeonLineChart = dynamic(() => import('../../../components/charts/NeonLineChart'), { ssr: false });
// // const NeonGauge = dynamic(() => import('../../../components/charts/NeonGauge'), { ssr: false });
// // const NeonRadar = dynamic(() => import('../../../components/charts/NeonRadar'), { ssr: false });

// // const StatisticsPage: React.FC = () => {
// //   const { predictions, stats, isLoading, isStatsLoading } = usePredictions();

// //   const chartData = useMemo(() => {
// //     if (!predictions.length) return { categoryData: [], trendData: [], radarData: [] };

// //     // Predictions by category
// //     const categoryMap = new Map<string, number>();
// //     predictions.forEach(prediction => {
// //       const category = prediction.?.category || 'Unknown';
// //       categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
// //     });
// //     const categoryData = Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }));

// //     // Prediction trends over time (last 30 days)
// //     const trendMap = new Map<string, number>();
// //     const thirtyDaysAgo = new Date();
// //     thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

// //     predictions
// //       .filter(p => new Date(p.createdAt) >= thirtyDaysAgo)
// //       .forEach(prediction => {
// //         const date = new Date(prediction.createdAt).toISOString().split('T')[0];
// //         trendMap.set(date, (trendMap.get(date) || 0) + 1);
// //       });

// //     const trendData = Array.from(trendMap.entries())
// //       .sort(([a], [b]) => a.localeCompare(b))
// //       .map(([name, value]) => ({ name, value }));

// //     // Performance metrics for radar
// //     const total = predictions.length;
// //     const completed = predictions.filter(p => p.status === 'completed').length;
// //     const accuracy = total > 0 ? (completed / total) * 100 : 0;
// //     const avgConfidence = stats?.averageConfidence || 0;
// //     const favoriteRate = total > 0 ? ((stats?.favoriteCount || 0) / total) * 100 : 0;
// //     const successRate = total > 0 ? ((stats?.completedPredictions || 0) / total) * 100 : 0;

// //     const radarData = [
// //       { name: 'Accuracy', value: accuracy },
// //       { name: 'Confidence', value: avgConfidence * 100 },
// //       { name: 'Favorites', value: favoriteRate },
// //       { name: 'Success Rate', value: successRate },
// //       { name: 'Completion', value: total > 0 ? (completed / total) * 100 : 0 },
// //     ];

// //     return { categoryData, trendData, radarData };
// //   }, [predictions, stats]);

// //   if (isLoading || isStatsLoading) {
// //     return (
// //       <div className="flex justify-center items-center min-h-screen">
// //         <NeonLoader />
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-8">
// //       <motion.div
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.5 }}
// //       >
// //         <h1
// //           className="text-2xl md:text-3xl font-bold text-white mb-8"
// //           style={{
// //             textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700',
// //           }}
// //         >
// //           Prediction Statistics
// //         </h1>

// //         {/* Stats Overview */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.1 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <div className="text-center">
// //                 <h3 className="text-yellow-400 font-semibold mb-2">Total Predictions</h3>
// //                 <p className="text-2xl font-bold text-white">{stats?.totalPredictions || 0}</p>
// //               </div>
// //             </NeonCard>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.2 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <div className="text-center">
// //                 <h3 className="text-yellow-400 font-semibold mb-2">Completed</h3>
// //                 <p className="text-2xl font-bold text-white">{stats?.completedPredictions || 0}</p>
// //               </div>
// //             </NeonCard>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.3 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <div className="text-center">
// //                 <h3 className="text-yellow-400 font-semibold mb-2">Failed</h3>
// //                 <p className="text-2xl font-bold text-white">{stats?.failedPredictions || 0}</p>
// //               </div>
// //             </NeonCard>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.4 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <div className="text-center">
// //                 <h3 className="text-yellow-400 font-semibold mb-2">Favorites</h3>
// //                 <p className="text-2xl font-bold text-white">{stats?.favoriteCount || 0}</p>
// //               </div>
// //             </NeonCard>
// //           </motion.div>
// //         </div>

// //         {/* Charts Grid */}
// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //           {/* Bar Chart - Predictions by Category */}
// //           <motion.div
// //             initial={{ opacity: 0, x: -20 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ delay: 0.5 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <h2 className="text-xl font-bold text-white mb-4">Predictions by Category</h2>
// //               {chartData.categoryData.length > 0 ? (
// //                 <NeonBarChart data={chartData.categoryData} height={300} />
// //               ) : (
// //                 <div className="flex items-center justify-center h-64">
// //                   <p className="text-gray-400">No data available</p>
// //                 </div>
// //               )}
// //             </NeonCard>
// //           </motion.div>

// //           {/* Line Chart - Prediction Trends */}
// //           <motion.div
// //             initial={{ opacity: 0, x: 20 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ delay: 0.6 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <h2 className="text-xl font-bold text-white mb-4">Prediction Trends (30 Days)</h2>
// //               {chartData.trendData.length > 0 ? (
// //                 <NeonLineChart data={chartData.trendData} height={300} />
// //               ) : (
// //                 <div className="flex items-center justify-center h-64">
// //                   <p className="text-gray-400">No recent data</p>
// //                 </div>
// //               )}
// //             </NeonCard>
// //           </motion.div>

// //           {/* Gauge - Average Confidence */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.7 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <div className="text-center">
// //                 <h2 className="text-xl font-bold text-white mb-4">Average Confidence</h2>
// //                 <NeonGauge
// //                   value={Math.round((stats?.averageConfidence || 0) * 100)}
// //                   max={100}
// //                   size={200}
// //                 />
// //               </div>
// //             </NeonCard>
// //           </motion.div>

// //           {/* Radar Chart - Performance Metrics */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.8 }}
// //           >
// //             <NeonCard borderColor="yellow" innerGlow>
// //               <h2 className="text-xl font-bold text-white mb-4 text-center">Performance Metrics</h2>
// //               <NeonRadar data={chartData.radarData} />
// //             </NeonCard>
// //           </motion.div>
// //         </div>
// //       </motion.div>
// //     </div>
// //   );
// // };

// // const StatisticsPageContent: React.FC = () => {
// //   return (
// //     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
// //       <StatisticsPage />
// //     </ProtectedRoute>
// //   );
// // };

// // export default StatisticsPageContent;



// 'use client';

// import React, { useMemo } from 'react';
// import { motion } from 'framer-motion';
// import dynamic from 'next/dynamic';
// import { usePredictions } from '../../../hooks/usePredictions';
// import NeonCard from '../../../components/neon/NeonCard';
// import NeonLoader from '../../../components/neon/NeonLoader';
// import ProtectedRoute from '../../../components/ProtectedRoute';
// import { BarChart3, LineChart, TrendingUp, Target, DollarSign, Calendar, PieChart } from 'lucide-react';

// const NeonBarChart = dynamic(() => import('../../../components/charts/NeonBarChart'), { ssr: false });
// const NeonLineChart = dynamic(() => import('../../../components/charts/NeonLineChart'), { ssr: false });
// const NeonGauge = dynamic(() => import('../../../components/charts/NeonGauge'), { ssr: false });
// const NeonRadar = dynamic(() => import('../../../components/charts/NeonRadar'), { ssr: false });

// const StatisticsPage: React.FC = () => {
//   const { predictions, stats, isLoading, isStatsLoading } = usePredictions();

//   // Format currency
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   // Format percentage
//   const formatPercentage = (value: number) => {
//     return `${value.toFixed(1)}%`;
//   };

//   const chartData = useMemo(() => {
//     if (!predictions.length) return { 
//       categoryData: [], 
//       trendData: [], 
//       radarData: [],
//       profitData: [],
//       priceData: []
//     };

//     // 1. Predictions by category
//     const categoryMap = new Map<string, number>();
//     predictions.forEach(prediction => {
//       const category = prediction.product_category || 'Unknown';
//       categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
//     });
    
//     const categoryData = Array.from(categoryMap.entries())
//       .sort(([,a], [,b]) => b - a)
//       .slice(0, 5) // Top 5 categories
//       .map(([name, value]) => ({ name, value }));

//     // 2. Profit distribution (histogram)
//     const profitBins = new Map<string, number>();
//     predictions.forEach(prediction => {
//       const profit = prediction.price_recommendation.profit_percentage;
//       let bin = '';
      
//       if (profit < 0) bin = 'Loss';
//       else if (profit < 10) bin = '0-10%';
//       else if (profit < 20) bin = '10-20%';
//       else if (profit < 30) bin = '20-30%';
//       else if (profit < 50) bin = '30-50%';
//       else bin = '50%+';
      
//       profitBins.set(bin, (profitBins.get(bin) || 0) + 1);
//     });
    
//     const profitData = Array.from(profitBins.entries())
//       .map(([name, value]) => ({ name, value }));

//     // 3. Prediction trends over time (last 7 days)
//     const trendMap = new Map<string, number>();
//     const sevenDaysAgo = new Date();
//     sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

//     predictions
//       .filter(p => new Date(p.created_at) >= sevenDaysAgo)
//       .forEach(prediction => {
//         const date = new Date(prediction.created_at).toLocaleDateString('en-US', {
//           month: 'short',
//           day: 'numeric'
//         });
//         trendMap.set(date, (trendMap.get(date) || 0) + 1);
//       });

//     const trendData = Array.from(trendMap.entries())
//       .sort(([a], [b]) => {
//         const dateA = new Date(a);
//         const dateB = new Date(b);
//         return dateA.getTime() - dateB.getTime();
//       })
//       .map(([name, value]) => ({ name, value }));

//     // 4. Price vs Profit scatter data
//     const priceData = predictions
//       .filter(p => p.price_recommendation.recommended_price > 0)
//       .slice(0, 20) // Limit for performance
//       .map(prediction => ({
//         name: prediction.product_name.substring(0, 15) + '...',
//         price: prediction.price_recommendation.recommended_price,
//         profit: prediction.price_recommendation.profit_percentage,
//         category: prediction.product_category
//       }));

//     // 5. Performance metrics for radar (using actual stats)
//     const radarData = [
//       { 
//         name: 'Profit %', 
//         value: stats?.profit_analysis?.average_profit_percentage || 0 
//       },
//       { 
//         name: 'Confidence', 
//         value: predictions.length > 0 
//           ? predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length 
//           : 0 
//       },
//       { 
//         name: 'Success Rate', 
//         value: 85 // Assuming success rate from completed predictions
//       },
//       { 
//         name: 'Market Fit', 
//         value: predictions.length > 0
//           ? predictions.filter(p => 
//               p.competitive_analysis.competitiveness === 'High' || 
//               p.competitive_analysis.competitiveness === 'Very High'
//             ).length / predictions.length * 100
//           : 0
//       },
//       { 
//         name: 'Consistency', 
//         value: 75 // Placeholder for prediction consistency
//       },
//     ];

//     return { 
//       categoryData, 
//       trendData, 
//       radarData, 
//       profitData,
//       priceData 
//     };
//   }, [predictions, stats]);

//   if (isLoading || isStatsLoading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <NeonLoader />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8 p-4 md:p-6">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//             Performance Analytics
//           </h1>
//           <p className="text-gray-300">
//             Detailed insights and statistics from your predictions
//           </p>
//         </div>

//         {/* Stats Overview Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.1 }}
//           >
//             <NeonCard borderColor="yellow" innerGlow className="h-full">
//               <div className="flex items-center space-x-4">
//                 <div className="p-3 rounded-full bg-yellow-500/20">
//                   <BarChart3 className="w-6 h-6 text-yellow-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-gray-400 text-sm">Total Predictions</h3>
//                   <p className="text-2xl font-bold text-white">
//                     {stats?.overview?.total_predictions || predictions.length}
//                   </p>
//                 </div>
//               </div>
//             </NeonCard>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             <NeonCard borderColor="green" innerGlow className="h-full">
//               <div className="flex items-center space-x-4">
//                 <div className="p-3 rounded-full bg-green-500/20">
//                   <TrendingUp className="w-6 h-6 text-green-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-gray-400 text-sm">Avg Profit %</h3>
//                   <p className="text-2xl font-bold text-white">
//                     {stats?.profit_analysis?.average_profit_percentage 
//                       ? formatPercentage(stats.profit_analysis.average_profit_percentage)
//                       : '0%'
//                     }
//                   </p>
//                 </div>
//               </div>
//             </NeonCard>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             <NeonCard borderColor="blue" innerGlow className="h-full">
//               <div className="flex items-center space-x-4">
//                 <div className="p-3 rounded-full bg-blue-500/20">
//                   <DollarSign className="w-6 h-6 text-blue-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-gray-400 text-sm">Avg Price</h3>
//                   <p className="text-2xl font-bold text-white">
//                     {stats?.profit_analysis?.average_recommended_price
//                       ? formatCurrency(stats.profit_analysis.average_recommended_price)
//                       : '$0.00'
//                     }
//                   </p>
//                 </div>
//               </div>
//             </NeonCard>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             <NeonCard borderColor="purple" innerGlow className="h-full">
//               <div className="flex items-center space-x-4">
//                 <div className="p-3 rounded-full bg-purple-500/20">
//                   <Target className="w-6 h-6 text-purple-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-gray-400 text-sm">Total Potential Profit</h3>
//                   <p className="text-2xl font-bold text-white">
//                     {stats?.profit_analysis?.total_potential_profit
//                       ? formatCurrency(stats.profit_analysis.total_potential_profit)
//                       : '$0.00'
//                     }
//                   </p>
//                 </div>
//               </div>
//             </NeonCard>
//           </motion.div>
//         </div>

//         {/* Main Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* Bar Chart - Top Categories */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.5 }}
//             className="h-full"
//           >
//             <NeonCard borderColor="yellow" innerGlow className="h-full">
//               <div className="flex items-center justify-between mb-6">
//                 <div>
//                   <h2 className="text-xl font-bold text-white">Top Product Categories</h2>
//                   <p className="text-gray-400 text-sm">Most analyzed product types</p>
//                 </div>
//                 <PieChart className="w-6 h-6 text-yellow-400" />
//               </div>
//               {chartData.categoryData.length > 0 ? (
//                 <div className="h-64">
//                   <NeonBarChart 
//                     data={chartData.categoryData} 
//                     height={250}
//                     colors={['#FFD700', '#FFC107', '#FF9800', '#FF5722', '#FF4081']}
//                   />
//                 </div>
//               ) : (
//                 <div className="flex items-center justify-center h-64">
//                   <p className="text-gray-400">No category data available</p>
//                 </div>
//               )}
//             </NeonCard>
//           </motion.div>

//           {/* Line Chart - Daily Activity */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.6 }}
//             className="h-full"
//           >
//             <NeonCard borderColor="blue" innerGlow className="h-full">
//               <div className="flex items-center justify-between mb-6">
//                 <div>
//                   <h2 className="text-xl font-bold text-white">Daily Activity</h2>
//                   <p className="text-gray-400 text-sm">Predictions made in last 7 days</p>
//                 </div>
//                 <LineChart className="w-6 h-6 text-blue-400" />
//               </div>
//               {chartData.trendData.length > 0 ? (
//                 <div className="h-64">
//                   <NeonLineChart 
//                     data={chartData.trendData} 
//                     height={250}
//                     colors={['#3B82F6', '#60A5FA']}
//                   />
//                 </div>
//               ) : (
//                 <div className="flex items-center justify-center h-64">
//                   <p className="text-gray-400">No recent activity</p>
//                 </div>
//               )}
//             </NeonCard>
//           </motion.div>
//         </div>

//         {/* Secondary Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Gauge - Average Confidence */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.7 }}
//             className="h-full"
//           >
//             <NeonCard borderColor="green" innerGlow className="h-full">
//               <div className="text-center">
//                 <div className="flex items-center justify-center space-x-2 mb-4">
//                   <Target className="w-6 h-6 text-green-400" />
//                   <h2 className="text-xl font-bold text-white">Average Confidence</h2>
//                 </div>
//                 {predictions.length > 0 ? (
//                   <>
//                     <NeonGauge
//                       value={Math.round(
//                         predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length
//                       )}
//                       max={100}
//                       size={200}
//                       colors={['#10B981', '#34D399', '#6EE7B7']}
//                     />
//                     <p className="text-gray-300 mt-4">
//                       Based on {predictions.length} predictions
//                     </p>
//                   </>
//                 ) : (
//                   <div className="flex items-center justify-center h-64">
//                     <p className="text-gray-400">No confidence data</p>
//                   </div>
//                 )}
//               </div>
//             </NeonCard>
//           </motion.div>

//           {/* Radar Chart - Performance */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8 }}
//             className="lg:col-span-2"
//           >
//             <NeonCard borderColor="purple" innerGlow className="h-full">
//               <div className="flex items-center justify-between mb-6">
//                 <div>
//                   <h2 className="text-xl font-bold text-white">Performance Metrics</h2>
//                   <p className="text-gray-400 text-sm">Overall prediction performance</p>
//                 </div>
//                 <BarChart3 className="w-6 h-6 text-purple-400" />
//               </div>
//               {predictions.length > 0 ? (
//                 <div className="h-64">
//                   <NeonRadar 
//                     data={chartData.radarData} 
//                     size={250}
//                     colors={['#8B5CF6', '#A78BFA']}
//                   />
//                 </div>
//               ) : (
//                 <div className="flex items-center justify-center h-64">
//                   <p className="text-gray-400">No performance data</p>
//                 </div>
//               )}
//             </NeonCard>
//           </motion.div>
//         </div>

//         {/* Profit Distribution */}
//         {chartData.profitData.length > 0 && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.9 }}
//             className="mt-8"
//           >
//             <NeonCard borderColor="orange" innerGlow>
//               <div className="flex items-center justify-between mb-6">
//                 <div>
//                   <h2 className="text-xl font-bold text-white">Profit Distribution</h2>
//                   <p className="text-gray-400 text-sm">How your predictions are performing</p>
//                 </div>
//                 <TrendingUp className="w-6 h-6 text-orange-400" />
//               </div>
//               <div className="h-64">
//                 <NeonBarChart 
//                   data={chartData.profitData} 
//                   height={250}
//                   colors={['#F97316', '#FB923C', '#FDBA74']}
//                   horizontal
//                 />
//               </div>
//             </NeonCard>
//           </motion.div>
//         )}

//         {/* Insights Section */}
//         {stats?.product_insights?.top_categories && stats.product_insights.top_categories.length > 0 && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.0 }}
//             className="mt-8"
//           >
//             <NeonCard borderColor="cyan" innerGlow>
//               <h2 className="text-xl font-bold text-white mb-6">Product Insights</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h3 className="text-lg font-semibold text-cyan-400 mb-4">Top Categories</h3>
//                   <div className="space-y-3">
//                     {stats.product_insights.top_categories.slice(0, 5).map((category, index) => (
//                       <div key={index} className="flex items-center justify-between">
//                         <span className="text-gray-300">{category.category}</span>
//                         <span className="text-white font-bold">{category.prediction_count} predictions</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
                
//                 {stats.product_insights.most_analyzed_product && (
//                   <div>
//                     <h3 className="text-lg font-semibold text-cyan-400 mb-4">Most Analyzed Product</h3>
//                     <div className="p-4 bg-gray-800/50 rounded-lg">
//                       <h4 className="text-white font-bold mb-2">
//                         {stats.product_insights.most_analyzed_product.product_name}
//                       </h4>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <p className="text-gray-400 text-sm">Analysis Count</p>
//                           <p className="text-white font-bold">
//                             {stats.product_insights.most_analyzed_product.analysis_count}
//                           </p>
//                         </div>
//                         <div>
//                           <p className="text-gray-400 text-sm">Average Price</p>
//                           <p className="text-white font-bold">
//                             {formatCurrency(stats.product_insights.most_analyzed_product.average_price)}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </NeonCard>
//           </motion.div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// const StatisticsPageContent: React.FC = () => {
//   return (
//     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
//       <StatisticsPage />
//     </ProtectedRoute>
//   );
// };

// export default StatisticsPageContent;


'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { usePredictions } from '../../../hooks/usePredictions';
import Card from '../../../components/Card';
import Loader from '../../../components/Loader';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { 
  BarChart3, 
  LineChart, 
  TrendingUp, 
  Target, 
  DollarSign, 
  Package, 
  PieChart,
  Calendar,
  Award,
  TrendingDown,
  Users
} from 'lucide-react';

const BarChartComponent = dynamic(() => import('../../../components/charts/NeonBarChart'), { ssr: false });
const LineChartComponent = dynamic(() => import('../../../components/charts/NeonLineChart'), { ssr: false });
const GaugeChart = dynamic(() => import('../../../components/charts/NeonGauge'), { ssr: false });
const RadarChartComponent = dynamic(() => import('../../../components/charts/NeonRadar'), { ssr: false });

const StatisticsPage: React.FC = () => {
  const { predictions, stats, isLoading, isStatsLoading } = usePredictions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const chartData = useMemo(() => {
    if (!predictions.length) return { 
      categoryData: [], 
      trendData: [], 
      radarData: [],
      profitData: []
    };

    // 1. Predictions by category
    const categoryMap = new Map<string, number>();
    predictions.forEach(prediction => {
      const category = prediction.product_category || 'Unknown';
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    });
    
    const categoryData = Array.from(categoryMap.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([name, value]) => ({ name, value }));

    // 2. Profit distribution
    const profitBins = new Map<string, number>();
    predictions.forEach(prediction => {
      const profit = prediction.price_recommendation.profit_percentage;
      let bin = '';
      
      if (profit < 0) bin = 'Loss';
      else if (profit < 10) bin = '0-10%';
      else if (profit < 20) bin = '10-20%';
      else if (profit < 30) bin = '20-30%';
      else bin = '30%+';
      
      profitBins.set(bin, (profitBins.get(bin) || 0) + 1);
    });
    
    const profitData = Array.from(profitBins.entries())
      .map(([name, value]) => ({ name, value }));

    // 3. Daily activity (last 7 days)
    const trendMap = new Map<string, number>();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    predictions
      .filter(p => new Date(p.created_at) >= sevenDaysAgo)
      .forEach(prediction => {
        const date = new Date(prediction.created_at).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        });
        trendMap.set(date, (trendMap.get(date) || 0) + 1);
      });

    // Fill missing days
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
      if (!trendMap.has(dateStr)) {
        trendMap.set(dateStr, 0);
      }
    }

    const trendData = Array.from(trendMap.entries())
      .sort(([a], [b]) => {
        const [monthA, dayA] = a.split(' ');
        const [monthB, dayB] = b.split(' ');
        return parseInt(dayA) - parseInt(dayB);
      })
      .map(([name, value]) => ({ name, value }));

    // 4. Performance metrics for radar
    const radarData = [
      { 
        name: 'Profit', 
        value: stats?.profit_analysis?.average_profit_percentage || 0 
      },
      { 
        name: 'Confidence', 
        value: predictions.length > 0 
          ? predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length 
          : 0 
      },
      { 
        name: 'Success', 
        value: 85 // Placeholder
      },
      { 
        name: 'Market', 
        value: predictions.length > 0
          ? predictions.filter(p => 
              p.competitive_analysis.competitiveness === 'High' || 
              p.competitive_analysis.competitiveness === 'Very High'
            ).length / predictions.length * 100
          : 0
      },
      { 
        name: 'Growth', 
        value: trendData.length > 1 
          ? ((trendData[trendData.length - 1].value - trendData[0].value) / trendData[0].value * 100) || 0 
          : 0
      },
    ];

    return { 
      categoryData, 
      trendData, 
      radarData, 
      profitData 
    };
  }, [predictions, stats]);

  if (isLoading || isStatsLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="xl" variant="spinner" text="Loading statistics..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Performance Analytics
          </h1>
          <p className="text-gray-300">
            Detailed insights from your price predictions
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: Package,
              label: 'Total Predictions',
              value: stats?.overview?.total_predictions || predictions.length,
              color: 'yellow',
              suffix: ''
            },
            {
              icon: TrendingUp,
              label: 'Avg Profit %',
              value: stats?.profit_analysis?.average_profit_percentage || 0,
              color: 'green',
              suffix: '%'
            },
            {
              icon: DollarSign,
              label: 'Avg Price',
              value: stats?.profit_analysis?.average_recommended_price || 0,
              color: 'blue',
              suffix: '',
              isCurrency: true
            },
            {
              icon: Target,
              label: 'Total Profit',
              value: stats?.profit_analysis?.total_potential_profit || 0,
              color: 'purple',
              suffix: '',
              isCurrency: true
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * (index + 1) }}
            >
              <Card className="h-full hover:border-yellow-500/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-${stat.color}-500/10`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-white text-2xl font-bold">
                      {stat.isCurrency 
                        ? formatCurrency(stat.value)
                        : `${stat.value}${stat.suffix}`
                      }
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Category Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Top Categories</h2>
                  <p className="text-gray-400 text-sm">Most analyzed product types</p>
                </div>
                <PieChart className="w-6 h-6 text-yellow-400" />
              </div>
              {chartData.categoryData.length > 0 ? (
                <BarChartComponent 
                  data={chartData.categoryData} 
                  height={250}
                />
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-gray-400">No category data available</p>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Trend Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Daily Activity</h2>
                  <p className="text-gray-400 text-sm">Predictions in last 7 days</p>
                </div>
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              {chartData.trendData.length > 0 ? (
                <LineChartComponent 
                  data={chartData.trendData} 
                  height={250}
                />
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-gray-400">No recent activity</p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        {/* Bottom Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Gauge Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="h-full flex flex-col items-center justify-center p-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Target className="w-5 h-5 text-yellow-400" />
                  <h2 className="text-xl font-bold text-white">Average Confidence</h2>
                </div>
                <p className="text-gray-400 text-sm">Based on {predictions.length} predictions</p>
              </div>
              {predictions.length > 0 ? (
                <GaugeChart
                  value={Math.round(
                    predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length
                  )}
                  max={100}
                  size={200}
                  label="Confidence"
                />
              ) : (
                <div className="flex items-center justify-center h-48">
                  <p className="text-gray-400">No confidence data</p>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Profit Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="lg:col-span-2"
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Profit Distribution</h2>
                  <p className="text-gray-400 text-sm">How your predictions are performing</p>
                </div>
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              {chartData.profitData.length > 0 ? (
                <BarChartComponent 
                  data={chartData.profitData} 
                  height={250}
                  horizontal
                />
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-gray-400">No profit data available</p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        {/* Performance Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card className="h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Performance Metrics</h2>
                <p className="text-gray-400 text-sm">Overall prediction performance analysis</p>
              </div>
              <Award className="w-6 h-6 text-purple-400" />
            </div>
            {predictions.length > 0 ? (
              <div className="h-80">
                <RadarChartComponent 
                  data={chartData.radarData} 
                  height={300}
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-400">No performance data</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Insights Section */}
        {stats?.product_insights && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mt-8"
          >
            <Card>
              <h2 className="text-xl font-bold text-white mb-6">Product Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Top Categories */}
                <div>
                  <h3 className="text-lg font-semibold text-yellow-500 mb-4">Top Categories</h3>
                  <div className="space-y-3">
                    {stats.product_insights.top_categories?.slice(0, 5).map((category, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-yellow-500' : 'bg-gray-500'}`} />
                          <span className="text-white">{category.category}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-yellow-400 font-bold">{category.prediction_count}</span>
                          <span className="text-gray-400 text-sm ml-2">predictions</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Most Analyzed Product */}
                {stats.product_insights.most_analyzed_product && (
                  <div>
                    <h3 className="text-lg font-semibold text-yellow-500 mb-4">Most Analyzed Product</h3>
                    <div className="p-4 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-white font-bold text-lg">
                          {stats.product_insights.most_analyzed_product.product_name}
                        </h4>
                        <div className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                          {stats.product_insights.most_analyzed_product.analysis_count} times
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Analysis Count</p>
                          <p className="text-white font-bold text-xl">
                            {stats.product_insights.most_analyzed_product.analysis_count}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Average Price</p>
                          <p className="text-white font-bold text-xl">
                            {formatCurrency(stats.product_insights.most_analyzed_product.average_price)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

const StatisticsPageContent: React.FC = () => {
  return (
    <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
      <StatisticsPage />
    </ProtectedRoute>
  );
};

export default StatisticsPageContent;