'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useAuth } from './useAuth';

const IDLE_TIMEOUT = 120 * 1000; // 2 minutes - adjust as needed

export const useIdleTimeout = () => {
  const { logout, isAuthenticated } = useAuth();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    console.log('Setting idle timeout for 2 minutes...');
    timeoutRef.current = setTimeout(() => {
      console.log('Idle timeout triggered - logging out user');
      logout();
      alert('You\'ve been logged out due to inactivity.');
    }, IDLE_TIMEOUT);
  }, [logout]);

  const updateActivity = useCallback(() => {
    console.log('User activity detected - resetting timeout');
    lastActivityRef.current = Date.now();
    resetTimeout();
  }, [resetTimeout]);

  useEffect(() => {
    console.log('useIdleTimeout effect running, isAuthenticated:', isAuthenticated);
    
    if (!isAuthenticated) {
      console.log('User not authenticated - clearing timeout');
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      return;
    }

    console.log('Setting up idle timeout listeners...');
    // Listen for various user interactions
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
    });

    // Start the initial countdown
    resetTimeout();

    return () => {
      console.log('Cleaning up idle timeout listeners...');
      events.forEach(event => {
        document.removeEventListener(event, updateActivity, true);
      });
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isAuthenticated, updateActivity, resetTimeout]);

  return { updateActivity };
};