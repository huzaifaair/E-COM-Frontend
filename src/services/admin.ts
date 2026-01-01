  import api from './api';
  import type {
    //UsersResponse,
   // UpdateUserRoleRequest,
   AdminAnalytics,
   AdminPredictionsResponse,
   MostSearchedProduct,
   UserStatsResponse,
   PriceTrendsResponse,
    // Analytics,
    // UserPredictionsResponse,
    // MostSearchedItem,
    UserStatsAdmin,
    // PriceTrend,
    ApiResponse,
    UsersApiResponse,
  } from '../types/api.types';

  export const adminService = {
  // ✅ FIXED: Use correct endpoint
  async getUsers(): Promise<UsersApiResponse> {
    try {
      const response = await api.get<ApiResponse<UsersApiResponse>>('/api/admin/users');
      console.log('Users API Response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // ✅ FIXED: Use correct endpoint
  async updateUserRole(userId: string, role: string): Promise<void> {
    try {
      await api.put(`/api/admin/users/${userId}`, { role });
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    }
  },

  // ✅ FIXED: Use correct endpoint
  async deleteUser(userId: string): Promise<void> {
    try {
      await api.delete(`/api/admin/users/${userId}`);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  // export const adminService = {
  // async getUsers(): Promise<{ users: any[] }> {
  //   const response = await api.get<ApiResponse<{ users: any[] }>>('/api/admin/users');
  //   return response.data.data;
  // },

  // export const adminService = {
  //   async getUsers(page = 1, limit = 10): Promise<UsersResponse> {
  //     const response = await api.get<ApiResponse<UsersResponse>>('/admin/users', {
  //       params: { page, limit },
  //     });
  //     return response.data.data;
  //   },

    // async updateUserRole(data: UpdateUserRoleRequest): Promise<void> {
    //   await api.put(`/admin/users/${data.userId}/role`, { role: data.role });
    // },

    // async deleteUser(userId: string): Promise<void> {
    //   await api.delete(`/admin/users/${userId}`);
    // },

  //   async updateUserRole(userId: string, role: string): Promise<void> {
  //   await api.put(`/admin/users/${userId}`, { role });
  //     },

  // async deleteUser(userId: string): Promise<void> {
  //   await api.delete(`/admin/users/${userId}`);
  //   },

    async getAnalytics(): Promise<AdminAnalytics> {
      const response = await api.get<ApiResponse<AdminAnalytics>>('/api/admin/analytics');
      return response.data.data;
    },

    async getPredictions(page = 1, limit = 10): Promise<AdminPredictionsResponse> {
      const response = await api.get<ApiResponse<AdminPredictionsResponse>>('/api/admin/predictions', {
        params: { page, limit },
      });
      return response.data.data;
    },

    async getMostSearched(limit = 10): Promise<MostSearchedProduct[]> {
      const response = await api.get<ApiResponse<MostSearchedProduct[]>>('/api/admin/most-searched', {
        params: { limit },
      });
      return response.data.data;
    },

    async getUserStats(userId: string): Promise<UserStatsAdmin> {
      const response = await api.get<ApiResponse<UserStatsAdmin>>(`/api/admin/users/${userId}/stats`);
      return response.data.data;
    },

    async getUserStatistics(): Promise<UserStatsResponse> {
    const response = await api.get<ApiResponse<UserStatsResponse>>('/api/admin/user-stats');
    return response.data.data;
    },

    // async getPriceTrends(startDate?: string, endDate?: string): Promise<PriceTrend[]> {
    //   const response = await api.get<ApiResponse<PriceTrend[]>>('/admin/price-trends', {
    //     params: { startDate, endDate },
    //   });
    //   return response.data.data;
    // },

    async getPriceTrends(): Promise<PriceTrendsResponse> {
    const response = await api.get<ApiResponse<PriceTrendsResponse>>('/api/admin/price-trends');
    return response.data.data;
    },
  };