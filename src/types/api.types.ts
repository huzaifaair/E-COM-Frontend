// API Types for E-commerce Frontend

// Common types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'SELLER' | 'USER' | 'ADMIN';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: 'SELLER' | 'USER' | 'ADMIN';
  confirmPassword?: string;
}

// export interface AuthResponse {
//   token: string;
//   refreshToken: string;
//   user: User;
// }

export interface AuthResponse {
  access_token: string;      // ✅ CHANGED FROM 'token'
  refresh_token: string;     // ✅ CHANGED FROM 'refreshToken'
  user: User;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
}

// // Predictions Types
// export interface Prediction {
//   id: string;
//   user_id: string;
//   fileName: string;
//   originalFileUrl?: string;
//   result: PredictionResult;
//   confidence?: number;
//   status: 'pending' | 'processing' | 'completed' | 'failed';
//   createdAt: string;
//   updatedAt: string;
//   isFavorite: boolean;
// }

// ✅ Prediction result types ko backend ke response ke hisaab se update karo
// export interface Prediction {
//   id: string;
//   user_id: string;          // ✅ CHANGED FROM 'userId'
//   product_analysis: {
//     product_name: string;
//     product_category: string;
//     confidence_score: number;
//   };
//   market_analysis: {
//     total_products_found: number;
//     average_price: number;
//   };
//   price_recommendation: {
//     recommended_price: number;
//     potential_profit: number;
//     profit_percentage: number;
//   };
//   created_at: string;       // ✅ CHANGED FROM 'createdAt'
// }

export interface UserStats {
  overview: {
    total_predictions: number;
    today_predictions: number;
    week_predictions: number;
    first_prediction_date: string | null;
  };
  profit_analysis: {
    average_profit_percentage: number;
    average_recommended_price: number;
    total_potential_profit: number;
  };
  product_insights: {
    top_categories: Array<{
      category: string;
      prediction_count: number;
      average_confidence: number;
    }>;
    most_analyzed_product: {
      product_name: string;
      analysis_count: number;
      average_price: number;
    } | null;
  };
  activity_timeline: Array<{
    date: string;
    predictions: number;
  }>;
}



// export interface Prediction {
//   prediction_id: string;
//   product_name: string;
//   product_category: string;
//   confidence_score: number;
//   created_at: string;
//   analysis_source: string;
//   market_analysis: {
//     total_products_found: number;
//     average_price: number;
//     price_range: [number, number];
//     sources_analyzed: string[];
//   };
//   price_recommendation: {
//     recommended_price: number;
//     your_costs: number;
//     potential_profit: number;
//     profit_percentage: number;
//     confidence: string;
//   };
//   competitive_analysis: {
//     cheaper_competitors: number;
//     expensive_competitors: number;
//     competitiveness: string;
//   };
// }

export interface Prediction {
  prediction_id: string;
  product_name: string;
  product_category: string;
  confidence_score: number;
  created_at: string;
  analysis_source: string;
  market_analysis: {
    total_products_found: number;
    average_price: number;
    price_range: [number, number];
    sources_analyzed: string[];
  };
  price_recommendation: {
    recommended_price: number;
    your_costs: number;
    potential_profit: number;
    profit_percentage: number;
    confidence: string;
  };
  competitive_analysis: {
    cheaper_competitors: number;
    expensive_competitors: number;
    competitiveness: string;
  };
}



// export interface Favorite {
//   favourite_id: string;
//   prediction_id: string;
//   notes: string;
//   added_at: string;
// }

export interface Favorite {
  favourite_id: string;
  prediction_id: string;
  product_name: string;
  product_category: string;
  confidence_score: number;
  created_at: string;
  added_to_favourites_at: string;
  notes: string;
  market_analysis: {
    total_products_found: number;
    average_price: number;
    price_range: [number, number];
  };
  price_recommendation: {
    recommended_price: number;
    potential_profit: number;
    profit_percentage: number;
  };
}

export interface PredictionResult {
  predictedPrice?: number;
  category?: string;
  confidence?: number;
  metadata?: Record<string, unknown>;
}

export interface UploadPredictionRequest {
  file: File;
  category?: string;
  description?: string;
  cost_price?: number;
  shipping_fee?: number;
  delivery_charge?: number; 
}

export interface UploadPredictionResponse {
  prediction: Prediction;
}

// User History Types
//export type UserPredictionsResponse = PaginatedResponse<Prediction>;

export interface UserStats {
  totalPredictions: number;
  completedPredictions: number;
  failedPredictions: number;
  favoriteCount: number;
  averageConfidence: number;
  lastPredictionDate?: string;
}

// export type FavoritesResponse = PaginatedResponse<Prediction>;

export interface FavoritesResponse {
  favourites: Favorite[];
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    total: number;
  };
  summary: {
    total_favourites: number;
    recently_added: string | null;
  };
}

// Admin Types
export interface AdminUser extends User {
  lastLogin?: string;
  predictionCount: number;
  status: 'active' | 'inactive' | 'banned';
}

export type UsersResponse = PaginatedResponse<AdminUser>;

export interface UpdateUserRoleRequest {
  userId: string;
  role: 'user' | 'admin';
}

export interface UserPredictionsResponse {
  predictions: Prediction[];
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    total: number;
  };
  summary: {
    total_predictions: number;
    first_prediction: string;
    last_prediction: string;
  };
}

export interface Analytics {
  totalUsers: number;
  activeUsers: number;
  totalPredictions: number;
  predictionsToday: number;
  averagePredictionsPerUser: number;
  topCategories: Array<{
    category: string;
    count: number;
  }>;
  revenue?: number; // if applicable
}

export interface MostSearchedItem {
  query: string;
  count: number;
  category?: string;
}

export interface PriceTrend {
  date: string;
  averagePrice: number;
  category: string;
  volume: number;
}

export interface UserStatsAdmin {
  userId: string;
  userName: string;
  predictionCount: number;
  favoriteCount: number;
  lastActivity: string;
}

export interface BackendUser {
  id: string;
  email: string;
  name: string;
  role: 'SELLER' | 'USER' | 'ADMIN';
  created_at: string;
  updated_at: string;
}

export interface UsersApiResponse {
  users: BackendUser[];
}

export interface UpdateRoleRequest {
  role: 'SELLER' | 'USER' | 'ADMIN';
}

export interface AdminAnalytics {
  overview: {
    total_users: number;
    total_predictions: number;
    today_predictions: number;
    week_predictions: number;
    average_predicted_price: number;
  };
  price_statistics: {
    min_price: number;
    max_price: number;
    average_price: number;
  };
  popular_products: Array<{
    product_name: string;
    search_count: number;
    average_price: number;
    price_range: {
      min: number;
      max: number;
    };
  }>;
  recent_predictions: Array<{
    _id: string;
    user_id: string;
    user_name: string;
    user_email: string;
    product_info: {
      name: string;
      category: string;
      confidence: number;
    };
    price_recommendation: {
      recommended_price: number;
      potential_profit: number;
      profit_percentage: number;
    };
    market_data: {
      average_price: number;
      total_products_found: number;
    };
    created_at: string;
  }>;
  user_activity: Array<any>; // Update based on actual response
  user_breakdown: {
    admins: number; 
    sellers: number;
    regular_users: number;
  };
}

export interface AdminPredictionsResponse {
  predictions: Array<{
    _id: string;
    user_id: string;
    user_name: string;
    user_email: string;
    product_info: {
      name: string;
      category: string;
      confidence: number;
    };
    price_recommendation: {
      recommended_price: number;
      potential_profit: number;
      profit_percentage: number;
    };
    market_data: {
      average_price: number;
      total_products_found: number;
    };
    created_at: string;
  }>;
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    total: number;
  };
}


export interface MostSearchedProduct {
  product_name: string;
  search_count: number;
  average_price: number;
  last_searched: string;
  unique_users_count: number;
}



export interface UserStatsResponse {
  total_users: number;
  active_users_last_30_days: number;
  user_breakdown: {
    admins: number;
    sellers: number;
    regular_users: number;
  };
  top_active_users: Array<{
    user_id: string;
    user_name: string;
    user_email: string;
    prediction_count: number;
    total_predicted_value: number;
    average_prediction_value: number;
    last_activity: string;
  }>;
}

export interface PriceTrendsResponse {
  price_distribution: Array<{
    price_range: number;
    count: number;
    average_price: number;
  }>;
  highest_priced_products: Array<{
    product_name: string;
    average_price: number;
    prediction_count: number;
  }>;
  lowest_priced_products: Array<{
    product_name: string;
    average_price: number;
    prediction_count: number;
  }>;
}


export interface UploadPredictionResponse {
  competitive_analysis: {
    cheaper_than_yours: number;
    more_expensive_than_yours: number;
    your_competitiveness: string;
  };
  market_analysis: {
    apis_status: {
      amazon: boolean;
    };
    average_price: number;
    marketplaces_analyzed: string[];
    price_range: [number, number];
    scraping_time: string;
    total_products_found: number;
  };
  price_recommendation: {
    confidence_level: string;
    potential_profit: number;
    profit_percentage: number;
    recommended_price: number;
    your_total_cost: number;
  };
  product_analysis: {
    ai_analysis_source: string;
    confidence_score: number;
    identified_tags: string[];
    product_category: string;
    product_name: string;
  };
  top_competitors: Array<{
    delivery: string;
    price: number;
    rating: number;
    reviews: number;
    seller: string;
    source: string;
    title: string;
    url: string;
  }>;
}

// Update UploadPredictionRequest to match backend
export interface UploadPredictionRequest {
  file: File;
  cost_price?: number;
  shipping_fee?: number;
  delivery_charge?: number;
}

// Add this type for actual API response
export interface UploadPredictionApiResponse {
  data: UploadPredictionResponse;
  message: string;
  success: boolean;
}