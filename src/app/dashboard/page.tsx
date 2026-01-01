// 'use client';

// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Card from '../../components/Card';
// import Button from '../../components/Button';
// import { useRouter } from 'next/navigation';
// import Icon from '../../components/Icon';
// import Loader from '../../components/Loader';
// import UploadZone from '../../components/dashboard/UploadZone';
// import ResultsDisplay from '../../components/dashboard/ResultsDisplay';
// import { useAuthStore } from '../../stores/auth.store';
// import { usePredictionsStore } from '../../stores/predictions.store';
// import { predictionsService } from '../../services/predictions';

// const DashboardPage: React.FC = () => {
//   const router = useRouter();
//   const { user } = useAuthStore();
//   const { stats, setStats } = usePredictionsStore();
//   const [showResults, setShowResults] = useState(false);
//   const [statsLoading, setStatsLoading] = useState(true);

//   // Mock result data for demonstration
//   const mockResult = {
//     predictedPrice: 89.99,
//     confidence: 0.85,
//     category: 'Electronics',
//     marketData: {
//       averagePrice: 95.50,
//       priceRange: { min: 75.00, max: 120.00 },
//       marketTrend: 'stable' as const,
//       demandLevel: 'high' as const,
//     },
//     competitors: [
//       { name: 'TechCorp', price: 92.99, rating: 4.2, marketShare: 25 },
//       { name: 'ElectroMart', price: 87.50, rating: 4.5, marketShare: 30 },
//       { name: 'GadgetHub', price: 94.99, rating: 4.1, marketShare: 20 },
//       { name: 'SmartBuy', price: 89.99, rating: 4.3, marketShare: 25 },
//     ],
//     recommendations: {
//       optimalPrice: 89.99,
//       priceStrategy: 'Competitive Pricing',
//       expectedProfit: 24.99,
//       riskLevel: 'low' as const,
//     },
//   };

//   useEffect(() => {
//     const fetchStats = async () => {
//       if (user) {
//         try {
//           setStatsLoading(true);
//           const userStats = await predictionsService.getPredictionStats();
//           setStats(userStats);
//         } catch (error) {
//           console.error('Failed to fetch user stats:', error);
//         } finally {
//           setStatsLoading(false);
//         }
//       } else {
//         setStatsLoading(false);
//       }
//     };

//     fetchStats();
//   }, [user, setStats]);

//   const statsCards = [
//     {
//       title: 'Total Predictions',
//       value: stats?.totalPredictions || 0,
//       icon: 'TrendingUp' as const,
//     },
//     {
//       title: 'Completed',
//       value: stats?.completedPredictions || 0,
//       icon: 'CheckCircle' as const,
//     },
//     {
//       title: 'Favorites',
//       value: stats?.favoriteCount || 0,
//       icon: 'Heart' as const,
//     },
//     {
//       title: 'Avg Confidence',
//       value: stats?.averageConfidence ? `${(stats.averageConfidence * 100).toFixed(1)}%` : '0%',
//       icon: 'Target' as const,
//     },
//   ];

//   return (
//     <div className="min-h-screen p-6 space-y-8">
//       {/* Welcome Message */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//               Welcome back,{' '}
//               <span className="text-yellow-400">
//                 {user?.name}!
//               </span>
//             </h1>
//             <p className="text-gray-300">
//               Here's an overview of your prediction activity.
//             </p>
//           </div>
//           <div className="hidden md:flex items-center space-x-4">
//             <Icon name="BarChart3" size={32} />
//             <span className="text-yellow-400 font-semibold">Dashboard</span>
//           </div>
//         </div>
//       </motion.div>

//       {/* Stats Cards */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//       >
//         {statsLoading ? (
//           Array.from({ length: 4 }).map((_, index) => (
//             <Card key={index}>
//               <div className="animate-pulse">
//                 <div className="flex items-center space-x-4">
//                   <div className="w-12 h-12 bg-gray-700 rounded-lg"></div>
//                   <div className="flex-1">
//                     <div className="h-4 bg-gray-700 rounded mb-2"></div>
//                     <div className="h-6 bg-gray-700 rounded"></div>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           ))
//         ) : (
//           statsCards.map((card, index) => (
//             <motion.div
//               key={card.title}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.1 * index }}
//             >
//               <Card>
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-800">
//                     <Icon name={card.icon} size={24} />
//                   </div>
//                   <div>
//                     <p className="text-gray-400 text-sm">{card.title}</p>
//                     <p className="text-white text-2xl font-bold">{card.value}</p>
//                   </div>
//                 </div>
//               </Card>
//             </motion.div>
//           ))
//         )}
//       </motion.div>

//       {/* Quick Actions */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-3 gap-6"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         <Card>
//           <div className="text-center">
//             <Icon name="Upload" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">New Prediction</h3>
//             <p className="text-gray-400 text-sm mb-4">Upload a product image for instant price analysis</p>
//             <Button size="sm" className="w-full">
//               Start Analysis
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <div className="text-center">
//             <Icon name="History" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">View History</h3>
//             <p className="text-gray-400 text-sm mb-4">Review your past predictions and insights</p>
//             <Button variant="secondary" size="sm" className="w-full">
//               View History
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <div className="text-center">
//             <Icon name="Settings" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">Settings</h3>
//             <p className="text-gray-400 text-sm mb-4">Customize your dashboard preferences</p>
//             <Button variant="secondary" size="sm" className="w-full">
//               Open Settings
//             </Button>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Upload Zone */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         <UploadZone onUploadSuccess={() => setShowResults(true)} />
//       </motion.div>

//       {/* Results Display */}
//       {showResults && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <ResultsDisplay result={mockResult} />
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default DashboardPage;

// 'use client';

// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Card from '../../components/Card';
// import Button from '../../components/Button';
// import Icon from '../../components/Icon';
// import UploadZone from '../../components/dashboard/UploadZone';
// import ResultsDisplay from '../../components/dashboard/ResultsDisplay';
// import ProtectedRoute from '../../components/ProtectedRoute'; // ✅ IMPORT ADDED
// import { useAuthStore } from '../../stores/auth.store';
// import { usePredictionsStore } from '../../stores/predictions.store';
// import { predictionsService } from '../../services/predictions';

// // ✅ Separate content component
// const DashboardPageContent: React.FC = () => {
//   const { user } = useAuthStore();
//   const { stats, setStats } = usePredictionsStore();
//   const [showResults, setShowResults] = useState(false);
//   const [statsLoading, setStatsLoading] = useState(true);

//   // Mock result data for demonstration
//   const mockResult = {
//     predictedPrice: 89.99,
//     confidence: 0.85,
//     category: 'Electronics',
//     marketData: {
//       averagePrice: 95.50,
//       priceRange: { min: 75.00, max: 120.00 },
//       marketTrend: 'stable' as const,
//       demandLevel: 'high' as const,
//     },
//     competitors: [
//       { name: 'TechCorp', price: 92.99, rating: 4.2, marketShare: 25 },
//       { name: 'ElectroMart', price: 87.50, rating: 4.5, marketShare: 30 },
//       { name: 'GadgetHub', price: 94.99, rating: 4.1, marketShare: 20 },
//       { name: 'SmartBuy', price: 89.99, rating: 4.3, marketShare: 25 },
//     ],
//     recommendations: {
//       optimalPrice: 89.99,
//       priceStrategy: 'Competitive Pricing',
//       expectedProfit: 24.99,
//       riskLevel: 'low' as const,
//     },
//   };

//   useEffect(() => {
//     const fetchStats = async () => {
//       if (user) {
//         try {
//           setStatsLoading(true);
//           const userStats = await predictionsService.getPredictionStats();
//           setStats(userStats);
//         } catch (error) {
//           console.error('Failed to fetch user stats:', error);
//         } finally {
//           setStatsLoading(false);
//         }
//       }
//     };

//     fetchStats();
//   }, [user, setStats]);

//   const statsCards = [
//     {
//       title: 'Total Predictions',
//       value: stats?.totalPredictions || 0,
//       icon: 'TrendingUp' as const,
//     },
//     {
//       title: 'Completed',
//       value: stats?.completedPredictions || 0,
//       icon: 'CheckCircle' as const,
//     },
//     {
//       title: 'Favorites',
//       value: stats?.favoriteCount || 0,
//       icon: 'Heart' as const,
//     },
//     {
//       title: 'Avg Confidence',
//       value: stats?.averageConfidence ? `${(stats.averageConfidence * 100).toFixed(1)}%` : '0%',
//       icon: 'Target' as const,
//     },
//   ];

//   return (
//     <div className="min-h-screen p-6 space-y-8">
//       {/* Welcome Message */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//               Welcome back,{' '}
//               <span className="text-yellow-400">
//                 {user?.name}!
//               </span>
//             </h1>
//             <p className="text-gray-300">
//               Here's an overview of your prediction activity.
//             </p>
//           </div>
//           <div className="hidden md:flex items-center space-x-4">
//             <Icon name="BarChart3" size={32} />
//             <span className="text-yellow-400 font-semibold">Dashboard</span>
//           </div>
//         </div>
//       </motion.div>

//       {/* Stats Cards */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//       >
//         {statsLoading ? (
//           Array.from({ length: 4 }).map((_, index) => (
//             <Card key={index}>
//               <div className="animate-pulse">
//                 <div className="flex items-center space-x-4">
//                   <div className="w-12 h-12 bg-gray-700 rounded-lg"></div>
//                   <div className="flex-1">
//                     <div className="h-4 bg-gray-700 rounded mb-2"></div>
//                     <div className="h-6 bg-gray-700 rounded"></div>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           ))
//         ) : (
//           statsCards.map((card, index) => (
//             <motion.div
//               key={card.title}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.1 * index }}
//             >
//               <Card>
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-800">
//                     <Icon name={card.icon} size={24} />
//                   </div>
//                   <div>
//                     <p className="text-gray-400 text-sm">{card.title}</p>
//                     <p className="text-white text-2xl font-bold">{card.value}</p>
//                   </div>
//                 </div>
//               </Card>
//             </motion.div>
//           ))
//         )}
//       </motion.div>

//       {/* Quick Actions */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-3 gap-6"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         <Card>
//           <div className="text-center">
//             <Icon name="Upload" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">New Prediction</h3>
//             <p className="text-gray-400 text-sm mb-4">Upload a product image for instant price analysis</p>
//             <Button size="sm" className="w-full">
//               Start Analysis
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <div className="text-center">
//             <Icon name="History" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">View History</h3>
//             <p className="text-gray-400 text-sm mb-4">Review your past predictions and insights</p>
//             <Button variant="secondary" size="sm" className="w-full">
//               View History
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <div className="text-center">
//             <Icon name="Settings" size={32} className="mx-auto mb-3" />
//             <h3 className="text-white font-semibold mb-2">Settings</h3>
//             <p className="text-gray-400 text-sm mb-4">Customize your dashboard preferences</p>
//             <Button variant="secondary" size="sm" className="w-full">
//               Open Settings
//             </Button>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Upload Zone */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         <UploadZone onUploadSuccess={() => setShowResults(true)} />
//       </motion.div>

//       {/* Results Display */}
//       {showResults && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <ResultsDisplay result={mockResult} />
//         </motion.div>
//       )}
//     </div>
//   );
// };

// // ✅ Main page component with ProtectedRoute wrapper
// const DashboardPage: React.FC = () => {
//   return (
//     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
//       <DashboardPageContent />
//     </ProtectedRoute>
//   );
// };

// export default DashboardPage;


'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  CheckCircle, 
  Heart, 
  Target, 
  Upload as UploadIcon,
  History,
  Settings,
  BarChart3 
} from 'lucide-react';
import UploadZone from '../../components/dashboard/UploadZone';
import ResultsDisplay from '../../components/dashboard/ResultsDisplay';
import ProtectedRoute from '../../components/ProtectedRoute';
import { useAuthStore } from '../../stores/auth.store';
import { usePredictionsStore } from '../../stores/predictions.store';
import { predictionsService } from '../../services/predictions';
import type { UploadPredictionResponse, UserStats } from '../../types/api.types';

// ✅ Separate content component
const DashboardPageContent: React.FC = () => {
  const { user } = useAuthStore();
  const { stats, setStats } = usePredictionsStore();
  const [showResults, setShowResults] = useState(false);
  const [predictionResult, setPredictionResult] = useState<UploadPredictionResponse | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (user) {
        try {
          setStatsLoading(true);
          const userStats = await predictionsService.getPredictionStats();
          setStats(userStats);
        } catch (error) {
          console.error('Failed to fetch user stats:', error);
        } finally {
          setStatsLoading(false);
        }
      }
    };

    fetchStats();
  }, [user, setStats]);

  const handleUploadSuccess = (result: UploadPredictionResponse) => {
    setPredictionResult(result);
    setShowResults(true);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleNewPrediction = () => {
    setShowResults(false);
    setPredictionResult(null);
  };

  const statsCards = [
    {
      title: 'Total Predictions',
      value: stats?.overview?.total_predictions || 0,
      icon: TrendingUp,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10'
    },
    {
      title: 'This Week',
      value: stats?.overview?.week_predictions || 0,
      icon: BarChart3,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10'
    },
    {
      title: 'Today',
      value: stats?.overview?.today_predictions || 0,
      icon: CheckCircle,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10'
    },
    {
      title: 'Avg Profit',
      value: stats?.profit_analysis?.average_profit_percentage 
        ? `${stats.profit_analysis.average_profit_percentage.toFixed(1)}%` 
        : '0%',
      icon: Target,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10'
    },
  ];

  return (
    <div className="min-h-screen p-4 md:p-6 bg-gray-900">
      {/* Welcome Message */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Welcome back,{' '}
              <span className="text-yellow-500">
                {user?.name}!
              </span>
            </h1>
            <p className="text-gray-400">
              Here's an overview of your prediction activity
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <BarChart3 size={24} className="text-yellow-500" />
            </div>
            <span className="text-yellow-400 font-semibold">Dashboard</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-700 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-700 rounded mb-2 w-1/2"></div>
                  <div className="h-6 bg-gray-700 rounded w-1/4"></div>
                </div>
              </div>
            </div>
          ))
        ) : (
          statsCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <card.icon size={24} className={card.color} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{card.title}</p>
                    <p className="text-white text-2xl font-bold">{card.value}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-center">
            <div className="inline-block p-3 bg-yellow-500/10 rounded-full mb-3">
              <UploadIcon size={24} className="text-yellow-500" />
            </div>
            <h3 className="text-white font-semibold mb-2">New Prediction</h3>
            <p className="text-gray-400 text-sm mb-4">Upload product image for price analysis</p>
            <button
              onClick={() => document.getElementById('upload-zone')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors"
            >
              Start Analysis
            </button>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-center">
            <div className="inline-block p-3 bg-blue-500/10 rounded-full mb-3">
              <History size={24} className="text-blue-500" />
            </div>
            <h3 className="text-white font-semibold mb-2">View History</h3>
            <p className="text-gray-400 text-sm mb-4">Review past predictions</p>
            <button
              onClick={() => window.location.href = '/history/predictions'}
              className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              View History
            </button>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-center">
            <div className="inline-block p-3 bg-gray-700 rounded-full mb-3">
              <Settings size={24} className="text-gray-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Settings</h3>
            <p className="text-gray-400 text-sm mb-4">Customize preferences</p>
            <button
              onClick={() => window.location.href = '/dashboard/settings'}
              className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              Open Settings
            </button>
          </div>
        </div>
      </motion.div>

      {/* Upload Zone */}
      <div id="upload-zone">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <UploadZone onUploadSuccess={handleUploadSuccess} />
        </motion.div>
      </div>

      {/* Results Display */}
      {showResults && predictionResult && (
        <motion.div
          id="results-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Prediction Results</h2>
            <button
              onClick={handleNewPrediction}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              New Prediction
            </button>
          </div>
          <ResultsDisplay result={predictionResult} onNewPrediction={handleNewPrediction} />
        </motion.div>
      )}
    </div>
  );
};

// ✅ Main page component with ProtectedRoute wrapper
const DashboardPage: React.FC = () => {
  return (
    <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
      <DashboardPageContent />
    </ProtectedRoute>
  );
};

export default DashboardPage;