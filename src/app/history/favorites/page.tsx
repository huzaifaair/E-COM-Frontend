// 'use client';

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Eye, Heart, Search } from 'lucide-react';
// import { usePredictions } from '../../../hooks/usePredictions';
// import NeonModal from '../../../components/neon/NeonModal';
// import NeonButton from '../../../components/neon/NeonButton';
// import NeonCard from '../../../components/neon/NeonCard';
// import NeonInput from '../../../components/neon/NeonInput';
// import NeonLoader from '../../../components/neon/NeonLoader';
// import PredictionsTableSkeleton from '../../../components/history/PredictionsTableSkeleton';
// import type { Prediction } from '../../../types/api.types';
// import ProtectedRoute from '../../../components/ProtectedRoute';

// const FavoritesPage: React.FC = () => {
//   const {
//     favorites,
//     isFavoritesLoading,
//     removeFromFavorites,
//     isRemovingFavorite,
//   } = usePredictions();

//   const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredFavorites = favorites.filter(prediction =>
//     prediction.fileName.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleViewDetails = (prediction: Prediction) => {
//     setSelectedPrediction(prediction);
//   };

//   const handleRemoveFavorite = (prediction: Prediction) => {
//     removeFromFavorites(prediction.id);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'completed':
//         return 'text-green-400';
//       case 'processing':
//         return 'text-yellow-400';
//       case 'failed':
//         return 'text-red-400';
//       default:
//         return 'text-gray-400';
//     }
//   };

//   if (isFavoritesLoading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <NeonLoader />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <h1
//           className="text-3xl font-bold text-white mb-6"
//           style={{
//             textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700',
//           }}
//         >
//           Favorite Predictions
//         </h1>

//         {/* Search */}
//         <div className="relative mb-6">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" size={20} />
//           <NeonInput
//             type="text"
//             placeholder="Search favorites..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             neonColor="yellow"
//           />
//         </div>

//         {/* Table */}
//         {isFavoritesLoading ? (
//           <PredictionsTableSkeleton />
//         ) : (
//           <NeonCard borderColor="yellow" innerGlow>
//             <div className="overflow-x-auto">
//               <table className="w-full border-collapse">
//                 <thead>
//                   <tr className="border-b border-gray-700">
//                     <th className="text-left py-3 px-4 text-white font-semibold bg-gray-900">File Name</th>
//                     <th className="text-left py-3 px-4 text-white font-semibold bg-gray-900">Status</th>
//                     <th className="text-left py-3 px-4 text-white font-semibold bg-gray-900">Confidence</th>
//                     <th className="text-left py-3 px-4 text-white font-semibold bg-gray-900">Created</th>
//                     <th className="text-left py-3 px-4 text-white font-semibold bg-gray-900">Actions</th>
//                   </tr>
//                 </thead>
//               <tbody>
//                 {filteredFavorites.map((prediction, index) => (
//                   <motion.tr
//                     key={prediction.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                     className="border-b border-gray-800 hover:bg-gray-900/50"
//                   >
//                     <td className="py-4 px-4 text-white">{prediction.fileName}</td>
//                     <td className="py-4 px-4">
//                       <span className={`capitalize ${getStatusColor(prediction.status)}`}>
//                         {prediction.status}
//                       </span>
//                     </td>
//                     <td className="py-4 px-4 text-white">
//                       {prediction.confidence ? `${(prediction.confidence * 100).toFixed(1)}%` : 'N/A'}
//                     </td>
//                     <td className="py-4 px-4 text-white">
//                       {new Date(prediction.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="py-4 px-4">
//                       <div className="flex space-x-2">
//                         <NeonButton
//                           onClick={() => handleViewDetails(prediction)}
//                           size="sm"
//                           disabled={isRemovingFavorite}
//                         >
//                           <Eye size={16} />
//                         </NeonButton>
//                         <NeonButton
//                           onClick={() => handleRemoveFavorite(prediction)}
//                           size="sm"
//                           variant="secondary"
//                           disabled={isRemovingFavorite}
//                         >
//                           <Heart
//                             size={16}
//                             fill="currentColor"
//                             className="text-red-500"
//                           />
//                         </NeonButton>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           </NeonCard>
//         )}

//         {filteredFavorites.length === 0 && (
//           <div className="text-center py-12">
//             <p className="text-gray-400">
//               {favorites.length === 0 ? 'No favorite predictions yet.' : 'No favorites match your search.'}
//             </p>
//           </div>
//         )}
//       </motion.div>

//       {/* Details Modal */}
//       <NeonModal
//         isOpen={!!selectedPrediction}
//         onClose={() => setSelectedPrediction(null)}
//         title="Prediction Details"
//       >
//         {selectedPrediction && (
//           <div className="space-y-4">
//             <div>
//               <h3 className="text-yellow-400 font-semibold mb-2">File Information</h3>
//               <p className="text-white"><strong>Name:</strong> {selectedPrediction.fileName}</p>
//               <p className="text-white"><strong>Status:</strong> <span className={getStatusColor(selectedPrediction.status)}>{selectedPrediction.status}</span></p>
//               <p className="text-white"><strong>Created:</strong> {new Date(selectedPrediction.createdAt).toLocaleString()}</p>
//             </div>

//             {selectedPrediction.result && (
//               <div>
//                 <h3 className="text-yellow-400 font-semibold mb-2">Prediction Result</h3>
//                 {selectedPrediction.result.predictedPrice && (
//                   <p className="text-white"><strong>Predicted Price:</strong> ${selectedPrediction.result.predictedPrice.toFixed(2)}</p>
//                 )}
//                 {selectedPrediction.result.category && (
//                   <p className="text-white"><strong>Category:</strong> {selectedPrediction.result.category}</p>
//                 )}
//                 {selectedPrediction.result.confidence && (
//                   <p className="text-white"><strong>Confidence:</strong> {(selectedPrediction.result.confidence * 100).toFixed(1)}%</p>
//                 )}
//               </div>
//             )}

//             {selectedPrediction.confidence && (
//               <div>
//                 <h3 className="text-yellow-400 font-semibold mb-2">Confidence</h3>
//                 <div className="w-full bg-gray-800 border border-yellow-500/30 rounded-lg p-2">
//                   <div
//                     className="bg-yellow-500 h-4 rounded"
//                     style={{ width: `${selectedPrediction.confidence * 100}%` }}
//                   />
//                 </div>
//                 <p className="text-white text-sm mt-1">{(selectedPrediction.confidence * 100).toFixed(1)}%</p>
//               </div>
//             )}
//           </div>
//         )}
//       </NeonModal>
//     </div>
//   );
// };

// const FavoritesPageContent: React.FC = () => {
//   return (
//     <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
//       <FavoritesPage />
//     </ProtectedRoute>
//   );
// };

// export default FavoritesPageContent;

// // export default FavoritesPage;

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, Heart, Search, Trash2, Star, Edit, X, 
  Package, Calendar, DollarSign, TrendingUp, Target,
  BarChart, MessageSquare, Check, AlertCircle
} from 'lucide-react';
import { usePredictions } from '../../../hooks/usePredictions';
import ProtectedRoute from '../../../components/ProtectedRoute';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import Icon from '../../../components/Icon';
import Loader from '../../../components/Loader';
import type { Favorite } from '../../../types/api.types';

const FavouritesPageContent: React.FC = () => {
  const {
    favourites,
    favouritesSummary,
    isFavoritesLoading,
    removeFromFavorites,
    updateFavoriteNotes,
    isRemovingFavorite,
    isUpdatingNotes,
  } = usePredictions();

  const [selectedFavorite, setSelectedFavorite] = useState<Favorite | null>(null);
  const [editingFavorite, setEditingFavorite] = useState<Favorite | null>(null);
  const [notesInput, setNotesInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Filter favourites
  const filteredFavourites = favourites.filter(favorite => {
    return favorite.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           favorite.product_category.toLowerCase().includes(searchTerm.toLowerCase()) ||
           favorite.notes.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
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

  // Show toast notification
  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Handle view details
  const handleViewDetails = (favorite: Favorite) => {
    setSelectedFavorite(favorite);
  };

  // Handle edit notes
  const handleEditNotes = (favorite: Favorite) => {
    setEditingFavorite(favorite);
    setNotesInput(favorite.notes);
  };

  // Handle save notes
  const handleSaveNotes = async () => {
    if (editingFavorite && notesInput.trim()) {
      try {
        await updateFavoriteNotes({
          favouriteId: editingFavorite.favourite_id,
          notes: notesInput
        });
        showNotification('Notes updated successfully!', 'success');
        setEditingFavorite(null);
      } catch (error) {
        showNotification('Failed to update notes', 'error');
      }
    }
  };

  // Handle remove favorite
  const handleRemoveFavorite = async (favorite: Favorite) => {
    try {
      await removeFromFavorites(favorite.prediction_id);
      showNotification('Removed from favorites', 'success');
    } catch (error) {
      showNotification('Failed to remove from favorites', 'error');
    }
  };

  // Handle star click with animation
  const handleStarClick = async (favorite: Favorite) => {
    // Show temporary animation
    const starBtn = document.getElementById(`star-${favorite.favourite_id}`);
    if (starBtn) {
      starBtn.classList.add('animate-pulse', 'text-yellow-400');
      setTimeout(() => {
        starBtn.classList.remove('animate-pulse');
      }, 500);
    }
    
    await handleRemoveFavorite(favorite);
  };

  if (isFavoritesLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Loader size="xl" variant="spinner" text="Loading your favourites..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-8">
      {/* Toast Notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg ${
            toastType === 'success' 
              ? 'bg-green-500/20 border border-green-500/30' 
              : 'bg-red-500/20 border border-red-500/30'
          }`}
        >
          <div className="flex items-center space-x-3">
            {toastType === 'success' ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400" />
            )}
            <p className="text-white">{toastMessage}</p>
          </div>
        </motion.div>
      )}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-glow">
              ⭐ My Favourites
            </h1>
            <p className="text-gray-300">
              Your saved predictions and market insights
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-2 rounded-lg bg-yellow-500/20">
              <Heart className="w-8 h-8 text-yellow-400" fill="#FFD700" />
            </div>
            <div className="text-right">
              <div className="text-yellow-400 text-2xl font-bold">{favouritesSummary.total_favourites}</div>
              <div className="text-gray-400 text-sm">Total Favourites</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search favourites by product name, category, or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-3"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </motion.div>

      {/* Favourites Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {filteredFavourites.map((favorite, index) => (
          <motion.div
            key={favorite.favourite_id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:border-yellow-500/50 transition-all duration-300 relative group">
              {/* Star Button with Animation */}
              <button
                id={`star-${favorite.favourite_id}`}
                onClick={() => handleStarClick(favorite)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-800/80 hover:bg-yellow-500/20 transition-colors group-hover:scale-110"
                disabled={isRemovingFavorite}
                title="Remove from favourites"
              >
                <Star 
                  className="w-5 h-5 text-yellow-400" 
                  fill="#FFD700"
                />
              </button>

              {/* Edit Notes Button */}
              <button
                onClick={() => handleEditNotes(favorite)}
                className="absolute top-16 right-4 z-10 p-2 rounded-full bg-gray-800/80 hover:bg-blue-500/20 transition-colors opacity-0 group-hover:opacity-100"
                title="Edit notes"
              >
                <Edit className="w-5 h-5 text-blue-400" />
              </button>

              <div className="flex flex-col h-full pt-4">
                {/* Product Info */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">{favorite.product_category}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{favorite.product_name}</h3>
                  
                  {/* Notes Preview */}
                  <div className="flex items-start space-x-2 mt-3">
                    <MessageSquare className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-300 text-sm line-clamp-2">
                      {favorite.notes || 'No notes added'}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-800/50 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-yellow-400" />
                      <span className="text-gray-400 text-sm">Price</span>
                    </div>
                    <div className="text-white font-semibold mt-1">
                      {formatCurrency(favorite.price_recommendation.recommended_price)}
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-gray-400 text-sm">Profit</span>
                    </div>
                    <div className="text-green-400 font-semibold mt-1">
                      +{favorite.price_recommendation.profit_percentage?.toFixed(1) || '0'}%
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4 text-purple-400" />
                      <span className="text-gray-400 text-sm">Confidence</span>
                    </div>
                    <span className="text-white font-medium">{favorite.confidence_score?.toFixed(0) || '0'}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BarChart className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-400 text-sm">Market Avg</span>
                    </div>
                    <span className="text-white font-medium">
                      {formatCurrency(favorite.market_analysis?.average_price || 0)}
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-4 border-t border-gray-800">
                  <div className="flex items-center justify-between">
                    <div className="text-gray-400 text-sm flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(favorite.added_to_favourites_at)}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleViewDetails(favorite)}
                      >
                        <Eye size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleRemoveFavorite(favorite)}
                        loading={isRemovingFavorite}
                        className="hover:bg-red-500/20 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredFavourites.length === 0 && (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <Heart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-white text-2xl font-semibold mb-3">
              {searchTerm ? 'No matching favourites' : 'No favourites yet'}
            </h3>
            <p className="text-gray-400 mb-8">
              {searchTerm 
                ? 'Try a different search term'
                : 'Click the star icon on any prediction to add it to your favourites!'}
            </p>
            {/* {!searchTerm && (
              <Button size="lg" className="px-8">
                <Star className="w-5 h-5 ml-2" />
                Browse Predictions
              </Button>
            )} */}

            {/* {!searchTerm && (
              <Button 
                size="lg" 
                className="px-8"
                onClick={() => window.location.href = '/history/predictions'}
              >
                <Star className="w-5 h-5" />
                Browse Predictions 
              </Button>
            )} */}

            {/* {!searchTerm && (
                <button
                  onClick={() => window.location.href = '/history/predictions'}
                  className="group relative px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg font-semibold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <span>Browse</span>
                  <div className="relative">
                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
                    <Star className="w-6 h-6 relative z-10" />
                  </div>
                  <span>Predictions</span>
                </button>
              )} */}

              {!searchTerm && (
                <Button 
                  size="lg" 
                  className="px-8"
                  onClick={() => window.location.href = '/history/predictions'}
                >
                  Browse Predictions
                </Button>
              )}
          </div>
        </motion.div>
      )}

      {/* Edit Notes Modal */}
      {editingFavorite && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">Edit Notes</h2>
                  <p className="text-gray-400">Update notes for: {editingFavorite.product_name}</p>
                </div>
                <button
                  onClick={() => setEditingFavorite(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Notes</label>
                  <textarea
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-yellow-500 focus:outline-none resize-none"
                    rows={4}
                    placeholder="Add your notes here..."
                    maxLength={500}
                  />
                  <div className="text-right text-gray-500 text-sm mt-1">
                    {notesInput.length}/500 characters
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setEditingFavorite(null)}
                    className="w-full"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveNotes}
                    loading={isUpdatingNotes}
                    disabled={!notesInput.trim()}
                    className="w-full"
                  >
                    Save Notes
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* View Details Modal */}
      {selectedFavorite && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="w-6 h-6 text-yellow-400" fill="#FFD700" />
                    <h2 className="text-2xl font-bold text-white">{selectedFavorite.product_name}</h2>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
                      {selectedFavorite.product_category}
                    </span>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                      Favourite
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFavorite(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Notes Section */}
              <Card className="mb-6">
                <h3 className="text-yellow-400 font-semibold mb-3 flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Your Notes
                </h3>
                <p className="text-white">{selectedFavorite.notes || 'No notes added'}</p>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Price Details */}
                <Card>
                  <h3 className="text-yellow-400 font-semibold mb-4">Price Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Recommended Price:</span>
                      <span className="text-white font-bold text-xl">
                        {formatCurrency(selectedFavorite.price_recommendation.recommended_price)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Potential Profit:</span>
                      <span className="text-green-400 font-bold">
                        {formatCurrency(selectedFavorite.price_recommendation.potential_profit)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Profit Percentage:</span>
                      <span className="text-green-400 font-bold">
                        {selectedFavorite.price_recommendation.profit_percentage?.toFixed(1) || '0'}%
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Market Details */}
                <Card>
                  <h3 className="text-blue-400 font-semibold mb-4">Market Insights</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Market Average:</span>
                      <span className="text-white">
                        {formatCurrency(selectedFavorite.market_analysis?.average_price || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Price Range:</span>
                      <span className="text-white">
                        {formatCurrency(selectedFavorite.market_analysis?.price_range?.[0] || 0)} - 
                        {formatCurrency(selectedFavorite.market_analysis?.price_range?.[1] || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Products Found:</span>
                      <span className="text-white">{selectedFavorite.market_analysis?.total_products_found || 0}</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Dates */}
              <Card className="mb-6">
                <h3 className="text-purple-400 font-semibold mb-4">Timeline</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Added to Favourites:</span>
                    <span className="text-white">{formatDate(selectedFavorite.added_to_favourites_at)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Prediction Created:</span>
                    <span className="text-white">{formatDate(selectedFavorite.created_at)}</span>
                  </div>
                </div>
              </Card>

              <div className="flex justify-end space-x-3">
                <Button 
                  variant="secondary" 
                  onClick={() => setSelectedFavorite(null)}
                >
                  Close
                </Button>
                <Button 
                  onClick={() => handleEditNotes(selectedFavorite)}
                >
                  <Edit size={16} className="mr-2" />
                  Edit Notes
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
const FavouritesPage: React.FC = () => {
  return (
    <ProtectedRoute allowedRoles={['USER', 'SELLER']}>
      <FavouritesPageContent />
    </ProtectedRoute>
  );
};

export default FavouritesPage;