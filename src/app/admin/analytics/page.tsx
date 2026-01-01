// 'use client';
// export const dynamic = 'force-dynamic';


// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import DynamicImport from 'next/dynamic';
// import NeonCard from '../../../components/neon/NeonCard';
// import NeonLoader from '../../../components/neon/NeonLoader';
// import { adminService } from '../../../services/admin';
// import { Analytics, MostSearchedItem, PriceTrend, UserStatsAdmin } from '../../../types/api.types';
// import { useAuthStore } from '../../../stores/auth.store';

// const NeonBarChart = DynamicImport(() => import('../../../components/charts/NeonBarChart'), { ssr: false });
// const NeonLineChart = DynamicImport(() => import('../../../components/charts/NeonLineChart'), { ssr: false });
// const NeonRadar = DynamicImport(() => import('../../../components/charts/NeonRadar'), { ssr: false });

// const AnalyticsPage: React.FC = () => {
//   const { user } = useAuthStore();
//   const [analytics, setAnalytics] = useState<Analytics | null>(null);
//   const [mostSearched, setMostSearched] = useState<MostSearchedItem[]>([]);
//   const [priceTrends, setPriceTrends] = useState<PriceTrend[]>([]);
//   const [userStats, setUserStats] = useState<UserStatsAdmin[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user?.role !== 'ADMIN') return;
//     fetchAnalytics();
//   }, [user]);

//   const fetchAnalytics = async () => {
//     try {
//       setLoading(true);
//       const [analyticsData, mostSearchedData, priceTrendsData, userStatsData] = await Promise.all([
//         adminService.getAnalytics(),
//         adminService.getMostSearched(10),
//         adminService.getPriceTrends(),
//         // For user stats, we need to get for all users, but API is per user. Maybe skip or get for top users.
//         // For now, create mock data for radar
//         Promise.resolve([] as UserStatsAdmin[])
//       ]);

//       setAnalytics(analyticsData);
//       setMostSearched(mostSearchedData);
//       setPriceTrends(priceTrendsData);
//       // Mock user stats for radar
//       setUserStats([
//         { userId: '1', userName: 'User1', predictionCount: 50, favoriteCount: 10, lastActivity: '2023-01-01' },
//         { userId: '2', userName: 'User2', predictionCount: 30, favoriteCount: 5, lastActivity: '2023-01-02' },
//         { userId: '3', userName: 'User3', predictionCount: 20, favoriteCount: 8, lastActivity: '2023-01-03' },
//         { userId: '4', userName: 'User4', predictionCount: 40, favoriteCount: 12, lastActivity: '2023-01-04' },
//         { userId: '5', userName: 'User5', predictionCount: 25, favoriteCount: 6, lastActivity: '2023-01-05' },
//       ]);
//     } catch (error) {
//       console.error('Failed to fetch analytics:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <NeonCard>
//         <p className="text-white text-center">Access denied. Admin role required.</p>
//       </NeonCard>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <NeonLoader />
//       </div>
//     );
//   }

//   // Prepare data for charts
//   const mostSearchedData = mostSearched.map(item => ({
//     name: item.query,
//     value: item.count
//   }));

//   const priceTrendsData = priceTrends.map(trend => ({
//     name: new Date(trend.date).toLocaleDateString(),
//     value: trend.averagePrice
//   }));

//   const userStatsData = userStats.map(stat => ({
//     name: stat.userName,
//     value: stat.predictionCount
//   }));

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="min-h-screen bg-dark-gradient p-6 space-y-6"
//     >
//       <h1
//         className="text-2xl md:text-3xl font-bold text-white"
//         style={{
//           textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700',
//         }}
//       >
//         Analytics Dashboard
//       </h1>

//       {/* KPI Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <NeonCard borderColor="yellow">
//           <div className="text-center">
//             <h3 className="text-lg font-semibold text-yellow-400 mb-2">Total Users</h3>
//             <p className="text-2xl md:text-3xl font-bold text-white">{analytics?.totalUsers || 0}</p>
//           </div>
//         </NeonCard>
//         <NeonCard borderColor="yellow">
//           <div className="text-center">
//             <h3 className="text-lg font-semibold text-yellow-400 mb-2">Total Predictions</h3>
//             <p className="text-2xl md:text-3xl font-bold text-white">{analytics?.totalPredictions || 0}</p>
//           </div>
//         </NeonCard>
//         <NeonCard borderColor="yellow">
//           <div className="text-center">
//             <h3 className="text-lg font-semibold text-yellow-400 mb-2">Revenue</h3>
//             <p className="text-2xl md:text-3xl font-bold text-white">${analytics?.revenue || 0}</p>
//           </div>
//         </NeonCard>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Most Searched Products */}
//         <NeonCard borderColor="yellow" innerGlow>
//           <h3 className="text-xl font-semibold text-white mb-4">Most Searched Products</h3>
//           <NeonBarChart data={mostSearchedData} height={300} />
//         </NeonCard>

//         {/* Price Trends */}
//         <NeonCard borderColor="yellow" innerGlow>
//           <h3 className="text-xl font-semibold text-white mb-4">Price Trends</h3>
//           <NeonLineChart data={priceTrendsData} height={300} />
//         </NeonCard>

//         {/* User Statistics Radar */}
//         <NeonCard borderColor="yellow" innerGlow>
//           <h3 className="text-xl font-semibold text-white mb-4">User Statistics</h3>
//           <NeonRadar data={userStatsData} />
//         </NeonCard>

//         {/* Prediction Activity Heat Map */}
//         <NeonCard borderColor="yellow" innerGlow>
//           <h3 className="text-xl font-semibold text-white mb-4">Prediction Activity Heat Map</h3>
//           <div className="h-64 flex items-center justify-center">
//             <div className="grid grid-cols-7 gap-1">
//               {Array.from({ length: 49 }, (_, i) => (
//                 <motion.div
//                   key={i}
//                   className="w-6 h-6 rounded"
//                   style={{
//                     backgroundColor: `rgba(255, 215, 0, ${Math.random() * 0.8 + 0.2})`,
//                     boxShadow: `0 0 5px rgba(255, 215, 0, ${Math.random() * 0.5 + 0.5})`
//                   }}
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ delay: i * 0.01 }}
//                 />
//               ))}
//             </div>
//           </div>
//         </NeonCard>
//       </div>
//     </motion.div>
//   );
// };

// export default AnalyticsPage;


// 'use client';
// export const dynamic = 'force-dynamic';

// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import DynamicImport from 'next/dynamic';
// import { adminService } from '../../../services/admin';
// import { 
//   AdminAnalytics, 
//   MostSearchedProduct, 
//   PriceTrendsResponse,
//   UserStatsResponse,
//   AdminPredictionsResponse 
// } from '../../../types/api.types';
// import { useAuthStore } from '../../../stores/auth.store';
// import { formatCurrency, formatDate, formatNumber } from '../../../utils/formatters';

// // Import charts dynamically
// const BarChart = DynamicImport(() => import('../../../components/charts/BarChart'), { ssr: false });
// const LineChart = DynamicImport(() => import('../../../components/charts/LineChart'), { ssr: false });
// const PieChart = DynamicImport(() => import('../../../components/charts/PieChart'), { ssr: false });

// const AnalyticsPage: React.FC = () => {
//   const { user } = useAuthStore();
//   const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
//   const [mostSearched, setMostSearched] = useState<MostSearchedProduct[]>([]);
//   const [priceTrends, setPriceTrends] = useState<PriceTrendsResponse | null>(null);
//   const [userStats, setUserStats] = useState<UserStatsResponse | null>(null);
//   const [predictions, setPredictions] = useState<AdminPredictionsResponse | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('overview');

//   useEffect(() => {
//     if (user?.role !== 'ADMIN') return;
//     fetchAnalytics();
//   }, [user]);

//   const fetchAnalytics = async () => {
//     try {
//       setLoading(true);
      
//       const [
//         analyticsData, 
//         mostSearchedData, 
//         priceTrendsData, 
//         userStatsData,
//         predictionsData
//       ] = await Promise.all([
//         adminService.getAnalytics(),
//         adminService.getMostSearched(10),
//         adminService.getPriceTrends(),
//         adminService.getUserStatistics(),
//         adminService.getPredictions(1, 5) // Get first 5 recent predictions
//       ]);

//       setAnalytics(analyticsData);
//       setMostSearched(mostSearchedData);
//       setPriceTrends(priceTrendsData);
//       setUserStats(userStatsData);
//       setPredictions(predictionsData);
//     } catch (error) {
//       console.error('Failed to fetch analytics:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="bg-gray-800 p-8 rounded-lg border border-yellow-500">
//           <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
//           <p className="text-gray-300">Admin role required to access this page.</p>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="flex flex-col items-center">
//           <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
//           <p className="mt-4 text-gray-300">Loading analytics...</p>
//         </div>
//       </div>
//     );
//   }

//   // Prepare data for charts
//   const mostSearchedChartData = mostSearched.map(item => ({
//     name: item.product_name.length > 20 ? item.product_name.substring(0, 20) + '...' : item.product_name,
//     value: item.search_count,
//     avgPrice: item.average_price
//   }));

//   const priceDistributionData = priceTrends?.price_distribution.map(item => ({
//     name: `$${item.price_range} range`,
//     value: item.count,
//     average: item.average_price
//   })) || [];

//   const userDistributionData = userStats ? [
//     { name: 'Admins', value: userStats.user_breakdown.admins, color: '#F59E0B' },
//     { name: 'Sellers', value: userStats.user_breakdown.sellers, color: '#D97706' },
//     { name: 'Users', value: userStats.user_breakdown.regular_users, color: '#B45309' }
//   ] : [];

//   const topUsersData = userStats?.top_active_users.slice(0, 5).map(user => ({
//     name: user.user_name,
//     value: user.prediction_count,
//     email: user.user_email
//   })) || [];

//   return (
//     <div className="min-h-screen bg-gray-900 text-white p-4 md:p-6">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
//         <p className="text-gray-400">Comprehensive overview of platform performance</p>
//       </div>

//       {/* Tabs */}
//       <div className="flex space-x-4 mb-6 border-b border-gray-700">
//         {['overview', 'users', 'products', 'predictions'].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 font-medium transition-colors ${
//               activeTab === tab 
//                 ? 'text-yellow-500 border-b-2 border-yellow-500' 
//                 : 'text-gray-400 hover:text-gray-300'
//             }`}
//           >
//             {tab.charAt(0).toUpperCase() + tab.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Overview Tab */}
//       {activeTab === 'overview' && (
//         <>
//           {/* KPI Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//             <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-400 text-sm">Total Users</p>
//                   <p className="text-2xl font-bold">{analytics?.overview.total_users || 0}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
//                   <span className="text-yellow-500">👥</span>
//                 </div>
//               </div>
//               <div className="mt-4 pt-4 border-t border-gray-700">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Admins</span>
//                   <span className="text-white">{analytics?.user_breakdown.admins || 0}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Sellers</span>
//                   <span className="text-white">{analytics?.user_breakdown.sellers || 0}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Users</span>
//                   <span className="text-white">{analytics?.user_breakdown.regular_users || 0}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-400 text-sm">Total Predictions</p>
//                   <p className="text-2xl font-bold">{analytics?.overview.total_predictions || 0}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
//                   <span className="text-yellow-500">📊</span>
//                 </div>
//               </div>
//               <div className="mt-4 pt-4 border-t border-gray-700">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Today</span>
//                   <span className="text-white">{analytics?.overview.today_predictions || 0}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">This Week</span>
//                   <span className="text-white">{analytics?.overview.week_predictions || 0}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Avg Price</span>
//                   <span className="text-white">{formatCurrency(analytics?.overview.average_predicted_price || 0)}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-400 text-sm">Price Statistics</p>
//                   <p className="text-2xl font-bold">{formatCurrency(analytics?.price_statistics.average_price || 0)}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
//                   <span className="text-yellow-500">💰</span>
//                 </div>
//               </div>
//               <div className="mt-4 pt-4 border-t border-gray-700">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Min Price</span>
//                   <span className="text-white">{formatCurrency(analytics?.price_statistics.min_price || 0)}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Max Price</span>
//                   <span className="text-white">{formatCurrency(analytics?.price_statistics.max_price || 0)}</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-400">Avg Price</span>
//                   <span className="text-white">{formatCurrency(analytics?.price_statistics.average_price || 0)}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-400 text-sm">Popular Products</p>
//                   <p className="text-2xl font-bold">{mostSearched.length}</p>
//                 </div>
//                 <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
//                   <span className="text-yellow-500">🔥</span>
//                 </div>
//               </div>
//               <div className="mt-4 pt-4 border-t border-gray-700">
//                 {mostSearched.slice(0, 3).map((item, index) => (
//                   <div key={index} className="flex justify-between text-sm mb-2 last:mb-0">
//                     <span className="text-gray-400 truncate mr-2">{item.product_name}</span>
//                     <span className="text-white whitespace-nowrap">{item.search_count} searches</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Charts Section */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//             {/* Most Searched Products Chart */}
//             <div className="bg-gray-800 rounded-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Most Searched Products</h3>
//               {mostSearchedChartData.length > 0 ? (
//                 <div className="h-64">
//                   <BarChart 
//                     data={mostSearchedChartData} 
//                     xKey="name"
//                     yKey="value"
//                     color="#F59E0B"
//                   />
//                 </div>
//               ) : (
//                 <div className="h-64 flex items-center justify-center text-gray-500">
//                   No search data available
//                 </div>
//               )}
//             </div>

//             {/* User Distribution Chart */}
//             <div className="bg-gray-800 rounded-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">User Distribution</h3>
//               {userDistributionData.length > 0 ? (
//                 <div className="h-64">
//                   <PieChart 
//                     data={userDistributionData}
//                     dataKey="value"
//                     nameKey="name"
//                   />
//                 </div>
//               ) : (
//                 <div className="h-64 flex items-center justify-center text-gray-500">
//                   No user data available
//                 </div>
//               )}
//             </div>

//             {/* Price Distribution Chart */}
//             <div className="bg-gray-800 rounded-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Price Distribution</h3>
//               {priceDistributionData.length > 0 ? (
//                 <div className="h-64">
//                   <LineChart 
//                     data={priceDistributionData}
//                     xKey="name"
//                     yKey="value"
//                     color="#F59E0B"
//                   />
//                 </div>
//               ) : (
//                 <div className="h-64 flex items-center justify-center text-gray-500">
//                   No price data available
//                 </div>
//               )}
//             </div>

//             {/* Top Active Users */}
//             <div className="bg-gray-800 rounded-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Top Active Users</h3>
//               {topUsersData.length > 0 ? (
//                 <div className="space-y-4">
//                   {topUsersData.map((user, index) => (
//                     <div key={index} className="flex items-center justify-between p-3 bg-gray-700/50 rounded">
//                       <div className="flex items-center">
//                         <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center mr-3">
//                           <span className="text-yellow-500 text-sm font-bold">{index + 1}</span>
//                         </div>
//                         <div>
//                           <p className="font-medium">{user.name}</p>
//                           <p className="text-sm text-gray-400">{user.email}</p>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <p className="font-semibold">{user.value} predictions</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="h-64 flex items-center justify-center text-gray-500">
//                   No user activity data
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}

//       {/* Users Tab */}
//       {activeTab === 'users' && userStats && (
//         <div className="bg-gray-800 rounded-lg p-6">
//           <h3 className="text-lg font-semibold mb-4">User Statistics</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <h4 className="text-gray-400 mb-3">User Breakdown</h4>
//               <div className="space-y-3">
//                 <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
//                   <span className="text-gray-300">Total Users</span>
//                   <span className="text-xl font-bold">{userStats.total_users}</span>
//                 </div>
//                 <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
//                   <span className="text-gray-300">Active Users (30 days)</span>
//                   <span className="text-xl font-bold">{userStats.active_users_last_30_days}</span>
//                 </div>
//               </div>
//             </div>
            
//             <div>
//               <h4 className="text-gray-400 mb-3">Top Users by Predictions</h4>
//               <div className="space-y-3">
//                 {userStats.top_active_users.slice(0, 5).map((user, index) => (
//                   <div key={user.user_id} className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
//                     <div>
//                       <p className="font-medium">{user.user_name}</p>
//                       <p className="text-sm text-gray-400">{user.user_email}</p>
//                     </div>
//                     <div className="text-right">
//                       <p className="font-bold">{user.prediction_count} predictions</p>
//                       <p className="text-sm text-gray-400">
//                         Avg: {formatCurrency(user.average_prediction_value)}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Products Tab */}
//       {activeTab === 'products' && (
//         <div className="bg-gray-800 rounded-lg p-6">
//           <h3 className="text-lg font-semibold mb-4">Product Analytics</h3>
          
//           {/* Popular Products Table */}
//           <div className="mb-8">
//             <h4 className="text-gray-400 mb-3">Most Searched Products</h4>
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b border-gray-700">
//                     <th className="text-left py-3 px-4 text-gray-400">Product</th>
//                     <th className="text-left py-3 px-4 text-gray-400">Search Count</th>
//                     <th className="text-left py-3 px-4 text-gray-400">Avg Price</th>
//                     <th className="text-left py-3 px-4 text-gray-400">Last Searched</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {mostSearched.map((product, index) => (
//                     <tr key={index} className="border-b border-gray-700/50 hover:bg-gray-700/30">
//                       <td className="py-3 px-4">
//                         <div className="font-medium">{product.product_name}</div>
//                       </td>
//                       <td className="py-3 px-4">
//                         <div className="flex items-center">
//                           <span className="font-semibold">{product.search_count}</span>
//                           <span className="ml-2 text-sm text-gray-400">
//                             by {product.unique_users_count} users
//                           </span>
//                         </div>
//                       </td>
//                       <td className="py-3 px-4 font-semibold">
//                         {formatCurrency(product.average_price)}
//                       </td>
//                       <td className="py-3 px-4 text-gray-400">
//                         {formatDate(product.last_searched, 'MMM dd, yyyy')}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Price Trends */}
//           {priceTrends && (
//             <div>
//               <h4 className="text-gray-400 mb-3">Price Trends</h4>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="bg-gray-700/30 p-4 rounded">
//                   <h5 className="text-gray-300 mb-2">Highest Priced Products</h5>
//                   {priceTrends.highest_priced_products.map((product, index) => (
//                     <div key={index} className="flex justify-between items-center py-2">
//                       <span className="text-gray-300">{product.product_name}</span>
//                       <span className="font-semibold text-yellow-500">
//                         {formatCurrency(product.average_price)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
                
//                 <div className="bg-gray-700/30 p-4 rounded">
//                   <h5 className="text-gray-300 mb-2">Lowest Priced Products</h5>
//                   {priceTrends.lowest_priced_products.map((product, index) => (
//                     <div key={index} className="flex justify-between items-center py-2">
//                       <span className="text-gray-300">{product.product_name}</span>
//                       <span className="font-semibold text-yellow-500">
//                         {formatCurrency(product.average_price)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Predictions Tab */}
//       {activeTab === 'predictions' && predictions && (
//         <div className="bg-gray-800 rounded-lg p-6">
//           <h3 className="text-lg font-semibold mb-4">Recent Predictions</h3>
          
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-700">
//                   <th className="text-left py-3 px-4 text-gray-400">Product</th>
//                   <th className="text-left py-3 px-4 text-gray-400">User</th>
//                   <th className="text-left py-3 px-4 text-gray-400">Recommended Price</th>
//                   <th className="text-left py-3 px-4 text-gray-400">Potential Profit</th>
//                   <th className="text-left py-3 px-4 text-gray-400">Market Avg</th>
//                   <th className="text-left py-3 px-4 text-gray-400">Date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {predictions.predictions.map((prediction) => (
//                   <tr key={prediction._id} className="border-b border-gray-700/50 hover:bg-gray-700/30">
//                     <td className="py-3 px-4">
//                       <div className="font-medium">{prediction.product_info.name}</div>
//                       <div className="text-sm text-gray-400">{prediction.product_info.category}</div>
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="font-medium">{prediction.user_name}</div>
//                       <div className="text-sm text-gray-400">{prediction.user_email}</div>
//                     </td>
//                     <td className="py-3 px-4 font-semibold text-yellow-500">
//                       {formatCurrency(prediction.price_recommendation.recommended_price)}
//                     </td>
//                     <td className="py-3 px-4">
//                       <div className="font-semibold">
//                         {formatCurrency(prediction.price_recommendation.potential_profit)}
//                       </div>
//                       <div className="text-sm text-gray-400">
//                         {formatNumber(prediction.price_recommendation.profit_percentage)}%
//                       </div>
//                     </td>
//                     <td className="py-3 px-4">
//                       {formatCurrency(prediction.market_data.average_price)}
//                     </td>
//                     <td className="py-3 px-4 text-gray-400">
//                       {formatDate(prediction.created_at, 'MMM dd, HH:mm')}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AnalyticsPage;


'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DynamicImport from 'next/dynamic';
import { adminService } from '../../../services/admin';
import { 
  AdminAnalytics, 
  MostSearchedProduct, 
  PriceTrendsResponse,
  UserStatsResponse,
  AdminPredictionsResponse 
} from '../../../types/api.types';
import { useAuthStore } from '../../../stores/auth.store';
import { formatCurrency, formatDate, formatNumber } from '../../../utils/formatters';

// Import charts dynamically
const BarChart = DynamicImport(() => import('../../../components/charts/BarChart'), { ssr: false });
const LineChart = DynamicImport(() => import('../../../components/charts/LineChart'), { ssr: false });
const PieChart = DynamicImport(() => import('../../../components/charts/PieChart'), { ssr: false });

const AnalyticsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [mostSearched, setMostSearched] = useState<MostSearchedProduct[]>([]);
  const [priceTrends, setPriceTrends] = useState<PriceTrendsResponse | null>(null);
  const [userStats, setUserStats] = useState<UserStatsResponse | null>(null);
  const [predictions, setPredictions] = useState<any | null>(null); // Using any for now to handle different structure
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (user?.role !== 'ADMIN') return;
    fetchAnalytics();
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      
      const [
        analyticsData, 
        mostSearchedData, 
        priceTrendsData, 
        userStatsData,
        predictionsData
      ] = await Promise.all([
        adminService.getAnalytics(),
        adminService.getMostSearched(10),
        adminService.getPriceTrends(),
        adminService.getUserStatistics(),
        adminService.getPredictions(1, 5) // Get first 5 recent predictions
      ]);

      setAnalytics(analyticsData);
      setMostSearched(mostSearchedData);
      setPriceTrends(priceTrendsData);
      setUserStats(userStatsData);
      setPredictions(predictionsData);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="bg-gray-800 p-8 rounded-lg border border-yellow-500">
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-gray-300">Admin role required to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-300">Loading analytics...</p>
        </div>
      </div>
    );
  }

  // Prepare data for charts
  const mostSearchedChartData = mostSearched.map(item => ({
    name: item.product_name.length > 20 ? item.product_name.substring(0, 20) + '...' : item.product_name,
    value: item.search_count,
    avgPrice: item.average_price
  }));

  const priceDistributionData = priceTrends?.price_distribution.map(item => ({
    name: `$${item.price_range} range`,
    value: item.count,
    average: item.average_price
  })) || [];

  const userDistributionData = userStats ? [
    { name: 'Admins', value: userStats.user_breakdown.admins, color: '#F59E0B' },
    { name: 'Sellers', value: userStats.user_breakdown.sellers, color: '#D97706' },
    { name: 'Users', value: userStats.user_breakdown.regular_users, color: '#B45309' }
  ] : [];

  const topUsersData = userStats?.top_active_users.slice(0, 5).map(user => ({
    name: user.user_name,
    value: user.prediction_count,
    email: user.user_email
  })) || [];

  // Helper function to get product name safely
  const getProductName = (prediction: any): string => {
    if (prediction.product_info?.name) {
      return prediction.product_info.name;
    } else if (prediction.product_name) {
      return prediction.product_name;
    }
    return 'Unknown Product';
  };

  // Helper function to get product category safely
  const getProductCategory = (prediction: any): string => {
    if (prediction.product_info?.category) {
      return prediction.product_info.category;
    }
    return 'General';
  };

  // Helper function to get recommended price safely
  const getRecommendedPrice = (prediction: any): number => {
    if (prediction.price_recommendation?.recommended_price) {
      return prediction.price_recommendation.recommended_price;
    } else if (prediction.predicted_price) {
      return prediction.predicted_price;
    }
    return 0;
  };

  // Helper function to get potential profit safely
  const getPotentialProfit = (prediction: any): number => {
    if (prediction.price_recommendation?.potential_profit) {
      return prediction.price_recommendation.potential_profit;
    }
    return 0;
  };

  // Helper function to get profit percentage safely
  const getProfitPercentage = (prediction: any): number => {
    if (prediction.price_recommendation?.profit_percentage) {
      return prediction.price_recommendation.profit_percentage;
    }
    return 0;
  };

  // Helper function to get market average price safely
  const getMarketAveragePrice = (prediction: any): number => {
    if (prediction.market_data?.average_price) {
      return prediction.market_data.average_price;
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-gray-400">Comprehensive overview of platform performance</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6 border-b border-gray-700">
        {['overview', 'users', 'products', 'predictions'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === tab 
                ? 'text-yellow-500 border-b-2 border-yellow-500' 
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Users</p>
                  <p className="text-2xl font-bold">{analytics?.overview.total_users || 0}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <span className="text-yellow-500">👥</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Admins</span>
                  <span className="text-white">{analytics?.user_breakdown.admins || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Sellers</span>
                  <span className="text-white">{analytics?.user_breakdown.sellers || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Users</span>
                  <span className="text-white">{analytics?.user_breakdown.regular_users || 0}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Predictions</p>
                  <p className="text-2xl font-bold">{analytics?.overview.total_predictions || 0}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <span className="text-yellow-500">📊</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Today</span>
                  <span className="text-white">{analytics?.overview.today_predictions || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">This Week</span>
                  <span className="text-white">{analytics?.overview.week_predictions || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Avg Price</span>
                  <span className="text-white">{formatCurrency(analytics?.overview.average_predicted_price || 0)}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Price Statistics</p>
                  <p className="text-2xl font-bold">{formatCurrency(analytics?.price_statistics.average_price || 0)}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <span className="text-yellow-500">💰</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Min Price</span>
                  <span className="text-white">{formatCurrency(analytics?.price_statistics.min_price || 0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Max Price</span>
                  <span className="text-white">{formatCurrency(analytics?.price_statistics.max_price || 0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Avg Price</span>
                  <span className="text-white">{formatCurrency(analytics?.price_statistics.average_price || 0)}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Popular Products</p>
                  <p className="text-2xl font-bold">{mostSearched.length}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <span className="text-yellow-500">🔥</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                {mostSearched.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex justify-between text-sm mb-2 last:mb-0">
                    <span className="text-gray-400 truncate mr-2">{item.product_name}</span>
                    <span className="text-white whitespace-nowrap">{item.search_count} searches</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Most Searched Products Chart */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Most Searched Products</h3>
              {mostSearchedChartData.length > 0 ? (
                <div className="h-64">
                  <BarChart 
                    data={mostSearchedChartData} 
                    xKey="name"
                    yKey="value"
                    color="#F59E0B"
                  />
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  No search data available
                </div>
              )}
            </div>

            {/* User Distribution Chart */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">User Distribution</h3>
              {userDistributionData.length > 0 ? (
                <div className="h-64">
                  <PieChart 
                    data={userDistributionData}
                    dataKey="value"
                    nameKey="name"
                  />
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  No user data available
                </div>
              )}
            </div>

            {/* Price Distribution Chart */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Price Distribution</h3>
              {priceDistributionData.length > 0 ? (
                <div className="h-64">
                  <LineChart 
                    data={priceDistributionData}
                    xKey="name"
                    yKey="value"
                    color="#F59E0B"
                  />
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  No price data available
                </div>
              )}
            </div>

            {/* Top Active Users - UPDATED LAYOUT */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Top Active Users</h3>
              {topUsersData.length > 0 ? (
                <div className="space-y-3">
                  {topUsersData.map((user, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                          <span className="text-yellow-500 text-sm font-bold">{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-400 truncate">{user.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-yellow-500">{user.value} predictions</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-gray-500">
                  <div className="w-16 h-16 mb-4 bg-gray-700/50 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <p>No user activity data available</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && userStats && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">User Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-gray-400 mb-3">User Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
                  <span className="text-gray-300">Total Users</span>
                  <span className="text-xl font-bold">{userStats.total_users}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
                  <span className="text-gray-300">Active Users (30 days)</span>
                  <span className="text-xl font-bold">{userStats.active_users_last_30_days}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-gray-400 mb-3">Top Users by Predictions</h4>
              <div className="space-y-3">
                {userStats.top_active_users.slice(0, 5).map((user, index) => (
                  <div key={user.user_id} className="flex justify-between items-center p-3 bg-gray-700/30 rounded">
                    <div>
                      <p className="font-medium">{user.user_name}</p>
                      <p className="text-sm text-gray-400">{user.user_email}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{user.prediction_count} predictions</p>
                      <p className="text-sm text-gray-400">
                        Avg: {formatCurrency(user.average_prediction_value)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Product Analytics</h3>
          
          {/* Popular Products Table */}
          <div className="mb-8">
            <h4 className="text-gray-400 mb-3">Most Searched Products</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-400">Product</th>
                    <th className="text-left py-3 px-4 text-gray-400">Search Count</th>
                    <th className="text-left py-3 px-4 text-gray-400">Avg Price</th>
                    <th className="text-left py-3 px-4 text-gray-400">Last Searched</th>
                  </tr>
                </thead>
                <tbody>
                  {mostSearched.map((product, index) => (
                    <tr key={index} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                      <td className="py-3 px-4">
                        <div className="font-medium">{product.product_name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <span className="font-semibold">{product.search_count}</span>
                          <span className="ml-2 text-sm text-gray-400">
                            by {product.unique_users_count} users
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold">
                        {formatCurrency(product.average_price)}
                      </td>
                      <td className="py-3 px-4 text-gray-400">
                        {formatDate(product.last_searched, 'MMM dd, yyyy')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Price Trends */}
          {priceTrends && (
            <div>
              <h4 className="text-gray-400 mb-3">Price Trends</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700/30 p-4 rounded">
                  <h5 className="text-gray-300 mb-2">Highest Priced Products</h5>
                  {priceTrends.highest_priced_products.map((product, index) => (
                    <div key={index} className="flex justify-between items-center py-2">
                      <span className="text-gray-300 truncate flex-1 mr-2">{product.product_name}</span>
                      <span className="font-semibold text-yellow-500 whitespace-nowrap">
                        {formatCurrency(product.average_price)}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-gray-700/30 p-4 rounded">
                  <h5 className="text-gray-300 mb-2">Lowest Priced Products</h5>
                  {priceTrends.lowest_priced_products.map((product, index) => (
                    <div key={index} className="flex justify-between items-center py-2">
                      <span className="text-gray-300 truncate flex-1 mr-2">{product.product_name}</span>
                      <span className="font-semibold text-yellow-500 whitespace-nowrap">
                        {formatCurrency(product.average_price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Predictions Tab - FIXED WITH SAFE ACCESS */}
      {activeTab === 'predictions' && predictions && predictions.predictions && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Predictions</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-400">Product</th>
                  <th className="text-left py-3 px-4 text-gray-400">User</th>
                  <th className="text-left py-3 px-4 text-gray-400">Recommended Price</th>
                  <th className="text-left py-3 px-4 text-gray-400">Potential Profit</th>
                  <th className="text-left py-3 px-4 text-gray-400">Market Avg</th>
                  <th className="text-left py-3 px-4 text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {predictions.predictions.map((prediction: any) => (
                  <tr key={prediction._id} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                    <td className="py-3 px-4">
                      <div className="font-medium">{getProductName(prediction)}</div>
                      <div className="text-sm text-gray-400">{getProductCategory(prediction)}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{prediction.user_name || 'Unknown User'}</div>
                      <div className="text-sm text-gray-400">{prediction.user_email || 'No email'}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-yellow-500">
                      {formatCurrency(getRecommendedPrice(prediction))}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold">
                        {formatCurrency(getPotentialProfit(prediction))}
                      </div>
                      <div className="text-sm text-gray-400">
                        {formatNumber(getProfitPercentage(prediction))}%
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {formatCurrency(getMarketAveragePrice(prediction))}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {formatDate(prediction.created_at, 'MMM dd, HH:mm')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;