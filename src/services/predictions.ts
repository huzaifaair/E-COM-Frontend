// import api from './api';
// import type {
//   UploadPredictionRequest,
//   UploadPredictionResponse,
//   UserPredictionsResponse,
//   Prediction,
//   UserStats,
//   FavoritesResponse,
//   ApiResponse,
// } from '../types/api.types';

// export const predictionsService = {
//   async uploadPrediction(data: UploadPredictionRequest): Promise<UploadPredictionResponse> {
//     const formData = new FormData();
//     formData.append('file', data.file);
//     if (data.category) formData.append('category', data.category);
//     if (data.description) formData.append('description', data.description);

//     const response = await api.post<ApiResponse<UploadPredictionResponse>>('/predictions/upload', formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });
//     return response.data.data;
//   },

//   async getUserPredictions(page = 1, limit = 10): Promise<UserPredictionsResponse> {
//     const response = await api.get<ApiResponse<UserPredictionsResponse>>('/predictions/user', {
//       params: { page, limit },
//     });
//     return response.data.data;
//   },

//   async getPredictionById(id: string): Promise<Prediction> {
//     const response = await api.get<ApiResponse<Prediction>>(`/predictions/${id}`);
//     return response.data.data;
//   },

//   async getPredictionStats(): Promise<UserStats> {
//     const response = await api.get<ApiResponse<UserStats>>('/predictions/stats');
//     return response.data.data;
//   },

//   async addToFavorites(predictionId: string): Promise<void> {
//     await api.post(`/predictions/${predictionId}/favorite`);
//   },

//   async removeFromFavorites(predictionId: string): Promise<void> {
//     await api.delete(`/predictions/${predictionId}/favorite`);
//   },

//   async deletePrediction(predictionId: string): Promise<void> {
//     await api.delete(`/predictions/${predictionId}`);
//   },

//   async getFavorites(page = 1, limit = 10): Promise<FavoritesResponse> {
//     const response = await api.get<ApiResponse<FavoritesResponse>>('/predictions/favorites', {
//       params: { page, limit },
//     });
//     return response.data.data;
//   },
// };

// src/services/prediction.ts - UPDATE THIS FILE
// import api from './api';
// import type {
//   UploadPredictionRequest,
//   UploadPredictionResponse,
//   UserPredictionsResponse,
//   Prediction,
//   UserStats,
//   FavoritesResponse,
//   ApiResponse,
// } from '../types/api.types';

// export const predictionsService = {
//   async uploadPrediction(data: UploadPredictionRequest): Promise<UploadPredictionResponse> {
//     const formData = new FormData();
//     formData.append('file', data.file);
    
//     // ✅ BACKEND ENDPOINT CORRECTION
//     const response = await api.post<ApiResponse<UploadPredictionResponse>>(
//       '/api/predict/upload',  // CHANGED FROM '/predictions/upload'
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       }
//     );
//     return response.data.data;
//   },

//   async getUserPredictions(page = 1, limit = 10): Promise<UserPredictionsResponse> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     const response = await api.get<ApiResponse<UserPredictionsResponse>>(
//       '/api/user/my-predictions',  // CHANGED FROM '/predictions/user'
//       {
//         params: { page, limit },
//       }
//     );
//     return response.data.data;
//   },

//   async getPredictionById(id: string): Promise<Prediction> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     const response = await api.get<ApiResponse<Prediction>>(`/api/user/prediction/${id}`); // CHANGED
//     return response.data.data;
//   },

//   async getPredictionStats(): Promise<UserStats> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     const response = await api.get<ApiResponse<UserStats>>('/api/user/prediction-stats'); // CHANGED
//     return response.data.data;
//   },

//   async addToFavorites(predictionId: string, notes?: string): Promise<void> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     await api.post(`/api/user/favourites/${predictionId}`, { notes }); // CHANGED
//   },

//   async removeFromFavorites(predictionId: string): Promise<void> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     await api.delete(`/api/user/favourites/${predictionId}`); // CHANGED
//   },

//   async deletePrediction(predictionId: string): Promise<void> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     await api.delete(`/api/user/delete-prediction/${predictionId}`); // CHANGED
//   },

//   async getFavorites(page = 1, limit = 10): Promise<FavoritesResponse> {
//     // ✅ BACKEND ENDPOINT CORRECTION
//     const response = await api.get<ApiResponse<FavoritesResponse>>(
//       '/api/user/favourites',  // CHANGED FROM '/predictions/favorites'
//       {
//         params: { page, limit },
//       }
//     );
//     return response.data.data;
//   },

//   async checkFavoriteStatus(predictionId: string): Promise<{ is_favorite: boolean }> {
//     // ✅ NEW FUNCTION - FROM BACKEND API DOC
//     const response = await api.get<ApiResponse<{ is_favorite: boolean }>>(
//       `/api/user/favourites/check/${predictionId}`
//     );
//     return response.data.data;
//   },

//   async updateFavoriteNotes(favouriteId: string, notes: string): Promise<void> {
//     // ✅ NEW FUNCTION - FROM BACKEND API DOC
//     await api.put(`/api/user/favourites/${favouriteId}/notes`, { notes });
//   },
// };


import api from './api';
import type {
  UploadPredictionRequest,
  UploadPredictionResponse,
  UserPredictionsResponse,
  Prediction,
  UserStats,
  FavoritesResponse,
  ApiResponse,
  UploadPredictionApiResponse,
} from '../types/api.types';

// export const predictionsService = {
//   async uploadPrediction(data: UploadPredictionRequest): Promise<UploadPredictionResponse> {
//     const formData = new FormData();
//     formData.append('file', data.file);
//     if (data.cost_price) formData.append('cost_price', data.cost_price.toString());
//     if (data.shipping_fee) formData.append('shipping_fee', data.shipping_fee.toString());
//     if (data.delivery_charge) formData.append('delivery_charge', data.delivery_charge.toString());

//     const response = await api.post<ApiResponse<UploadPredictionResponse>>(
//       '/api/predict/upload',
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       }
//     );
//     return response.data.data;
//   },

  export const predictionsService = {
  async uploadPrediction(data: UploadPredictionRequest): Promise<UploadPredictionResponse> {
    const formData = new FormData();
    
    // Required: file
    formData.append('file', data.file);
    
    // Optional cost fields - only append if they exist
    if (data.cost_price !== undefined && data.cost_price !== null) {
      formData.append('cost_price', data.cost_price.toString());
    }
    
    if (data.shipping_fee !== undefined && data.shipping_fee !== null) {
      formData.append('shipping_fee', data.shipping_fee.toString());
    }
    
    if (data.delivery_charge !== undefined && data.delivery_charge !== null) {
      formData.append('delivery_charge', data.delivery_charge.toString());
    }

    const response = await api.post<UploadPredictionApiResponse>(
      '/api/predict/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    
    if (!response.data.success) {
      throw new Error(response.data.message || 'Upload failed');
    }
    
    return response.data.data;
  },

  async getUserPredictions(page = 1, limit = 10): Promise<UserPredictionsResponse> {
    const response = await api.get<ApiResponse<UserPredictionsResponse>>(
      '/api/user/my-predictions',
      {
        params: { page, limit },
      }
    );
    return response.data.data;
  },

  async getPredictionById(id: string): Promise<Prediction> {
    const response = await api.get<ApiResponse<Prediction>>(`/api/user/prediction/${id}`);
    return response.data.data;
  },

  async getPredictionStats(): Promise<UserStats> {
    const response = await api.get<ApiResponse<UserStats>>('/api/user/prediction-stats');
    return response.data.data;
  },

  async addToFavorites(predictionId: string, notes?: string): Promise<void> {
    const data = notes ? { notes } : {};
    await api.post(`/api/user/favourites/${predictionId}`, { data });
  },

  async removeFromFavorites(predictionId: string): Promise<void> {
    await api.delete(`/api/user/favourites/${predictionId}`);
  },

  async deletePrediction(predictionId: string): Promise<void> {
    await api.delete(`/api/user/delete-prediction/${predictionId}`);
  },

  async getFavorites(page = 1, limit = 10): Promise<FavoritesResponse> {
    const response = await api.get<ApiResponse<FavoritesResponse>>(
      '/api/user/favourites',
      {
        params: { page, limit },
      }
    );
    return response.data.data;
  },

  async checkFavoriteStatus(predictionId: string): Promise<{ is_favorite: boolean }> {
    const response = await api.get<ApiResponse<{ is_favorite: boolean }>>(
      `/api/user/favourites/check/${predictionId}`
    );
    return response.data.data;
  },

  async updateFavoriteNotes(favouriteId: string, notes: string): Promise<void> {
    await api.put(`/api/user/favourites/${favouriteId}/notes`, { notes });
  },
};