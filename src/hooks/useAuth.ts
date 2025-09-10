'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthData, clearAuthData, isTokenExpired } from '../lib/auth';
import { AuthState, User } from '../types/auth';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const checkAuth = useCallback(() => {
    const { user, token } = getAuthData();
    console.log('checkAuth called, user:', !!user, 'token:', !!token);
    
    if (token && user && !isTokenExpired(token)) {
      console.log('User is authenticated');
      setAuthState({
        user,
        token,
        isAuthenticated: true,
      });
    } else {
      console.log('User is not authenticated, clearing auth data');
      clearAuthData();
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    console.log('Logout called - clearing auth data and redirecting to login');
    clearAuthData();
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    router.push('/login');
  }, [router]);

  const login = useCallback((user: User, token: string) => {
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
    // Make sure the auth state is properly synced
    setTimeout(() => {
      checkAuth();
    }, 100);
  }, [checkAuth]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return {
    ...authState,
    loading,
    login,
    logout,
    checkAuth,
  };
};