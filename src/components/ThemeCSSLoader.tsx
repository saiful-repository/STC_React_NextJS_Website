'use client';

import { useEffect } from 'react';

interface ThemeCSSLoaderProps {
  isDarkTheme: boolean;
}

export default function ThemeCSSLoader({ isDarkTheme }: ThemeCSSLoaderProps) {
  useEffect(() => {
    // Remove any existing theme CSS links
    const existingLinks = document.querySelectorAll('link[data-theme-css]');
    existingLinks.forEach(link => link.remove());

    // Only load light.css when in light mode
    // Dark mode uses the default styles.css
    if (!isDarkTheme) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/assets/css/light.css';
      link.setAttribute('data-theme-css', 'true');
      document.head.appendChild(link);
    }

    // Cleanup function to remove the link when component unmounts
    return () => {
      const linkToRemove = document.querySelector('link[data-theme-css]');
      if (linkToRemove) {
        linkToRemove.remove();
      }
    };
  }, [isDarkTheme]);

  return null; // This component doesn't render anything
} 