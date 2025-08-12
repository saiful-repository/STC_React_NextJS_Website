'use client';

import { useEffect } from 'react';

// Extend Window interface to include AOS
declare global {
  interface Window {
    AOS: {
      init: (config?: Record<string, unknown>) => void;
    };
  }
}

export default function AOSInitializer() {
  useEffect(() => {
    // Only initialize AOS on the client side
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out',
        disable: 'mobile'
      });
    }
  }, []);

  return null; // This component doesn't render anything
} 