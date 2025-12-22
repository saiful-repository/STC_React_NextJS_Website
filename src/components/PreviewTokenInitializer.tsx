'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { initializePreviewToken } from '@/lib/preview-token';

/**
 * PreviewTokenInitializer Component
 * 
 * Client component that detects and saves preview tokens from URL query parameters
 * on every page load. This ensures preview mode works across all routes.
 */
export default function PreviewTokenInitializer() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Initialize preview token from URL on every route change
    initializePreviewToken();
  }, [pathname, searchParams]);

  // This component doesn't render anything
  return null;
}

