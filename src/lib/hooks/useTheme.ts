import { useState, useEffect, useCallback } from 'react';

export const useTheme = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(true); // Default to dark mode
  const [isInitialized, setIsInitialized] = useState(false);

  const toggleTheme = useCallback(() => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
    
    // Update body class immediately for smooth transition
    if (newTheme) {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
    
    // Update theme switch images
    updateThemeSwitchImages(newTheme);
  }, [isDarkTheme]);

  const updateThemeSwitchImages = useCallback((isDark: boolean) => {
    const themeSwitch = document.querySelector('.theme-switch');
    if (themeSwitch) {
      const lightBtn = themeSwitch.querySelector('a:first-child img') as HTMLImageElement;
      const darkBtn = themeSwitch.querySelector('a:last-child img') as HTMLImageElement;
      
      if (lightBtn && darkBtn) {
        if (isDark) {
          lightBtn.style.opacity = '0.5';
          darkBtn.style.opacity = '1';
        } else {
          lightBtn.style.opacity = '1';
          darkBtn.style.opacity = '0.5';
        }
      }
    }
  }, []);

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    
    // Default to dark mode if no preference is saved
    const initialTheme = savedTheme || 'dark';
    const isDark = initialTheme === 'dark';
    
    setIsDarkTheme(isDark);
    
    // Apply theme classes immediately
    if (isDark) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
    
    updateThemeSwitchImages(isDark);
    setIsInitialized(true);
  }, [updateThemeSwitchImages]);

  return {
    isDarkTheme,
    toggleTheme,
    isInitialized,
  };
}; 