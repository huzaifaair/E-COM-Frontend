// // import api from './api';
// // import type { RegisterRequest, LoginRequest, AuthResponse, User, ApiResponse } from '../types/api.types';

// // export const authService = {
// //   async register(data: RegisterRequest): Promise<User> {
// //     const response = await api.post<ApiResponse<User>>('/auth/register', data);
// //     return response.data.data;
// //   },

// //   async login(data: LoginRequest): Promise<AuthResponse> {
// //     const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
// //     const authData = response.data.data;

// //     // Store tokens
// //     localStorage.setItem('accessToken', authData.token);
// //     localStorage.setItem('refreshToken', authData.refreshToken);

// //     return authData;
// //   },

// //   async getMe(): Promise<User> {
// //     const response = await api.get<ApiResponse<User>>('/auth/me');
// //     return response.data.data;
// //   },

// //   logout(): void {
// //     localStorage.removeItem('accessToken');
// //     localStorage.removeItem('refreshToken');
// //   },

// //   isAuthenticated(): boolean {
// //     return !!localStorage.getItem('accessToken');
// //   },

// //   getToken(): string | null {
// //     return localStorage.getItem('accessToken');
// //   },
// // };


// // src/services/auth.ts - UPDATE THIS FILE
// import api from './api';
// import type { RegisterRequest, LoginRequest, AuthResponse, User, ApiResponse } from '../types/api.types';

// export const authService = {
//   async register(data: RegisterRequest): Promise<AuthResponse> {
//     try {
//       const response = await api.post<ApiResponse<AuthResponse>>('/api/auth/register', data);
      
//       if (!response.data.success) {
//         // ✅ Backend ka error message throw karo
//         throw new Error(response.data.message || 'Registration failed');
//       }
      
//       const authData = response.data.data;
//       localStorage.setItem('accessToken', authData.access_token);
//       localStorage.setItem('refreshToken', authData.refresh_token);
//       localStorage.setItem('user', JSON.stringify(authData.user));
      
//       return authData;
//     } catch (error: any) {
//       // ✅ Axios error handle karo
//       if (error.response?.data?.message) {
//         throw new Error(error.response.data.message);
//       }
//       throw error;
//     }
//   },

//   async login(data: LoginRequest): Promise<AuthResponse> {
//     const response = await api.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
//     const authData = response.data.data;

//     // Store tokens
//     localStorage.setItem('accessToken', authData.access_token);  // ✅ FIXED FIELD NAME
//     localStorage.setItem('refreshToken', authData.refresh_token); // ✅ FIXED FIELD NAME
//     localStorage.setItem('user', JSON.stringify(authData.user));

//     return authData;
//   },

//   async getMe(): Promise<User> {
//     const response = await api.get<ApiResponse<User>>('/api/auth/me');
//     return response.data.data;
//   },

//   logout(): void {
//     localStorage.removeItem('accessToken');
//     localStorage.removeItem('refreshToken');
//     localStorage.removeItem('user');
//   },

//   isAuthenticated(): boolean {
//     return !!localStorage.getItem('accessToken');
//   },

//   getToken(): string | null {
//     return localStorage.getItem('accessToken');
//   },

//   getUser(): User | null {
//     const userStr = localStorage.getItem('user');
//     return userStr ? JSON.parse(userStr) : null;
//   },

//   refreshToken(): void {
//     // ✅ ADD THIS FOR TOKEN REFRESH (api.ts mai interceptor hai)
//     // Auto-handle hoga by axios interceptor
//   },
// };


import api from './api';
import type { RegisterRequest, LoginRequest, AuthResponse, User, ApiResponse } from '../types/api.types';

export const authService = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await api.post<ApiResponse<AuthResponse>>('/api/auth/register', data);
      
      // ✅ Check if response is successful
      if (!response.data.success) {
        throw new Error(response.data.message || 'Registration failed');
      }
      
      const authData = response.data.data;
      
      // ✅ Don't store tokens on registration (only on login)
      // No localStorage.setItem here
      
      return authData;
    } catch (error: any) {
      // ✅ Handle axios errors properly
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error);
      }
      if (error.message) {
        throw new Error(error.message);
      }
      throw new Error('Registration failed');
    }
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await api.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
      
      // ✅ Check if response is successful
      if (!response.data.success) {
        throw new Error(response.data.message || 'Login failed');
      }
      
      const authData = response.data.data;

      // ✅ Store tokens and user data
      localStorage.setItem('accessToken', authData.access_token);
      localStorage.setItem('refreshToken', authData.refresh_token);
      localStorage.setItem('user', JSON.stringify(authData.user));

      return authData;
    } catch (error: any) {
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error);
      }
      throw new Error('Login failed');
    }
  },

  async getMe(): Promise<User> {
    try {
      const response = await api.get<ApiResponse<User>>('/api/auth/me');
      return response.data.data;
    } catch (error: any) {
      throw new Error('Failed to get user profile');
    }
  },

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  },

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  },

  getUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
};