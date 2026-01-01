// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { predictionsService } from '../services/predictions';
// import { usePredictionsStore } from '../stores/predictions.store';
// import type { UploadPredictionRequest } from '../types/api.types';

// export const usePredictions = () => {
//   const queryClient = useQueryClient();
//   const { setRecentPredictions, addFavorite, removeFavorite, updatePrediction } = usePredictionsStore();

//   const predictionsQuery = useQuery({
//     queryKey: ['predictions'],
//     queryFn: () => predictionsService.getUserPredictions(),
//   });

//   const statsQuery = useQuery({
//     queryKey: ['predictionStats'],
//     queryFn: () => predictionsService.getPredictionStats(),
//   });

//   const favoritesQuery = useQuery({
//     queryKey: ['favorites'],
//     queryFn: () => predictionsService.getFavorites(),
//   });

//   const uploadMutation = useMutation({
//     mutationFn: (data: UploadPredictionRequest) => predictionsService.uploadPrediction(data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['predictions'] });
//       queryClient.invalidateQueries({ queryKey: ['predictionStats'] });
//     },
//   });

//   const addFavoriteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.addToFavorites(predictionId),
//     onSuccess: (_, predictionId) => {
//       updatePrediction(predictionId, { isFavorite: true });
//       queryClient.invalidateQueries({ queryKey: ['favorites'] });
//     },
//   });

//   const removeFavoriteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.removeFromFavorites(predictionId),
//     onSuccess: (_, predictionId) => {
//       updatePrediction(predictionId, { isFavorite: false });
//       queryClient.invalidateQueries({ queryKey: ['favorites'] });
//     },
//   });

//   const deleteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.deletePrediction(predictionId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['predictions'] });
//       queryClient.invalidateQueries({ queryKey: ['predictionStats'] });
//       queryClient.invalidateQueries({ queryKey: ['favorites'] });
//     },
//   });

//   return {
//     predictions: predictionsQuery.data?.data || [],
//     stats: statsQuery.data,
//     favorites: favoritesQuery.data?.data || [],
//     isLoading: predictionsQuery.isLoading,
//     isStatsLoading: statsQuery.isLoading,
//     isFavoritesLoading: favoritesQuery.isLoading,
//     uploadPrediction: uploadMutation.mutate,
//     addToFavorites: addFavoriteMutation.mutate,
//     removeFromFavorites: removeFavoriteMutation.mutate,
//     deletePrediction: deleteMutation.mutate,
//     isUploading: uploadMutation.isPending,
//     isAddingFavorite: addFavoriteMutation.isPending,
//     isRemovingFavorite: removeFavoriteMutation.isPending,
//     isDeleting: deleteMutation.isPending,
//   };
// };

// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { predictionsService } from '../services/predictions';
// import { usePredictionsStore } from '../stores/predictions.store';
// import type { Prediction } from '..//types/api.types';

// export const usePredictions = () => {
//   const queryClient = useQueryClient();
//   const { setRecentPredictions } = usePredictionsStore();

//   const predictionsQuery = useQuery({
//     queryKey: ['predictions'],
//     queryFn: async () => {
//       const response = await predictionsService.getUserPredictions();
//       setRecentPredictions(response.predictions);
//       return response;
//     },
//   });

//   const addFavoriteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.addToFavorites(predictionId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['predictions'] });
//       queryClient.invalidateQueries({ queryKey: ['favorites'] });
//     },
//   });

//   const removeFavoriteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.removeFromFavorites(predictionId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['predictions'] });
//       queryClient.invalidateQueries({ queryKey: ['favorites'] });
//     },
//   });

//   const deleteMutation = useMutation({
//     mutationFn: (predictionId: string) => predictionsService.deletePrediction(predictionId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['predictions'] });
//     },
//   });

//   return {
//     predictions: predictionsQuery.data?.predictions || [],
//     pagination: predictionsQuery.data?.pagination || { page: 1, pages: 1, per_page: 10, total: 0 },
//     summary: predictionsQuery.data?.summary || { total_predictions: 0, first_prediction: '', last_prediction: '' },
//     isLoading: predictionsQuery.isLoading,
//     isError: predictionsQuery.isError,
//     uploadPrediction: () => {}, // Add later if needed
//     addToFavorites: addFavoriteMutation.mutate,
//     removeFromFavorites: removeFavoriteMutation.mutate,
//     deletePrediction: deleteMutation.mutate,
//     isAddingFavorite: addFavoriteMutation.isPending,
//     isRemovingFavorite: removeFavoriteMutation.isPending,
//     isDeleting: deleteMutation.isPending,
//   };
// };

// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { predictionsService } from '../services/predictions';
// import { usePredictionsStore } from '../stores/predictions.store';
// import type { Prediction, UserStats, Favorite  } from '../types/api.types';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { predictionsService } from '../services/predictions';
import { usePredictionsStore } from '../stores/predictions.store';
import type { UploadPredictionRequest, UploadPredictionResponse } from '../types/api.types';
import { toast } from 'react-toastify';

export const usePredictions = () => {
  const queryClient = useQueryClient();
  const { setRecentPredictions, setStats } = usePredictionsStore();

  // Get user predictions
  // const predictionsQuery = useQuery({
  //   queryKey: ['predictions'],
  //   queryFn: async () => {
  //     const response = await predictionsService.getUserPredictions();
  //     setRecentPredictions(response.predictions);
  //     return response;
  //   },
  // });

   const predictionsQuery = useQuery({
    queryKey: ['predictions'],
    queryFn: async () => {
      const response = await predictionsService.getUserPredictions();
      setRecentPredictions(response.predictions);
      return response;
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Get user stats
  const statsQuery = useQuery({
    queryKey: ['predictionStats'],
    queryFn: async () => {
      const response = await predictionsService.getPredictionStats();
      setStats(response);
      return response;
    },
    retry: 2,
  });

  const analyticsQuery = useQuery({
  queryKey: ['predictionAnalytics'],
  queryFn: async () => {
    // You might need to create a new service function for this
    // Or use existing getPredictionStats if it returns more data
    return statsQuery.data; // For now, using same stats
  },
});


  // Get single prediction detail
  const getPredictionDetail = (predictionId: string) => {
    return useQuery({
      queryKey: ['prediction', predictionId],
      queryFn: () => predictionsService.getPredictionById(predictionId),
      enabled: !!predictionId,
      retry: 2,
    });
  };

   // Get user favourites
  const favouritesQuery = useQuery({
    queryKey: ['favourites'],
    queryFn: async () => {
      const response = await predictionsService.getFavorites();
      return response;
    },
    retry: 2,
  });


  // Add to favorites
  // const addFavoriteMutation = useMutation({
  //   mutationFn: (predictionId: string) => predictionsService.addToFavorites(predictionId),
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['predictions'] });
  //     queryClient.invalidateQueries({ queryKey: ['favorites'] });
  //   },
  // });

  const addFavoriteMutation = useMutation({
    mutationFn: (data: { predictionId: string; notes?: string }) => 
      predictionsService.addToFavorites(data.predictionId, data.notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['predictions'] });
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
    // ✅ Add onError for better error handling
    onError: (error: any) => {
    console.error('Add to favourites error:', error);
    // Error will be passed to component
  },
  });

  // // Remove from favorites
  // const removeFavoriteMutation = useMutation({
  //   mutationFn: (predictionId: string) => predictionsService.removeFromFavorites(predictionId),
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['predictions'] });
  //     queryClient.invalidateQueries({ queryKey: ['favorites'] });
  //   },
  // });

  const removeFavoriteMutation = useMutation({
    mutationFn: (predictionId: string) => 
      predictionsService.removeFromFavorites(predictionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['predictions'] });
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
  });

  // Delete prediction
  const deleteMutation = useMutation({
    mutationFn: (predictionId: string) => predictionsService.deletePrediction(predictionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['predictions'] });
      queryClient.invalidateQueries({ queryKey: ['predictionStats'] });
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
  });

   // Update favorite notes
  const updateFavoriteNotesMutation = useMutation({
    mutationFn: (data: { favouriteId: string; notes: string }) => 
      predictionsService.updateFavoriteNotes(data.favouriteId, data.notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
  });


   const checkFavoriteStatus = async (predictionId: string) => {
    try {
      const response = await predictionsService.checkFavoriteStatus(predictionId);
      return response.is_favorite;
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  };

    const fetchPredictionDetail = async (predictionId: string) => {
    try {
      const response = await predictionsService.getPredictionById(predictionId);
      return response;
    } catch (error) {
      console.error('Error fetching prediction detail:', error);
      throw error;
    }
  };


  // Toggle favorite (add/remove)
  const toggleFavorite = async (predictionId: string, notes?: string) => {
    const isFavorite = await checkFavoriteStatus(predictionId);
    
    if (isFavorite) {
      removeFavoriteMutation.mutate(predictionId);
    } else {
      addFavoriteMutation.mutate({ predictionId, notes });
    }
    
    return !isFavorite;
  };

  // Upload prediction (NEW - for dashboard upload)
  const uploadPredictionMutation = useMutation({
    mutationFn: (data: UploadPredictionRequest) => predictionsService.uploadPrediction(data),
    onSuccess: (data: UploadPredictionResponse) => {
      toast.success('Price prediction completed successfully!');
      // Invalidate predictions and stats queries
      queryClient.invalidateQueries({ queryKey: ['predictions'] });
      queryClient.invalidateQueries({ queryKey: ['predictionStats'] });
      return data;
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Upload failed';
      toast.error(`Upload failed: ${errorMessage}`);
    },
  });


  const uploadPrediction = async (data: UploadPredictionRequest): Promise<UploadPredictionResponse> => {
    return uploadPredictionMutation.mutateAsync(data);
  };


  return {
    // Predictions data
    predictions: predictionsQuery.data?.predictions || [],
    pagination: predictionsQuery.data?.pagination || { page: 1, pages: 1, per_page: 10, total: 0 },
    summary: predictionsQuery.data?.summary || { total_predictions: 0, first_prediction: '', last_prediction: '' },
    
    // Stats data
    stats: statsQuery.data,
    analytics: analyticsQuery.data,
    isStatsLoading: statsQuery.isLoading,
    isAnalyticsLoading: analyticsQuery.isLoading,
    
    // Favourites data
    favourites: favouritesQuery.data?.favourites || [],
    favouritesPagination: favouritesQuery.data?.pagination || { page: 1, pages: 1, per_page: 10, total: 0 },
    favouritesSummary: favouritesQuery.data?.summary || { total_favourites: 0, recently_added: null },
    // Loading states
    isLoading: predictionsQuery.isLoading,
    //isStatsLoading: statsQuery.isLoading,
    isFavoritesLoading: favouritesQuery.isLoading,
    isError: predictionsQuery.isError,
    
    // Functions
    uploadPrediction,
    fetchPredictionDetail,
    useQuery,
    getPredictionDetail,
    addToFavorites: addFavoriteMutation.mutate,
    removeFromFavorites: removeFavoriteMutation.mutate,
    deletePrediction: deleteMutation.mutate,
    updateFavoriteNotes: updateFavoriteNotesMutation.mutate,
    checkFavoriteStatus,
    toggleFavorite,
    

    // Mutation states
    isUploading: uploadPredictionMutation.isPending,
    isAddingFavorite: addFavoriteMutation.isPending,
    isRemovingFavorite: removeFavoriteMutation.isPending,
    isUpdatingNotes: updateFavoriteNotesMutation.isPending,
    isDeleting: deleteMutation.isPending,
    
    // ===== MUTATION RESULTS =====
    uploadResult: uploadPredictionMutation.data,
    uploadError: uploadPredictionMutation.error,
    deleteError: deleteMutation.error,
    addFavoriteError: addFavoriteMutation.error,
    removeFavoriteError: removeFavoriteMutation.error,
    updateNotesError: updateFavoriteNotesMutation.error,

    // Query helpers
    refetchPredictions: predictionsQuery.refetch,
    refetchStats: statsQuery.refetch,
    refetchFavourites: favouritesQuery.refetch,
  };
};