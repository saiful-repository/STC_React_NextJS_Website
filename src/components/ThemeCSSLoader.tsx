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

    // Get the actual theme from body class
    const bodyHasDarkClass = document.body.classList.contains('dark-theme');
    const bodyHasLightClass = document.body.classList.contains('light-theme');
    const localStorageTheme = localStorage.getItem('theme');

    // CRITICAL: If body has dark-theme class, NEVER load light.css
    if (bodyHasDarkClass) {
      return;
    }

    // Only load light.css when actually in light mode
    const shouldLoadLightCSS = bodyHasLightClass || (!isDarkTheme && localStorageTheme === 'light');
    
    if (shouldLoadLightCSS) {
      // Create and add the light theme CSS link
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