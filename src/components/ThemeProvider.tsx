'use client';

import React from 'react';
import { useTheme } from '@/lib/hooks/useTheme';
import ThemeCSSLoader from './ThemeCSSLoader';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { isDarkTheme, isInitialized } = useTheme();

  return (
    <>
      {/* Only render ThemeCSSLoader after theme is initialized to prevent flicker */}
      {isInitialized && <ThemeCSSLoader isDarkTheme={isDarkTheme} />}
      {children}
    </>
  );
} 