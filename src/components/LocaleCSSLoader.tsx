'use client';

import { useEffect } from 'react';

interface LocaleCSSLoaderProps {
  locale: string;
}

export default function LocaleCSSLoader({ locale }: LocaleCSSLoaderProps) {
  useEffect(() => {
    // Remove any existing locale CSS links
    const existingLinks = document.querySelectorAll('link[data-locale-css]');
    existingLinks.forEach(link => link.remove());

    // Create and add the appropriate CSS link
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/assets/css/${locale}.css`;
    link.setAttribute('data-locale-css', 'true');
    document.head.appendChild(link);

    // Cleanup function to remove the link when component unmounts
    return () => {
      const linkToRemove = document.querySelector(`link[data-locale-css]`);
      if (linkToRemove) {
        linkToRemove.remove();
      }
    };
  }, [locale]);

  return null; // This component doesn't render anything
} 