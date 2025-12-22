'use client';

import { useState, useEffect } from 'react';
import { hasPreviewToken, clearPreviewToken } from '@/lib/preview-token';

/**
 * Hook to manage preview mode state
 * 
 * @returns Object with preview mode state and close function
 */
export function usePreviewMode() {
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  useEffect(() => {
    // Check if preview token exists on mount and when it changes
    const checkPreviewMode = () => {
      setIsPreviewMode(hasPreviewToken());
    };

    // Initial check
    checkPreviewMode();

    // Listen for storage events (cookie changes)
    const handleStorageChange = () => {
      checkPreviewMode();
    };

    // Poll for cookie changes (since cookie changes don't trigger storage events)
    const interval = setInterval(checkPreviewMode, 500);

    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const closePreview = () => {
    clearPreviewToken();
    setIsPreviewMode(false);
    // Force a page reload to clear any cached preview data
    window.location.reload();
  };

  return {
    isPreviewMode,
    closePreview,
  };
}

