'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../stores/auth.store';
import Loader from './Loader';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<'USER' | 'SELLER' | 'ADMIN'>;
}

export default function ProtectedRoute({ 
  children, 
  allowedRoles = ['USER', 'SELLER', 'ADMIN'] 
}: ProtectedRouteProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      // Check localStorage for tokens
      const token = localStorage.getItem('accessToken');
      const storedUser = localStorage.getItem('user');
      
      // If no token or user in localStorage, redirect to login
      if (!token || !storedUser) {
        router.push('/login');
        return;
      }

      try {
        // Parse user from localStorage
        const parsedUser = JSON.parse(storedUser);
        
        // If auth store doesn't have user, set it
        if (!user && parsedUser) {
          useAuthStore.getState().setUser(parsedUser);
          useAuthStore.getState().login(parsedUser);
        }

        // Get current user (from store or localStorage)
        const currentUser = user || parsedUser;
        
        // Check if user role is allowed
        if (!allowedRoles.includes(currentUser.role)) {
          // Redirect based on role
          if (currentUser.role === 'ADMIN') {
            router.push('/admin/dashboard');
          } else {
            router.push('/dashboard');
          }
          return;
        }

        // All checks passed
        setIsLoading(false);
      } catch (error) {
        console.error('Auth check error:', error);
        // Clear invalid data
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        router.push('/login');
      }
    };

    // Small delay to ensure store is initialized
    setTimeout(checkAuth, 100);
  }, [router, user, allowedRoles]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black">
        <Loader size="large" />
        <p className="mt-6 text-gray-400 text-lg">Checking authentication...</p>
        <p className="mt-2 text-gray-500 text-sm">Please wait while we verify your access</p>
      </div>
    );
  }

  return <>{children}</>;
}