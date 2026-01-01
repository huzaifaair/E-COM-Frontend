// import { create } from 'zustand';
// import type { User } from '../types/api.types';
// import { persist, createJSONStorage } from 'zustand/middleware';

// interface AuthState {
//   user: User | null;
//   isAuthenticated: boolean;
//   login: (user: User) => void;
//   logout: () => void;
//   setUser: (user: User) => void;
// }

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set) => ({
//       user: null,
//       isAuthenticated: false,
//       login: (user) => set({ user, isAuthenticated: true }),
//       logout: () => set({ user: null, isAuthenticated: false }),
//       setUser: (user) => set({ user }),
//     }),
//     {
//       name: 'auth-storage',  // LocalStorage key
//       storage: createJSONStorage(() => localStorage),
//     }
//   )
// );

// // export const useAuthStore = create<AuthState>((set) => ({
// //   user: null,
// //   isAuthenticated: false,
// //   login: (user) => set({ user, isAuthenticated: true }),
// //   logout: () => set({ user: null, isAuthenticated: false }),
// //   setUser: (user) => set({ user }),
// // }));

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '../types/api.types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

// ✅ Install zustand middleware if not installed:
// npm install zustand

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => {
        // Clear localStorage
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false });
      },
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      // Only save essential data
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
      // skipHydration: true, // OR use migration
      // // OR use migration to handle old data
      // migrate: (persistedState: any, version: number) => {
      //   if (!persistedState) return { user: null, isAuthenticated: false };
      //   return persistedState;
      // },
    }
  )
);