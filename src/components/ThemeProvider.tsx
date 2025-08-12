'use client';

import React from 'react';
import { useTheme } from '@/lib/hooks/useTheme';
import ThemeCSSLoader from './ThemeCSSLoader';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { isDarkTheme } = useTheme();

  return (
    <>
      <ThemeCSSLoader isDarkTheme={isDarkTheme} />
      {children}
    </>
  );
} 