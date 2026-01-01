// 'use client';

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Eye, Heart, Trash2, Search, Filter, TrendingUp, DollarSign, Percent, Target, Package, Calendar, BarChart } from 'lucide-react';
// import { usePredictions } from '../../../hooks/usePredictions';
// import ProtectedRoute from '../../../components/ProtectedRoute';
// import Card from '../../../components/Card';
// import Button from '../../../components/Button';
// import Input from '../../../components/Input';
// import Icon from '../../../components/Icon';
// import Loader from '../../../components/Loader';
// import type { Prediction } from '../../../types/api.types';

// const PredictionsPageContent: React.FC = () => {
//   const {
//     predictions,
//     isLoading,
//     deletePrediction,
//     isDeleting,
//   } = usePredictions();

//   const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState<string>('all');

//   // Filter predictions
//   const filteredPredictions = predictions.filter(prediction => {
//     const matchesSearch = prediction.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          prediction.product_category.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = categoryFilter === 'all' || prediction.product_category === categoryFilter;
//     return matchesSearch && matchesCategory;
//   });

//   // Get unique categories for filter
//   const categories = ['all', ...Array.from(new Set(predictions.map(p => p.product_category)))];

//   // Format currency
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   // Format date
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const handleViewDetails = (prediction: Prediction) => {
//     setSelectedPrediction(prediction);
//   };

//   const handleDelete = (predictionId: string) => {
//     if (confirm('Are you sure you want to delete this prediction?')) {
//       deletePrediction(predictionId);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center">
//         <Loader size="xl" variant="spinner" text="Loading predictions..." />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-6 space-y-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//               My Predictions
//             </h1>
//             <p className="text-gray-300">
//               View and manage all your price prediction analyses
//             </p>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Icon name="History" size={32} />
//             <span className="text-yellow-400 font-semibold">History</span>
//           </div>
//         </div>
//       </motion.div>

//       {/* Stats Summary */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-4 gap-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//       >
//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-blue-500/20">
//               <Package className="w-6 h-6 text-blue-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Total Predictions</p>
//               <p className="text-white text-2xl font-bold">{predictions.length}</p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-green-500/20">
//               <TrendingUp className="w-6 h-6 text-green-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Profit %</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.price_recommendation.profit_percentage, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-yellow-500/20">
//               <DollarSign className="w-6 h-6 text-yellow-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Price</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? formatCurrency(predictions.reduce((sum, p) => sum + p.price_recommendation.recommended_price, 0) / predictions.length)
//                   : '$0.00'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-purple-500/20">
//               <Target className="w-6 h-6 text-purple-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Confidence</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Search and Filter */}
//       <motion.div
//         className="flex flex-col sm:flex-row gap-4"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//           <Input
//             type="text"
//             placeholder="Search by product name or category..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
        
//         <div className="flex gap-2 flex-wrap">
//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
//           >
//             {categories.map(category => (
//               <option key={category} value={category}>
//                 {category === 'all' ? 'All Categories' : category}
//               </option>
//             ))}
//           </select>
          
//           <Button variant="secondary" size="sm">
//             <Filter size={16} className="mr-2" />
//             Sort By
//           </Button>
//         </div>
//       </motion.div>

//       {/* Predictions Grid */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         {filteredPredictions.map((prediction, index) => (
//           <motion.div
//             key={prediction.prediction_id}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//           >
//             <Card className="h-full hover:border-yellow-500/50 transition-all duration-300">
//               <div className="flex flex-col h-full">
//                 {/* Card Header */}
//                 <div className="flex justify-between items-start mb-4">
//                   <div>
//                     <h3 className="text-white font-bold text-lg mb-1">{prediction.product_name}</h3>
//                     <span className="inline-block px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded">
//                       {prediction.product_category}
//                     </span>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-yellow-400 font-bold text-xl">
//                       {formatCurrency(prediction.price_recommendation.recommended_price)}
//                     </div>
//                     <div className="text-green-400 text-sm">
//                       +{prediction.price_recommendation.profit_percentage.toFixed(1)}% profit
//                     </div>
//                   </div>
//                 </div>

//                 {/* Stats */}
//                 <div className="grid grid-cols-2 gap-3 mb-4">
//                   <div className="bg-gray-800/50 p-3 rounded-lg">
//                     <div className="flex items-center space-x-2">
//                       <Target className="w-4 h-4 text-yellow-400" />
//                       <span className="text-gray-400 text-sm">Confidence</span>
//                     </div>
//                     <div className="text-white font-semibold mt-1">{prediction.confidence_score}%</div>
//                   </div>
                  
//                   <div className="bg-gray-800/50 p-3 rounded-lg">
//                     <div className="flex items-center space-x-2">
//                       <BarChart className="w-4 h-4 text-blue-400" />
//                       <span className="text-gray-400 text-sm">Market Avg</span>
//                     </div>
//                     <div className="text-white font-semibold mt-1">
//                       {formatCurrency(prediction.market_analysis.average_price)}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Competitive Analysis */}
//                 <div className="mb-4">
//                   <div className="text-gray-400 text-sm mb-2">Competitiveness</div>
//                   <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
//                     prediction.competitive_analysis.competitiveness === 'High' 
//                       ? 'bg-green-500/20 text-green-400'
//                       : prediction.competitive_analysis.competitiveness === 'Medium'
//                       ? 'bg-yellow-500/20 text-yellow-400'
//                       : 'bg-red-500/20 text-red-400'
//                   }`}>
//                     {prediction.competitive_analysis.competitiveness}
//                   </div>
//                   <div className="text-gray-400 text-xs mt-1">
//                     {prediction.competitive_analysis.cheaper_competitors} cheaper competitors
//                   </div>
//                 </div>

//                 {/* Card Footer */}
//                 <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-center">
//                   <div className="text-gray-400 text-sm">
//                     <Calendar className="w-4 h-4 inline mr-1" />
//                     {formatDate(prediction.created_at)}
//                   </div>
                  
//                   <div className="flex space-x-2">
//                     <Button
//                       size="sm"
//                       variant="secondary"
//                       onClick={() => handleViewDetails(prediction)}
//                     >
//                       <Eye size={16} />
//                     </Button>
//                     <Button
//                       size="sm"
//                       variant="secondary"
//                       onClick={() => handleDelete(prediction.prediction_id)}
//                       loading={isDeleting}
//                     >
//                       <Trash2 size={16} />
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           </motion.div>
//         ))}
//       </motion.div>

//       {filteredPredictions.length === 0 && (
//         <motion.div
//           className="text-center py-12"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           <div className="max-w-md mx-auto">
//             <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
//               <Package className="w-12 h-12 text-gray-400" />
//             </div>
//             <h3 className="text-white text-xl font-semibold mb-2">No predictions found</h3>
//             <p className="text-gray-400 mb-6">
//               {searchTerm || categoryFilter !== 'all' 
//                 ? 'Try changing your search or filter criteria'
//                 : 'You haven\'t made any predictions yet. Start by uploading an image!'}
//             </p>
//             <Button>
//               Make Your First Prediction
//             </Button>
//           </div>
//         </motion.div>
//       )}

//       {/* Details Modal */}
//       {selectedPrediction && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
//           >
//             <div className="p-6">
//               <div className="flex justify-between items-start mb-6">
//                 <div>
//                   <h2 className="text-2xl font-bold text-white mb-2">{selectedPrediction.product_name}</h2>
//                   <div className="flex items-center space-x-2">
//                     <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
//                       {selectedPrediction.product_category}
//                     </span>
//                     <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
//                       {selectedPrediction.analysis_source}
//                     </span>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setSelectedPrediction(null)}
//                   className="text-gray-400 hover:text-white"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 {/* Price Recommendation */}
//                 <Card>
//                   <h3 className="text-yellow-400 font-semibold mb-4">Price Recommendation</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Recommended Price:</span>
//                       <span className="text-white font-bold text-xl">
//                         {formatCurrency(selectedPrediction.price_recommendation.recommended_price)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Your Costs:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.price_recommendation.your_costs)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Potential Profit:</span>
//                       <span className="text-green-400 font-bold">
//                         {formatCurrency(selectedPrediction.price_recommendation.potential_profit)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Profit Percentage:</span>
//                       <span className="text-green-400 font-bold">
//                         {selectedPrediction.price_recommendation.profit_percentage.toFixed(1)}%
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Confidence:</span>
//                       <span className="text-white">{selectedPrediction.price_recommendation.confidence}</span>
//                     </div>
//                   </div>
//                 </Card>

//                 {/* Market Analysis */}
//                 <Card>
//                   <h3 className="text-blue-400 font-semibold mb-4">Market Analysis</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Market Average:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.market_analysis.average_price)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Price Range:</span>
//                       <span className="text-white">
//                         {formatCurrency(selectedPrediction.market_analysis.price_range[0])} - {formatCurrency(selectedPrediction.market_analysis.price_range[1])}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Total Products Found:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.total_products_found}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Sources Analyzed:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.sources_analyzed.join(', ')}</span>
//                     </div>
//                   </div>
//                 </Card>
//               </div>

//               {/* Competitive Analysis */}
//               <Card className="mb-6">
//                 <h3 className="text-red-400 font-semibold mb-4">Competitive Analysis</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-red-400 mb-2">{selectedPrediction.competitive_analysis.cheaper_competitors}</div>
//                     <div className="text-gray-400">Cheaper Competitors</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-green-400 mb-2">{selectedPrediction.competitive_analysis.expensive_competitors}</div>
//                     <div className="text-gray-400">More Expensive</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className={`text-3xl font-bold mb-2 ${
//                       selectedPrediction.competitive_analysis.competitiveness === 'High' ? 'text-green-400' :
//                       selectedPrediction.competitive_analysis.competitiveness === 'Medium' ? 'text-yellow-400' : 'text-red-400'
//                     }`}>
//                       {selectedPrediction.competitive_analysis.competitiveness}
//                     </div>
//                     <div className="text-gray-400">Competitiveness</div>
//                   </div>
//                 </div>
//               </Card>

//               <div className="flex justify-end space-x-3">
//                 <Button variant="secondary" onClick={() => setSelectedPrediction(null)}>
//                   Close
//                 </Button>
//                 <Button>
//                   Analyze Again
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </div>
//   );
// };

// // Main Page with ProtectedRoute
// const PredictionsPage: React.FC = () => {
//   return (
//     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
//       <PredictionsPageContent />
//     </ProtectedRoute>
//   );
// };

// export default PredictionsPage;

// 'use client';

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Eye, Trash2, Search, Filter, TrendingUp, DollarSign, 
//   Target, Package, Calendar, BarChart, X, AlertTriangle,
//   CheckCircle
// } from 'lucide-react';
// import { usePredictions } from '../../../hooks/usePredictions';
// import ProtectedRoute from '../../../components/ProtectedRoute';
// import Card from '../../../components/Card';
// import Button from '../../../components/Button';
// import Input from '../../../components/Input';
// import Icon from '../../../components/Icon';
// import Loader from '../../../components/Loader';
// import type { Prediction } from '../../../types/api.types';

// const PredictionsPageContent: React.FC = () => {
//   const {
//     predictions,
//     isLoading,
//     deletePrediction,
//     isDeleting,
//   } = usePredictions();

//   const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
//   const [predictionToDelete, setPredictionToDelete] = useState<Prediction | null>(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteSuccess, setDeleteSuccess] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState<string>('all');

//   // Filter predictions
//   const filteredPredictions = predictions.filter(prediction => {
//     const matchesSearch = prediction.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          prediction.product_category.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = categoryFilter === 'all' || prediction.product_category === categoryFilter;
//     return matchesSearch && matchesCategory;
//   });

//   // Get unique categories for filter
//   const categories = ['all', ...Array.from(new Set(predictions.map(p => p.product_category)))];

//   // Format currency
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   // Format date
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const handleViewDetails = (prediction: Prediction) => {
//     setSelectedPrediction(prediction);
//   };

//   const handleDeleteClick = (prediction: Prediction) => {
//     setPredictionToDelete(prediction);
//     setShowDeleteModal(true);
//   };

//   const handleConfirmDelete = async () => {
//     if (predictionToDelete) {
//       try {
//         await deletePrediction(predictionToDelete.prediction_id);
//         setDeleteSuccess(true);
        
//         // Show success message for 2 seconds
//         setTimeout(() => {
//           setShowDeleteModal(false);
//           setDeleteSuccess(false);
//           setPredictionToDelete(null);
          
//           // Reload the page after delete
//           window.location.reload();
//         }, 2000);
//       } catch (error) {
//         console.error('Delete failed:', error);
//         setShowDeleteModal(false);
//       }
//     }
//   };

//   const handleCancelDelete = () => {
//     setShowDeleteModal(false);
//     setPredictionToDelete(null);
//     setDeleteSuccess(false);
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center">
//         <Loader size="xl" variant="spinner" text="Loading predictions..." />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-6 space-y-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//               My Predictions
//             </h1>
//             <p className="text-gray-300">
//               View and manage all your price prediction analyses
//             </p>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Icon name="History" size={32} />
//             <span className="text-yellow-400 font-semibold">History</span>
//           </div>
//         </div>
//       </motion.div>

//       {/* Stats Summary */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-4 gap-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//       >
//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-blue-500/20">
//               <Package className="w-6 h-6 text-blue-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Total Predictions</p>
//               <p className="text-white text-2xl font-bold">{predictions.length}</p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-green-500/20">
//               <TrendingUp className="w-6 h-6 text-green-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Profit %</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.price_recommendation.profit_percentage, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-yellow-500/20">
//               <DollarSign className="w-6 h-6 text-yellow-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Price</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? formatCurrency(predictions.reduce((sum, p) => sum + p.price_recommendation.recommended_price, 0) / predictions.length)
//                   : '$0.00'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-purple-500/20">
//               <Target className="w-6 h-6 text-purple-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Confidence</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Search and Filter */}
//       <motion.div
//         className="flex flex-col sm:flex-row gap-4"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//           <Input
//             type="text"
//             placeholder="Search by product name or category..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
        
//         <div className="flex gap-2 flex-wrap">
//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
//           >
//             {categories.map(category => (
//               <option key={category} value={category}>
//                 {category === 'all' ? 'All Categories' : category}
//               </option>
//             ))}
//           </select>
          
//           <Button variant="secondary" size="sm">
//             <Filter size={16} className="mr-2" />
//             Sort By
//           </Button>
//         </div>
//       </motion.div>

//       {/* Predictions Grid */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         {filteredPredictions.map((prediction, index) => (
//           <motion.div
//             key={prediction.prediction_id}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//           >
//             <Card className="h-full hover:border-yellow-500/50 transition-all duration-300">
//               <div className="flex flex-col h-full">
//                 {/* Card Header */}
//                 <div className="flex justify-between items-start mb-4">
//                   <div>
//                     <h3 className="text-white font-bold text-lg mb-1">{prediction.product_name}</h3>
//                     <span className="inline-block px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded">
//                       {prediction.product_category}
//                     </span>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-yellow-400 font-bold text-xl">
//                       {formatCurrency(prediction.price_recommendation.recommended_price)}
//                     </div>
//                     <div className="text-green-400 text-sm">
//                       +{prediction.price_recommendation.profit_percentage.toFixed(1)}% profit
//                     </div>
//                   </div>
//                 </div>

//                 {/* Stats */}
//                 <div className="grid grid-cols-2 gap-3 mb-4">
//                   <div className="bg-gray-800/50 p-3 rounded-lg">
//                     <div className="flex items-center space-x-2">
//                       <Target className="w-4 h-4 text-yellow-400" />
//                       <span className="text-gray-400 text-sm">Confidence</span>
//                     </div>
//                     <div className="text-white font-semibold mt-1">{prediction.confidence_score}%</div>
//                   </div>
                  
//                   <div className="bg-gray-800/50 p-3 rounded-lg">
//                     <div className="flex items-center space-x-2">
//                       <BarChart className="w-4 h-4 text-blue-400" />
//                       <span className="text-gray-400 text-sm">Market Avg</span>
//                     </div>
//                     <div className="text-white font-semibold mt-1">
//                       {formatCurrency(prediction.market_analysis.average_price)}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Competitive Analysis */}
//                 <div className="mb-4">
//                   <div className="text-gray-400 text-sm mb-2">Competitiveness</div>
//                   <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
//                     prediction.competitive_analysis.competitiveness === 'High' 
//                       ? 'bg-green-500/20 text-green-400'
//                       : prediction.competitive_analysis.competitiveness === 'Medium'
//                       ? 'bg-yellow-500/20 text-yellow-400'
//                       : 'bg-red-500/20 text-red-400'
//                   }`}>
//                     {prediction.competitive_analysis.competitiveness}
//                   </div>
//                   <div className="text-gray-400 text-xs mt-1">
//                     {prediction.competitive_analysis.cheaper_competitors} cheaper competitors
//                   </div>
//                 </div>

//                 {/* Card Footer */}
//                 <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-center">
//                   <div className="text-gray-400 text-sm">
//                     <Calendar className="w-4 h-4 inline mr-1" />
//                     {formatDate(prediction.created_at)}
//                   </div>
                  
//                   <div className="flex space-x-2">
//                     <Button
//                       size="sm"
//                       variant="secondary"
//                       onClick={() => handleViewDetails(prediction)}
//                     >
//                       <Eye size={16} />
//                     </Button>
//                     <Button
//                       size="sm"
//                       variant="secondary"
//                       onClick={() => handleDeleteClick(prediction)}
//                       loading={isDeleting}
//                       className="hover:bg-red-500/20 hover:text-red-400"
//                     >
//                       <Trash2 size={16} />
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           </motion.div>
//         ))}
//       </motion.div>

//       {filteredPredictions.length === 0 && (
//         <motion.div
//           className="text-center py-12"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           <div className="max-w-md mx-auto">
//             <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
//               <Package className="w-12 h-12 text-gray-400" />
//             </div>
//             <h3 className="text-white text-xl font-semibold mb-2">No predictions found</h3>
//             <p className="text-gray-400 mb-6">
//               {searchTerm || categoryFilter !== 'all' 
//                 ? 'Try changing your search or filter criteria'
//                 : 'You haven\'t made any predictions yet. Start by uploading an image!'}
//             </p>
//             <Button>
//               Make Your First Prediction
//             </Button>
//           </div>
//         </motion.div>
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-md w-full"
//           >
//             <div className="p-6">
//               {deleteSuccess ? (
//                 <div className="text-center">
//                   <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
//                     <CheckCircle className="w-8 h-8 text-green-400" />
//                   </div>
//                   <h3 className="text-white text-xl font-bold mb-2">Success!</h3>
//                   <p className="text-gray-300 mb-6">
//                     Prediction deleted successfully. Page will reload in a moment...
//                   </p>
//                   <div className="flex justify-center">
//                     <Loader size="medium" variant="dots" color="green" />
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="flex items-center space-x-3">
//                       <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
//                         <AlertTriangle className="w-6 h-6 text-red-400" />
//                       </div>
//                       <div>
//                         <h3 className="text-white text-xl font-bold">Delete Prediction</h3>
//                         <p className="text-gray-400 text-sm">This action cannot be undone</p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={handleCancelDelete}
//                       className="text-gray-400 hover:text-white"
//                     >
//                       <X size={24} />
//                     </button>
//                   </div>

//                   {predictionToDelete && (
//                     <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
//                       <div className="flex items-center justify-between mb-2">
//                         <h4 className="text-white font-medium">{predictionToDelete.product_name}</h4>
//                         <span className="text-yellow-400 font-bold">
//                           {formatCurrency(predictionToDelete.price_recommendation.recommended_price)}
//                         </span>
//                       </div>
//                       <div className="text-gray-400 text-sm">
//                         Category: {predictionToDelete.product_category}
//                       </div>
//                       <div className="text-gray-400 text-sm">
//                         Created: {formatDate(predictionToDelete.created_at)}
//                       </div>
//                     </div>
//                   )}

//                   <div className="space-y-4">
//                     <p className="text-gray-300">
//                       Are you sure you want to delete this prediction? All associated data will be permanently removed.
//                     </p>
                    
//                     <div className="grid grid-cols-2 gap-3">
//                       <Button
//                         variant="secondary"
//                         onClick={handleCancelDelete}
//                         className="w-full"
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         onClick={handleConfirmDelete}
//                         loading={isDeleting}
//                         className="w-full bg-red-500 hover:bg-red-600 border-red-500"
//                       >
//                         {isDeleting ? 'Deleting...' : 'Delete Forever'}
//                       </Button>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       )}

//       {/* Details Modal */}
//       {selectedPrediction && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
//           >
//             <div className="p-6">
//               <div className="flex justify-between items-start mb-6">
//                 <div>
//                   <h2 className="text-2xl font-bold text-white mb-2">{selectedPrediction.product_name}</h2>
//                   <div className="flex items-center space-x-2">
//                     <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
//                       {selectedPrediction.product_category}
//                     </span>
//                     <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
//                       {selectedPrediction.analysis_source}
//                     </span>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setSelectedPrediction(null)}
//                   className="text-gray-400 hover:text-white"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 {/* Price Recommendation */}
//                 <Card>
//                   <h3 className="text-yellow-400 font-semibold mb-4">Price Recommendation</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Recommended Price:</span>
//                       <span className="text-white font-bold text-xl">
//                         {formatCurrency(selectedPrediction.price_recommendation.recommended_price)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Your Costs:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.price_recommendation.your_costs)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Potential Profit:</span>
//                       <span className="text-green-400 font-bold">
//                         {formatCurrency(selectedPrediction.price_recommendation.potential_profit)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Profit Percentage:</span>
//                       <span className="text-green-400 font-bold">
//                         {selectedPrediction.price_recommendation.profit_percentage.toFixed(1)}%
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Confidence:</span>
//                       <span className="text-white">{selectedPrediction.price_recommendation.confidence}</span>
//                     </div>
//                   </div>
//                 </Card>

//                 {/* Market Analysis */}
//                 <Card>
//                   <h3 className="text-blue-400 font-semibold mb-4">Market Analysis</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Market Average:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.market_analysis.average_price)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Price Range:</span>
//                       <span className="text-white">
//                         {formatCurrency(selectedPrediction.market_analysis.price_range[0])} - {formatCurrency(selectedPrediction.market_analysis.price_range[1])}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Total Products Found:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.total_products_found}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Sources Analyzed:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.sources_analyzed.join(', ')}</span>
//                     </div>
//                   </div>
//                 </Card>
//               </div>

//               {/* Competitive Analysis */}
//               <Card className="mb-6">
//                 <h3 className="text-red-400 font-semibold mb-4">Competitive Analysis</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-red-400 mb-2">{selectedPrediction.competitive_analysis.cheaper_competitors}</div>
//                     <div className="text-gray-400">Cheaper Competitors</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-green-400 mb-2">{selectedPrediction.competitive_analysis.expensive_competitors}</div>
//                     <div className="text-gray-400">More Expensive</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className={`text-3xl font-bold mb-2 ${
//                       selectedPrediction.competitive_analysis.competitiveness === 'High' ? 'text-green-400' :
//                       selectedPrediction.competitive_analysis.competitiveness === 'Medium' ? 'text-yellow-400' : 'text-red-400'
//                     }`}>
//                       {selectedPrediction.competitive_analysis.competitiveness}
//                     </div>
//                     <div className="text-gray-400">Competitiveness</div>
//                   </div>
//                 </div>
//               </Card>
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Eye, Trash2, Search, Filter, TrendingUp, DollarSign, 
//   Target, Package, Calendar, BarChart, X, AlertTriangle,
//   CheckCircle, Star, StarOff, MessageSquare, Heart
// } from 'lucide-react';
// import { usePredictions } from '../../../hooks/usePredictions';
// import ProtectedRoute from '../../../components/ProtectedRoute';
// import Card from '../../../components/Card';
// import Button from '../../../components/Button';
// import Input from '../../../components/Input';
// import Icon from '../../../components/Icon';
// import Loader from '../../../components/Loader';
// import type { Prediction } from '../../../types/api.types';

// const PredictionsPageContent: React.FC = () => {
//   const {
//     predictions,
//     isLoading,
//     deletePrediction,
//     isDeleting,
//     addToFavorites,
//     removeFromFavorites,
//     isAddingFavorite,
//     isRemovingFavorite,
//     checkFavoriteStatus,
//   } = usePredictions();

//   const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
//   const [predictionToDelete, setPredictionToDelete] = useState<Prediction | null>(null);
//   const [predictionToFavorite, setPredictionToFavorite] = useState<Prediction | null>(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [showFavoriteModal, setShowFavoriteModal] = useState(false);
//   const [deleteSuccess, setDeleteSuccess] = useState(false);
//   const [favoriteSuccess, setFavoriteSuccess] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState<string>('all');
//   const [favoriteNotes, setFavoriteNotes] = useState('');
//   const [favoriteStatus, setFavoriteStatus] = useState<Record<string, boolean>>({});

//   // Filter predictions
//   const filteredPredictions = predictions.filter(prediction => {
//     const matchesSearch = prediction.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     prediction.product_category.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = categoryFilter === 'all' || prediction.product_category === categoryFilter;
//     return matchesSearch && matchesCategory;
//   });

//   // Get unique categories for filter
//   const categories = ['all', ...Array.from(new Set(predictions.map(p => p.product_category)))];

//   // Format currency
//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(amount);
//   };

//   // Format date
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   // Check favourite status for all predictions on load
//   useEffect(() => {
//     const checkAllFavorites = async () => {
//       const statusMap: Record<string, boolean> = {};
//       for (const prediction of predictions) {
//         try {
//           const isFavorite = await checkFavoriteStatus(prediction.prediction_id);
//           statusMap[prediction.prediction_id] = isFavorite;
//         } catch (error) {
//           statusMap[prediction.prediction_id] = false;
//         }
//       }
//       setFavoriteStatus(statusMap);
//     };

//     if (predictions.length > 0) {
//       checkAllFavorites();
//     }
//   }, [predictions, checkFavoriteStatus]);

//   const handleViewDetails = (prediction: Prediction) => {
//     setSelectedPrediction(prediction);
//   };

//   const handleDeleteClick = (prediction: Prediction) => {
//     setPredictionToDelete(prediction);
//     setShowDeleteModal(true);
//   };

//   const handleFavoriteClick = (prediction: Prediction) => {
//     const isCurrentlyFavorite = favoriteStatus[prediction.prediction_id];
    
//     if (isCurrentlyFavorite) {
//       // Remove from favourites
//       removeFromFavorites(prediction.prediction_id, {
//         onSuccess: () => {
//           setFavoriteStatus(prev => ({
//             ...prev,
//             [prediction.prediction_id]: false
//           }));
//           showFavoriteToast('Removed from favourites');
//         }
//       });
//     } else {
//       // Add to favourites with notes popup
//       setPredictionToFavorite(prediction);
//       setShowFavoriteModal(true);
//     }
//   };

//   const handleConfirmFavorite = () => {
//     if (predictionToFavorite) {
//       addToFavorites({
//         predictionId: predictionToFavorite.prediction_id,
//         notes: favoriteNotes
//       }, {
//         onSuccess: () => {
//           setFavoriteStatus(prev => ({
//             ...prev,
//             [predictionToFavorite.prediction_id]: true
//           }));
//           setFavoriteSuccess(true);
          
//           // Show success message for 5 seconds
//           setTimeout(() => {
//             setShowFavoriteModal(false);
//             setFavoriteSuccess(false);
//             setPredictionToFavorite(null);
//             setFavoriteNotes('');
//           }, 2000);
//         }
//       });
//     }
//   };

//   const handleCancelFavorite = () => {
//     setShowFavoriteModal(false);
//     setPredictionToFavorite(null);
//     setFavoriteNotes('');
//     setFavoriteSuccess(false);
//   };

//   const handleConfirmDelete = async () => {
//     if (predictionToDelete) {
//       try {
//         await deletePrediction(predictionToDelete.prediction_id);
//         setDeleteSuccess(true);
        
//         // Show success message for 2 seconds
//         setTimeout(() => {
//           setShowDeleteModal(false);
//           setDeleteSuccess(false);
//           setPredictionToDelete(null);
          
//           // Reload the page after delete
//           window.location.reload();
//         }, 2000);
//       } catch (error) {
//         console.error('Delete failed:', error);
//         setShowDeleteModal(false);
//       }
//     }
//   };

//   const handleCancelDelete = () => {
//     setShowDeleteModal(false);
//     setPredictionToDelete(null);
//     setDeleteSuccess(false);
//   };

//   // Show toast notification
//   const showFavoriteToast = (message: string) => {
//     // You can implement a proper toast notification here
//     // For now, let's use a simple alert or console log
//     console.log(message);
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center">
//         <Loader size="xl" variant="spinner" text="Loading predictions..." />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-6 space-y-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
//               My Predictions
//             </h1>
//             <p className="text-gray-300">
//               View and manage all your price prediction analyses
//             </p>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Icon name="History" size={32} />
//             <span className="text-yellow-400 font-semibold">History</span>
//           </div>
//         </div>
//       </motion.div>

//       {/* Stats Summary */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-4 gap-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//       >
//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-blue-500/20">
//               <Package className="w-6 h-6 text-blue-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Total Predictions</p>
//               <p className="text-white text-2xl font-bold">{predictions.length}</p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-green-500/20">
//               <TrendingUp className="w-6 h-6 text-green-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Profit %</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.price_recommendation.profit_percentage, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-yellow-500/20">
//               <DollarSign className="w-6 h-6 text-yellow-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Price</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? formatCurrency(predictions.reduce((sum, p) => sum + p.price_recommendation.recommended_price, 0) / predictions.length)
//                   : '$0.00'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center space-x-3">
//             <div className="p-2 rounded-lg bg-purple-500/20">
//               <Target className="w-6 h-6 text-purple-400" />
//             </div>
//             <div>
//               <p className="text-gray-400 text-sm">Avg Confidence</p>
//               <p className="text-white text-2xl font-bold">
//                 {predictions.length > 0 
//                   ? `${(predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length).toFixed(1)}%`
//                   : '0%'
//                 }
//               </p>
//             </div>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Search and Filter */}
//       <motion.div
//         className="flex flex-col sm:flex-row gap-4"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//           <Input
//             type="text"
//             placeholder="Search by product name or category..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
        
//         <div className="flex gap-2 flex-wrap">
//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
//           >
//             {categories.map(category => (
//               <option key={category} value={category}>
//                 {category === 'all' ? 'All Categories' : category}
//               </option>
//             ))}
//           </select>
          
//           <Button variant="secondary" size="sm">
//             <Filter size={16} className="mr-2" />
//             Sort By
//           </Button>

//           <Button 
//             variant="secondary" 
//             size="sm"
//             onClick={() => window.location.href = '/history/favorites'}
//           >
//             <Heart size={16} className="mr-2" />
//             View Favourites
//           </Button>
//         </div>
//       </motion.div>

//       {/* Predictions Grid */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.6 }}
//       >
//         {filteredPredictions.map((prediction, index) => {
//           const isFavorite = favoriteStatus[prediction.prediction_id] || false;
          
//           return (
//             <motion.div
//               key={prediction.prediction_id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//             >
//               <Card className="h-full hover:border-yellow-500/50 transition-all duration-300 group">
//                 <div className="flex flex-col h-full">
//                   {/* Card Header */}
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <h3 className="text-white font-bold text-lg mb-1">{prediction.product_name}</h3>
//                       <span className="inline-block px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded">
//                         {prediction.product_category}
//                       </span>
//                     </div>
//                     <div className="text-right">
//                       <div className="text-yellow-400 font-bold text-xl">
//                         {formatCurrency(prediction.price_recommendation.recommended_price)}
//                       </div>
//                       <div className="text-green-400 text-sm">
//                         +{prediction.price_recommendation.profit_percentage.toFixed(1)}% profit
//                       </div>
//                     </div>
//                   </div>

//                   {/* Stats */}
//                   <div className="grid grid-cols-2 gap-3 mb-4">
//                     <div className="bg-gray-800/50 p-3 rounded-lg">
//                       <div className="flex items-center space-x-2">
//                         <Target className="w-4 h-4 text-yellow-400" />
//                         <span className="text-gray-400 text-sm">Confidence</span>
//                       </div>
//                       <div className="text-white font-semibold mt-1">{prediction.confidence_score}%</div>
//                     </div>
                    
//                     <div className="bg-gray-800/50 p-3 rounded-lg">
//                       <div className="flex items-center space-x-2">
//                         <BarChart className="w-4 h-4 text-blue-400" />
//                         <span className="text-gray-400 text-sm">Market Avg</span>
//                       </div>
//                       <div className="text-white font-semibold mt-1">
//                         {formatCurrency(prediction.market_analysis.average_price)}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Competitive Analysis */}
//                   <div className="mb-4">
//                     <div className="text-gray-400 text-sm mb-2">Competitiveness</div>
//                     <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
//                       prediction.competitive_analysis.competitiveness === 'High' 
//                         ? 'bg-green-500/20 text-green-400'
//                         : prediction.competitive_analysis.competitiveness === 'Medium'
//                         ? 'bg-yellow-500/20 text-yellow-400'
//                         : 'bg-red-500/20 text-red-400'
//                     }`}>
//                       {prediction.competitive_analysis.competitiveness}
//                     </div>
//                     <div className="text-gray-400 text-xs mt-1">
//                       {prediction.competitive_analysis.cheaper_competitors} cheaper competitors
//                     </div>
//                   </div>

//                   {/* Card Footer */}
//                   <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-center">
//                     <div className="text-gray-400 text-sm flex items-center">
//                       <Calendar className="w-4 h-4 mr-1" />
//                       {formatDate(prediction.created_at)}
//                     </div>
                    
//                     <div className="flex space-x-2">
//                       <Button
//                         size="sm"
//                         variant="secondary"
//                         onClick={() => handleViewDetails(prediction)}
//                         className="hover:bg-blue-500/20 hover:text-blue-400"
//                       >
//                         <Eye size={16} />
//                       </Button>
                      
//                       <Button
//                         size="sm"
//                         variant="secondary"
//                         onClick={() => handleFavoriteClick(prediction)}
//                         loading={isAddingFavorite || isRemovingFavorite}
//                         className={`hover:bg-yellow-500/20 hover:text-yellow-400 ${
//                           isFavorite ? 'bg-yellow-500/20 text-yellow-400' : ''
//                         }`}
//                       >
//                         {isFavorite ? (
//                           <Star size={16} className="fill-yellow-400" />
//                         ) : (
//                           <Star size={16} />
//                         )}
//                       </Button>
                      
//                       <Button
//                         size="sm"
//                         variant="secondary"
//                         onClick={() => handleDeleteClick(prediction)}
//                         loading={isDeleting}
//                         className="hover:bg-red-500/20 hover:text-red-400"
//                       >
//                         <Trash2 size={16} />
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </Card>
//             </motion.div>
//           );
//         })}
//       </motion.div>

//       {filteredPredictions.length === 0 && (
//         <motion.div
//           className="text-center py-12"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           <div className="max-w-md mx-auto">
//             <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
//               <Package className="w-12 h-12 text-gray-400" />
//             </div>
//             <h3 className="text-white text-xl font-semibold mb-2">No predictions found</h3>
//             <p className="text-gray-400 mb-6">
//               {searchTerm || categoryFilter !== 'all' 
//                 ? 'Try changing your search or filter criteria'
//                 : 'You haven\'t made any predictions yet. Start by uploading an image!'}
//             </p>
//             <Button>
//               Make Your First Prediction
//             </Button>
//           </div>
//         </motion.div>
//       )}

//       {/* Add to Favourites Modal */}
//       {showFavoriteModal && predictionToFavorite && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-md w-full"
//           >
//             <div className="p-6">
//               {favoriteSuccess ? (
//                 <div className="text-center">
//                   <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-500/20 flex items-center justify-center">
//                     <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
//                   </div>
//                   <h3 className="text-white text-xl font-bold mb-2">Added to Favourites!</h3>
//                   <p className="text-gray-300 mb-6">
//                     {predictionToFavorite.product_name} has been added to your favourites.
//                   </p>
//                   <div className="flex justify-center">
//                     <Loader size="medium" variant="dots" color="yellow" />
//                   </div>
//                   <p className="text-gray-400 text-sm mt-4">Popup will close in 2 seconds...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="flex items-center space-x-3">
//                       <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
//                         <Star className="w-6 h-6 text-yellow-400" />
//                       </div>
//                       <div>
//                         <h3 className="text-white text-xl font-bold">Add to Favourites</h3>
//                         <p className="text-gray-400 text-sm">Save this prediction for later</p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={handleCancelFavorite}
//                       className="text-gray-400 hover:text-white"
//                     >
//                       <X size={24} />
//                     </button>
//                   </div>

//                   <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
//                     <div className="flex items-center justify-between mb-2">
//                       <h4 className="text-white font-medium">{predictionToFavorite.product_name}</h4>
//                       <span className="text-yellow-400 font-bold">
//                         {formatCurrency(predictionToFavorite.price_recommendation.recommended_price)}
//                       </span>
//                     </div>
//                     <div className="text-gray-400 text-sm">
//                       Category: {predictionToFavorite.product_category}
//                     </div>
//                     <div className="text-gray-400 text-sm">
//                       Confidence: {predictionToFavorite.confidence_score}%
//                     </div>
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-gray-400 text-sm mb-2">
//                         <MessageSquare className="w-4 h-4 inline mr-1" />
//                         Add Notes (Optional)
//                       </label>
//                       <textarea
//                         value={favoriteNotes}
//                         onChange={(e) => setFavoriteNotes(e.target.value)}
//                         placeholder="Why is this prediction important to you? e.g., 'Great profit margin', 'High demand product'"
//                         className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none min-h-[100px]"
//                         maxLength={200}
//                       />
//                       <div className="text-right text-gray-400 text-sm mt-1">
//                         {favoriteNotes.length}/200 characters
//                       </div>
//                     </div>
                    
//                     <div className="grid grid-cols-2 gap-3">
//                       <Button
//                         variant="secondary"
//                         onClick={handleCancelFavorite}
//                         className="w-full"
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         onClick={handleConfirmFavorite}
//                         loading={isAddingFavorite}
//                         className="w-full bg-yellow-500 hover:bg-yellow-600 border-yellow-500"
//                       >
//                         <Star size={16} className="mr-2" />
//                         {isAddingFavorite ? 'Adding...' : 'Add to Favourites'}
//                       </Button>
//                     </div>
                    
//                     <p className="text-gray-400 text-xs text-center">
//                       You can view all your favourites in the Favourites section
//                     </p>
//                   </div>
//                 </>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       )}

//       {/* Delete Confirmation Modal (Keep existing) */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-md w-full"
//           >
//             <div className="p-6">
//               {deleteSuccess ? (
//                 <div className="text-center">
//                   <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
//                     <CheckCircle className="w-8 h-8 text-green-400" />
//                   </div>
//                   <h3 className="text-white text-xl font-bold mb-2">Success!</h3>
//                   <p className="text-gray-300 mb-6">
//                     Prediction deleted successfully. Page will reload in a moment...
//                   </p>
//                   <div className="flex justify-center">
//                     <Loader size="medium" variant="dots" color="green" />
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="flex items-center space-x-3">
//                       <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
//                         <AlertTriangle className="w-6 h-6 text-red-400" />
//                       </div>
//                       <div>
//                         <h3 className="text-white text-xl font-bold">Delete Prediction</h3>
//                         <p className="text-gray-400 text-sm">This action cannot be undone</p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={handleCancelDelete}
//                       className="text-gray-400 hover:text-white"
//                     >
//                       <X size={24} />
//                     </button>
//                   </div>

//                   {predictionToDelete && (
//                     <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
//                       <div className="flex items-center justify-between mb-2">
//                         <h4 className="text-white font-medium">{predictionToDelete.product_name}</h4>
//                         <span className="text-yellow-400 font-bold">
//                           {formatCurrency(predictionToDelete.price_recommendation.recommended_price)}
//                         </span>
//                       </div>
//                       <div className="text-gray-400 text-sm">
//                         Category: {predictionToDelete.product_category}
//                       </div>
//                       <div className="text-gray-400 text-sm">
//                         Created: {formatDate(predictionToDelete.created_at)}
//                       </div>
//                     </div>
//                   )}

//                   <div className="space-y-4">
//                     <p className="text-gray-300">
//                       Are you sure you want to delete this prediction? All associated data will be permanently removed.
//                     </p>
                    
//                     <div className="grid grid-cols-2 gap-3">
//                       <Button
//                         variant="secondary"
//                         onClick={handleCancelDelete}
//                         className="w-full"
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         onClick={handleConfirmDelete}
//                         loading={isDeleting}
//                         className="w-full bg-red-500 hover:bg-red-600 border-red-500"
//                       >
//                         {isDeleting ? 'Deleting...' : 'Delete Forever'}
//                       </Button>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </motion.div>
//         </div>
//       )}

//       {/* Details Modal (Keep existing) */}
//       {selectedPrediction && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
//           >
//             <div className="p-6">
//               <div className="flex justify-between items-start mb-6">
//                 <div>
//                   <h2 className="text-2xl font-bold text-white mb-2">{selectedPrediction.product_name}</h2>
//                   <div className="flex items-center space-x-2">
//                     <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
//                       {selectedPrediction.product_category}
//                     </span>
//                     <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
//                       {selectedPrediction.analysis_source}
//                     </span>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setSelectedPrediction(null)}
//                   className="text-gray-400 hover:text-white"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 {/* Price Recommendation */}
//                 <Card>
//                   <h3 className="text-yellow-400 font-semibold mb-4">Price Recommendation</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Recommended Price:</span>
//                       <span className="text-white font-bold text-xl">
//                         {formatCurrency(selectedPrediction.price_recommendation.recommended_price)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Your Costs:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.price_recommendation.your_costs)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Potential Profit:</span>
//                       <span className="text-green-400 font-bold">
//                         {formatCurrency(selectedPrediction.price_recommendation.potential_profit)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Profit Percentage:</span>
//                       <span className="text-green-400 font-bold">
//                         {selectedPrediction.price_recommendation.profit_percentage.toFixed(1)}%
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Confidence:</span>
//                       <span className="text-white">{selectedPrediction.price_recommendation.confidence}</span>
//                     </div>
//                   </div>
//                 </Card>

//                 {/* Market Analysis */}
//                 <Card>
//                   <h3 className="text-blue-400 font-semibold mb-4">Market Analysis</h3>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Market Average:</span>
//                       <span className="text-white">{formatCurrency(selectedPrediction.market_analysis.average_price)}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Price Range:</span>
//                       <span className="text-white">
//                         {formatCurrency(selectedPrediction.market_analysis.price_range[0])} - {formatCurrency(selectedPrediction.market_analysis.price_range[1])}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Total Products Found:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.total_products_found}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-400">Sources Analyzed:</span>
//                       <span className="text-white">{selectedPrediction.market_analysis.sources_analyzed.join(', ')}</span>
//                     </div>
//                   </div>
//                 </Card>
//               </div>

//               {/* Competitive Analysis */}
//               <Card className="mb-6">
//                 <h3 className="text-red-400 font-semibold mb-4">Competitive Analysis</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-red-400 mb-2">{selectedPrediction.competitive_analysis.cheaper_competitors}</div>
//                     <div className="text-gray-400">Cheaper Competitors</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className="text-3xl font-bold text-green-400 mb-2">{selectedPrediction.competitive_analysis.expensive_competitors}</div>
//                     <div className="text-gray-400">More Expensive</div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800/50 rounded-lg">
//                     <div className={`text-3xl font-bold mb-2 ${
//                       selectedPrediction.competitive_analysis.competitiveness === 'High' ? 'text-green-400' :
//                       selectedPrediction.competitive_analysis.competitiveness === 'Medium' ? 'text-yellow-400' : 'text-red-400'
//                     }`}>
//                       {selectedPrediction.competitive_analysis.competitiveness}
//                     </div>
//                     <div className="text-gray-400">Competitiveness</div>
//                   </div>
//                 </div>
//               </Card>
//               <div className="flex justify-end space-x-3">
//                 <Button variant="secondary" onClick={() => setSelectedPrediction(null)}>
//                   Close
//                 </Button>
//                 <Button>
//                   Analyze Again
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </div>
//   );
// };

// // Main Page with ProtectedRoute
// const PredictionsPage: React.FC = () => {
//   return (
//     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
//       <PredictionsPageContent />
//     </ProtectedRoute>
//   );
// };

// export default PredictionsPage;

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, Trash2, Search, Filter, TrendingUp, DollarSign, 
  Target, Package, Calendar, BarChart, X, AlertTriangle,
  CheckCircle, Star, StarOff, MessageSquare, Heart,
  Info
} from 'lucide-react';
import { usePredictions } from '../../../hooks/usePredictions';
import ProtectedRoute from '../../../components/ProtectedRoute';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import Icon from '../../../components/Icon';
import Loader from '../../../components/Loader';
import type { Prediction } from '../../../types/api.types';

const PredictionsPageContent: React.FC = () => {
  const {
    predictions,
    isLoading,
    deletePrediction,
    isDeleting,
    addToFavorites,
    removeFromFavorites,
    isAddingFavorite,
    isRemovingFavorite,
    checkFavoriteStatus,
  } = usePredictions();

  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
  const [predictionToDelete, setPredictionToDelete] = useState<Prediction | null>(null);
  const [predictionToFavorite, setPredictionToFavorite] = useState<Prediction | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showFavoriteModal, setShowFavoriteModal] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [favoriteSuccess, setFavoriteSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [favoriteNotes, setFavoriteNotes] = useState('');
  const [favoriteStatus, setFavoriteStatus] = useState<Record<string, boolean>>({});
  const [showAlreadyFavoriteAlert, setShowAlreadyFavoriteAlert] = useState(false);
  const [alreadyFavoritePrediction, setAlreadyFavoritePrediction] = useState<Prediction | null>(null);

  // Filter predictions
  const filteredPredictions = predictions.filter(prediction => {
    const matchesSearch = prediction.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prediction.product_category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || prediction.product_category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories = ['all', ...Array.from(new Set(predictions.map(p => p.product_category)))];

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Check favourite status for all predictions on load
  useEffect(() => {
    const checkAllFavorites = async () => {
      const statusMap: Record<string, boolean> = {};
      for (const prediction of predictions) {
        try {
          const isFavorite = await checkFavoriteStatus(prediction.prediction_id);
          statusMap[prediction.prediction_id] = isFavorite;
        } catch (error) {
          statusMap[prediction.prediction_id] = false;
        }
      }
      setFavoriteStatus(statusMap);
    };

    if (predictions.length > 0) {
      checkAllFavorites();
    }
  }, [predictions, checkFavoriteStatus]);

  const handleViewDetails = (prediction: Prediction) => {
    setSelectedPrediction(prediction);
  };

  const handleDeleteClick = (prediction: Prediction) => {
    setPredictionToDelete(prediction);
    setShowDeleteModal(true);
  };

  // const handleFavoriteClick = (prediction: Prediction) => {
  //   const isCurrentlyFavorite = favoriteStatus[prediction.prediction_id];
    
  //   if (isCurrentlyFavorite) {
  //     // ✅ Show alert if already in favourites
  //     setAlreadyFavoritePrediction(prediction);
  //     setShowAlreadyFavoriteAlert(true);
  //     return;
  //   }
    
  //   try {
  //   const serverStatus = await checkFavoriteStatus(prediction.prediction_id);
  //   if (serverStatus) {
  //     // Server says it's already in favourites
  //     setFavoriteStatus(prev => ({
  //       ...prev,
  //       [prediction.prediction_id]: true
  //     }));
  //     setAlreadyFavoritePrediction(prediction);
  //     setShowAlreadyFavoriteAlert(true);
  //     return;
  //   }
  // } catch (error) {
  //   console.error('Error checking favourite status:', error);
  //   // Continue with adding anyway
  // }
  
  // // If not in favourites, show modal
  // setPredictionToFavorite(prediction);
  // setShowFavoriteModal(true);
  // };

  const handleFavoriteClick = async (prediction: Prediction) => {
  // First check current status
  const isCurrentlyFavorite = favoriteStatus[prediction.prediction_id];
  
  if (isCurrentlyFavorite) {
    // Already in favourites locally
    setAlreadyFavoritePrediction(prediction);
    setShowAlreadyFavoriteAlert(true);
    return;
  }
  
  // Double-check with server (optional)
  try {
    const serverStatus = await checkFavoriteStatus(prediction.prediction_id);
    if (serverStatus) {
      // Server says it's already in favourites
      setFavoriteStatus(prev => ({
        ...prev,
        [prediction.prediction_id]: true
      }));
      setAlreadyFavoritePrediction(prediction);
      setShowAlreadyFavoriteAlert(true);
      return;
    }
  } catch (error) {
    console.error('Error checking favourite status:', error);
    // Continue with adding anyway
  }
  
  // If not in favourites, show modal
  setPredictionToFavorite(prediction);
  setShowFavoriteModal(true);
};

  const handleViewFavorites = () => {
    setShowAlreadyFavoriteAlert(false);
    setAlreadyFavoritePrediction(null);
    window.location.href = '/history/favorites';
  };

  const handleRemoveFromFavorites = async () => {
    if (alreadyFavoritePrediction) {
      try {
        await removeFromFavorites(alreadyFavoritePrediction.prediction_id);
        setFavoriteStatus(prev => ({
          ...prev,
          [alreadyFavoritePrediction.prediction_id]: false
        }));
        // Show success toast
        console.log('Removed from favourites');
      } catch (error) {
        console.error('Failed to remove from favourites:', error);
      } finally {
        setShowAlreadyFavoriteAlert(false);
        setAlreadyFavoritePrediction(null);
      }
    }
  };

  // const handleConfirmFavorite = () => {
  //   if (predictionToFavorite) {
  //     addToFavorites({
  //       predictionId: predictionToFavorite.prediction_id,
  //       notes: favoriteNotes
  //     }, {
  //       onSuccess: () => {
  //         setFavoriteStatus(prev => ({
  //           ...prev,
  //           [predictionToFavorite.prediction_id]: true
  //         }));
  //         setFavoriteSuccess(true);
          
  //         // Show success message for 2 seconds
  //         setTimeout(() => {
  //           setShowFavoriteModal(false);
  //           setFavoriteSuccess(false);
  //           setPredictionToFavorite(null);
  //           setFavoriteNotes('');
  //         }, 2000);
  //       }
  //     });
  //   }
  //   else{
  //     setShowAlreadyFavoriteAlert(false);
  //   }
  // };

//   const handleConfirmFavorite = () => {
//   if (predictionToFavorite) {
//     addToFavorites({
//       predictionId: predictionToFavorite.prediction_id,
//       notes: favoriteNotes
//     }, {
//       onSuccess: () => {
//         setFavoriteStatus(prev => ({
//           ...prev,
//           [predictionToFavorite.prediction_id]: true
//         }));
//         setFavoriteSuccess(true);
        
//         // Show success message for 2 seconds
//         setTimeout(() => {
//           setShowFavoriteModal(false);
//           setFavoriteSuccess(false);
//           setPredictionToFavorite(null);
//           setFavoriteNotes('');
//         }, 2000);
//       },
//       onError: (error: any) => {
//         // ✅ Check if error is "already in favourites"
//         if (error?.response?.status === 409 || 
//             error?.message?.includes('already') || 
//             error?.message?.includes('duplicate')) {
          
//           // Show already in favourites alert
//           setAlreadyFavoritePrediction(predictionToFavorite);
//           setShowAlreadyFavoriteAlert(true);
//           setShowFavoriteModal(false);
//           setPredictionToFavorite(null);
//           setFavoriteNotes('');
          
//         } else {
//           // Other errors
//           console.error('Error adding to favourites:', error);
//           // You can show a generic error toast here
//         }
//       }
//     });
//   }
// };

  const handleConfirmFavorite = () => {
  if (predictionToFavorite) {
    addToFavorites({
      predictionId: predictionToFavorite.prediction_id,
      notes: favoriteNotes
    }, {
      onSuccess: () => {
        // ✅ Successfully added
        setFavoriteStatus(prev => ({
          ...prev,
          [predictionToFavorite.prediction_id]: true
        }));
        setFavoriteSuccess(true);
        
        // Show success message for 2 seconds
        setTimeout(() => {
          setShowFavoriteModal(false);
          setFavoriteSuccess(false);
          setPredictionToFavorite(null);
          setFavoriteNotes('');
        }, 2000);
      },
      onError: (error: any) => {
        // ✅ Check if error is "already in favourites" (409 Conflict)
        const errorMessage = error?.response?.data?.message || error?.message || '';
        const isAlreadyFavorite = 
          error?.response?.status === 409 ||
          errorMessage.toLowerCase().includes('already') ||
          errorMessage.toLowerCase().includes('duplicate') ||
          errorMessage.toLowerCase().includes('exist');
        
        if (isAlreadyFavorite) {
          // Show already in favourites alert
          setAlreadyFavoritePrediction(predictionToFavorite);
          setShowAlreadyFavoriteAlert(true);
          setShowFavoriteModal(false);
          setPredictionToFavorite(null);
          setFavoriteNotes('');
          
          // Also update local status
          setFavoriteStatus(prev => ({
            ...prev,
            [predictionToFavorite.prediction_id]: true
          }));
          
        } else {
          // Other errors - show error message
          console.error('Error adding to favourites:', error);
          alert(`Failed to add to favourites: ${errorMessage}`);
        }
      }
    });
  }
};

  const handleCancelFavorite = () => {
    setShowFavoriteModal(false);
    setPredictionToFavorite(null);
    setFavoriteNotes('');
    setFavoriteSuccess(false);
  };

  const handleConfirmDelete = async () => {
    if (predictionToDelete) {
      try {
        await deletePrediction(predictionToDelete.prediction_id);
        setDeleteSuccess(true);
        
        // Show success message for 2 seconds
        setTimeout(() => {
          setShowDeleteModal(false);
          setDeleteSuccess(false);
          setPredictionToDelete(null);
          
          // Reload the page after delete
          window.location.reload();
        }, 2000);
      } catch (error) {
        console.error('Delete failed:', error);
        setShowDeleteModal(false);
      }
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setPredictionToDelete(null);
    setDeleteSuccess(false);
  };

  // Show toast notification
  const showFavoriteToast = (message: string) => {
    // You can implement a proper toast notification here
    // For now, let's use a simple alert or console log
    console.log(message);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Loader size="xl" variant="spinner" text="Loading predictions..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
              My Predictions
            </h1>
            <p className="text-gray-300">
              View and manage all your price prediction analyses
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Icon name="History" size={32} />
            <span className="text-yellow-400 font-semibold">History</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <Package className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Predictions</p>
              <p className="text-white text-2xl font-bold">{predictions.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-green-500/20">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Profit %</p>
              <p className="text-white text-2xl font-bold">
                {predictions.length > 0 
                  ? `${(predictions.reduce((sum, p) => sum + p.price_recommendation.profit_percentage, 0) / predictions.length).toFixed(1)}%`
                  : '0%'
                }
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-yellow-500/20">
              <DollarSign className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Price</p>
              <p className="text-white text-2xl font-bold">
                {predictions.length > 0 
                  ? formatCurrency(predictions.reduce((sum, p) => sum + p.price_recommendation.recommended_price, 0) / predictions.length)
                  : '$0.00'
                }
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-purple-500/20">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Confidence</p>
              <p className="text-white text-2xl font-bold">
                {predictions.length > 0 
                  ? `${(predictions.reduce((sum, p) => sum + p.confidence_score, 0) / predictions.length).toFixed(1)}%`
                  : '0%'
                }
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search by product name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          
          <Button variant="secondary" size="sm">
            {/* <Filter size={16} className="mr-2" /> */}
            Sort By
          </Button>

          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => window.location.href = '/history/favorites'}
          >
            {/* <Heart size={16} className="mr-2" /> */}
            View Favourites
          </Button>
        </div>
      </motion.div>

      {/* Predictions Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {filteredPredictions.map((prediction, index) => {
          const isFavorite = favoriteStatus[prediction.prediction_id] || false;
          
          return (
            <motion.div
              key={prediction.prediction_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-yellow-500/50 transition-all duration-300 group">
                <div className="flex flex-col h-full">
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">{prediction.product_name}</h3>
                      <span className="inline-block px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded">
                        {prediction.product_category}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 font-bold text-xl">
                        {formatCurrency(prediction.price_recommendation.recommended_price)}
                      </div>
                      <div className="text-green-400 text-sm">
                        +{prediction.price_recommendation.profit_percentage.toFixed(1)}% profit
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-800/50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-400 text-sm">Confidence</span>
                      </div>
                      <div className="text-white font-semibold mt-1">{prediction.confidence_score}%</div>
                    </div>
                    
                    <div className="bg-gray-800/50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <BarChart className="w-4 h-4 text-blue-400" />
                        <span className="text-gray-400 text-sm">Market Avg</span>
                      </div>
                      <div className="text-white font-semibold mt-1">
                        {formatCurrency(prediction.market_analysis.average_price)}
                      </div>
                    </div>
                  </div>

                  {/* Competitive Analysis */}
                  <div className="mb-4">
                    <div className="text-gray-400 text-sm mb-2">Competitiveness</div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      prediction.competitive_analysis.competitiveness === 'High' 
                        ? 'bg-green-500/20 text-green-400'
                        : prediction.competitive_analysis.competitiveness === 'Medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {prediction.competitive_analysis.competitiveness}
                    </div>
                    <div className="text-gray-400 text-xs mt-1">
                      {prediction.competitive_analysis.cheaper_competitors} cheaper competitors
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-center">
                    <div className="text-gray-400 text-sm flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(prediction.created_at)}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleViewDetails(prediction)}
                        className="hover:bg-blue-500/20 hover:text-blue-400"
                      >
                        <Eye size={16} />
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleFavoriteClick(prediction)}
                        loading={isAddingFavorite || isRemovingFavorite}
                        className={`hover:bg-yellow-500/20 hover:text-yellow-400 ${
                          isFavorite ? 'bg-yellow-500/20 text-yellow-400' : ''
                        }`}
                        title={isFavorite ? "Already in favourites" : "Add to favourites"}
                      >
                        {isFavorite ? (
                          <Star size={16} className="fill-yellow-400" />
                        ) : (
                          <Star size={16} />
                        )}
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleDeleteClick(prediction)}
                        loading={isDeleting}
                        className="hover:bg-red-500/20 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {filteredPredictions.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">No predictions found</h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || categoryFilter !== 'all' 
                ? 'Try changing your search or filter criteria'
                : 'You haven\'t made any predictions yet. Start by uploading an image!'}
            </p>
            <Button>
              Make Your First Prediction
            </Button>
          </div>
        </motion.div>
      )}

      {/* Already in Favourites Alert Modal */}
      {showAlreadyFavoriteAlert && alreadyFavoritePrediction && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <Info className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-white text-xl font-bold">Already in Favourites</h3>
                    <p className="text-gray-400 text-sm">This prediction is already saved</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowAlreadyFavoriteAlert(false);
                    setAlreadyFavoritePrediction(null);
                  }}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">{alreadyFavoritePrediction.product_name}</h4>
                  <span className="text-yellow-400 font-bold">
                    {formatCurrency(alreadyFavoritePrediction.price_recommendation.recommended_price)}
                  </span>
                </div>
                <div className="text-gray-400 text-sm">
                  Category: {alreadyFavoritePrediction.product_category}
                </div>
                <div className="text-gray-400 text-sm">
                  Added to favourites: Already saved
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-gray-300 text-center">
                  This prediction is already in your favourites. What would you like to do?
                </p>
                
                <div className="grid grid-cols-1 gap-3">
                  <Button
                    onClick={handleViewFavorites}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 border-yellow-500"
                  >
                    <Heart size={16} className="mr-2" />
                    View My Favourites
                  </Button>
                  
                  <Button
                    onClick={handleRemoveFromFavorites}
                    variant="secondary"
                    className="w-full hover:bg-red-500/20 hover:text-red-400"
                    loading={isRemovingFavorite}
                  >
                    <StarOff size={16} className="mr-2" />
                    Remove from Favourites
                  </Button>
                  
                  <Button
                    onClick={() => {
                      setShowAlreadyFavoriteAlert(false);
                      setAlreadyFavoritePrediction(null);
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Close
                  </Button>
                </div>
                
                <p className="text-gray-400 text-xs text-center mt-4">
                  You can manage all your favourites in the Favourites section
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add to Favourites Modal */}
      {showFavoriteModal && predictionToFavorite && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              {favoriteSuccess ? (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">Added to Favourites!</h3>
                  <p className="text-gray-300 mb-6">
                    {predictionToFavorite.product_name} has been added to your favourites.
                  </p>
                  <div className="flex justify-center">
                    <Loader size="medium" variant="dots" color="yellow" />
                  </div>
                  <p className="text-gray-400 text-sm mt-4">Popup will close in 2 seconds...</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                        <Star className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="text-white text-xl font-bold">Add to Favourites</h3>
                        <p className="text-gray-400 text-sm">Save this prediction for later</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCancelFavorite}
                      className="text-gray-400 hover:text-white"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{predictionToFavorite.product_name}</h4>
                      <span className="text-yellow-400 font-bold">
                        {formatCurrency(predictionToFavorite.price_recommendation.recommended_price)}
                      </span>
                    </div>
                    <div className="text-gray-400 text-sm">
                      Category: {predictionToFavorite.product_category}
                    </div>
                    <div className="text-gray-400 text-sm">
                      Confidence: {predictionToFavorite.confidence_score}%
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">
                        <MessageSquare className="w-4 h-4 inline mr-1" />
                        Add Notes (Optional)
                      </label>
                      <textarea
                        value={favoriteNotes}
                        onChange={(e) => setFavoriteNotes(e.target.value)}
                        placeholder="Why is this prediction important to you? e.g., 'Great profit margin', 'High demand product'"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none min-h-[100px]"
                        maxLength={200}
                      />
                      <div className="text-right text-gray-400 text-sm mt-1">
                        {favoriteNotes.length}/200 characters
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="secondary"
                        onClick={handleCancelFavorite}
                        className="w-full"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleConfirmFavorite}
                        loading={isAddingFavorite}
                        className="w-full bg-yellow-500 hover:bg-yellow-600 border-yellow-500"
                      >
                        <Star size={16} className="mr-2" />
                        {isAddingFavorite ? 'Adding...' : 'Add to Favourites'}
                      </Button>
                    </div>
                    
                    <p className="text-gray-400 text-xs text-center">
                      You can view all your favourites in the Favourites section
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              {deleteSuccess ? (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">Success!</h3>
                  <p className="text-gray-300 mb-6">
                    Prediction deleted successfully. Page will reload in a moment...
                  </p>
                  <div className="flex justify-center">
                    <Loader size="medium" variant="dots" color="green" />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-red-400" />
                      </div>
                      <div>
                        <h3 className="text-white text-xl font-bold">Delete Prediction</h3>
                        <p className="text-gray-400 text-sm">This action cannot be undone</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCancelDelete}
                      className="text-gray-400 hover:text-white"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {predictionToDelete && (
                    <div className="mb-6 p-4 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-medium">{predictionToDelete.product_name}</h4>
                        <span className="text-yellow-400 font-bold">
                          {formatCurrency(predictionToDelete.price_recommendation.recommended_price)}
                        </span>
                      </div>
                      <div className="text-gray-400 text-sm">
                        Category: {predictionToDelete.product_category}
                      </div>
                      <div className="text-gray-400 text-sm">
                        Created: {formatDate(predictionToDelete.created_at)}
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <p className="text-gray-300">
                      Are you sure you want to delete this prediction? All associated data will be permanently removed.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="secondary"
                        onClick={handleCancelDelete}
                        className="w-full"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleConfirmDelete}
                        loading={isDeleting}
                        className="w-full bg-red-500 hover:bg-red-600 border-red-500"
                      >
                        {isDeleting ? 'Deleting...' : 'Delete Forever'}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Details Modal */}
      {selectedPrediction && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedPrediction.product_name}</h2>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
                      {selectedPrediction.product_category}
                    </span>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                      {selectedPrediction.analysis_source}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPrediction(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Price Recommendation */}
                <Card>
                  <h3 className="text-yellow-400 font-semibold mb-4">Price Recommendation</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Recommended Price:</span>
                      <span className="text-white font-bold text-xl">
                        {formatCurrency(selectedPrediction.price_recommendation.recommended_price)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Your Costs:</span>
                      <span className="text-white">{formatCurrency(selectedPrediction.price_recommendation.your_costs)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Potential Profit:</span>
                      <span className="text-green-400 font-bold">
                        {formatCurrency(selectedPrediction.price_recommendation.potential_profit)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Profit Percentage:</span>
                      <span className="text-green-400 font-bold">
                        {selectedPrediction.price_recommendation.profit_percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Confidence:</span>
                      <span className="text-white">{selectedPrediction.price_recommendation.confidence}</span>
                    </div>
                  </div>
                </Card>

                {/* Market Analysis */}
                <Card>
                  <h3 className="text-blue-400 font-semibold mb-4">Market Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Market Average:</span>
                      <span className="text-white">{formatCurrency(selectedPrediction.market_analysis.average_price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Price Range:</span>
                      <span className="text-white">
                        {formatCurrency(selectedPrediction.market_analysis.price_range[0])} - {formatCurrency(selectedPrediction.market_analysis.price_range[1])}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Products Found:</span>
                      <span className="text-white">{selectedPrediction.market_analysis.total_products_found}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Sources Analyzed:</span>
                      <span className="text-white">{selectedPrediction.market_analysis.sources_analyzed.join(', ')}</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Competitive Analysis */}
              <Card className="mb-6">
                <h3 className="text-red-400 font-semibold mb-4">Competitive Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-3xl font-bold text-red-400 mb-2">{selectedPrediction.competitive_analysis.cheaper_competitors}</div>
                    <div className="text-gray-400">Cheaper Competitors</div>
                  </div>
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-3xl font-bold text-green-400 mb-2">{selectedPrediction.competitive_analysis.expensive_competitors}</div>
                    <div className="text-gray-400">More Expensive</div>
                  </div>
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <div className={`text-3xl font-bold mb-2 ${
                      selectedPrediction.competitive_analysis.competitiveness === 'High' ? 'text-green-400' :
                      selectedPrediction.competitive_analysis.competitiveness === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {selectedPrediction.competitive_analysis.competitiveness}
                    </div>
                    <div className="text-gray-400">Competitiveness</div>
                  </div>
                </div>
              </Card>
              <div className="flex justify-end space-x-3">
                <Button variant="secondary" onClick={() => setSelectedPrediction(null)}>
                  Close
                </Button>
                <Button>
                  Analyze Again
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

// Main Page with ProtectedRoute
const PredictionsPage: React.FC = () => {
  return (
    <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
      <PredictionsPageContent />
    </ProtectedRoute>
  );
};

export default PredictionsPage;