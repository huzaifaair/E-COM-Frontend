// import { useMutation } from '@tanstack/react-query';
// import { authService } from '../services/auth';
// import { useAuthStore } from '../stores/auth.store';
// import type { RegisterRequest, LoginRequest } from '../types/api.types';
// import { toast } from 'react-toastify';

// export const useAuth = () => {
//   const { login, logout, setUser } = useAuthStore();

//   const registerMutation = useMutation({
//     mutationFn: (data: RegisterRequest) => authService.register(data),
//     onSuccess: (data, variables, context) => {
//       // login(data.user);
//       // toast.success('Registration successful!');
//     },
//     onError: (error: any) => {
//       // ✅ Error toast show karo
//       toast.error(error.message || 'Registration failed');
//     },
//   });

//   // const loginMutation = useMutation({
//   //   mutationFn: (data: LoginRequest) => authService.login(data),
//   //   onSuccess: (data) => {
//   //     login(data.user);
//   //     toast.success('Login successful!');
      
//   //     // ✅ Dashboard redirect karo based on role
//   //     if (data.user.role === 'ADMIN') {
//   //       window.location.href = '/admin/dashboard';
//   //     } else {
//   //       window.location.href = '/dashboard';
//   //     }
//   //   },
//   //   onError: (error: any) => {
//   //     toast.error(error.message || 'Login failed');
//   //   },
//   // });

//   const loginMutation = useMutation({
//     mutationFn: (data: LoginRequest) => authService.login(data),
//     onSuccess: (data) => {
//       login(data.user);
//       toast.success('Login successful!');
      
//       // ✅ Dashboard redirect karo based on role
//       setTimeout(() => {
//         if (data.user.role === 'ADMIN') {
//           window.location.href = '/admin/dashboard';
//         } else {
//           window.location.href = '/dashboard';
//         }
//       }, 1000);
//     },
//     onError: (error: any) => {
//       toast.error(error.message || 'Login failed');
//     },
//   });

//   const logoutHandler = () => {
//     authService.logout();
//     logout();
//     toast.success('Logged out successfully');
//   };

//   const refreshUser = async () => {
//     try {
//       const user = await authService.getMe();
//       setUser(user);
//     } catch (error) {
//       logout();
//     }
//   };

//   return {
//     register: registerMutation.mutate,
//     login: loginMutation.mutate,
//     logout: logoutHandler,
//     refreshUser,
//     isRegistering: registerMutation.isPending,
//     isLoggingIn: loginMutation.isPending,
//     registerError: registerMutation.error,
//     loginError: loginMutation.error,
//     registerData: registerMutation.data,
//   };
// };

import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth';
import { useAuthStore } from '../stores/auth.store';
import type { RegisterRequest, LoginRequest } from '../types/api.types';
import { toast } from 'react-toastify';

export const useAuth = () => {
  const { login, logout, setUser } = useAuthStore();

  const registerMutation = useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (data) => {
      // ✅ SUCCESS: Don't auto-login, don't show toast here
      // Toast will be shown in the register page component
    },
    onError: (error: any) => {
      // ✅ ERROR: Show error toast
      toast.error(error.message || 'Registration failed');
    },
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (data) => {
      login(data.user);
      toast.success('Login successful!');
      
      // ✅ Dashboard redirect based on role
      setTimeout(() => {
        if (data.user.role === 'ADMIN') {
          window.location.href = '/admin/analytics';
        } else {
          window.location.href = '/dashboard';
        }
      }, 1000);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Login failed');
    },
  });

  const logoutHandler = () => {
    authService.logout();
    logout();
    toast.success('Logged out successfully');
  };

  const refreshUser = async () => {
    try {
      const user = await authService.getMe();
      setUser(user);
    } catch (error) {
      logout();
    }
  };

  return {
    register: registerMutation.mutate,
    login: loginMutation.mutate,
    logout: logoutHandler,
    refreshUser,
    isRegistering: registerMutation.isPending,
    isLoggingIn: loginMutation.isPending,
    registerError: registerMutation.error,
    loginError: loginMutation.error,
    registerData: registerMutation.data,
  };
};