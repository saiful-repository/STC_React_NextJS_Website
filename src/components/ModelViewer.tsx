'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getTranslations } from '@/lib/translations';
import { getProxiedUrl } from '@/lib/utils';
import styles from './ModelViewer.module.css';
import { sanitizeHTML } from '@/lib/sanitize';

interface ModelViewerProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  cameraOrbit?: string;
  locale?: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ 
  src, 
  alt, 
  className = '', 
  style = {},
  cameraOrbit,
  locale = 'en'
}) => {
  const modelViewerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const t = getTranslations(locale);

  useEffect(() => {
    // Check if model-viewer is already defined
    if (typeof window !== 'undefined' && (window as any).customElements?.get('model-viewer')) {
      setIsLoaded(true);
    }
  }, []);

  // Transform the src URL to use proxy if it's external
  const proxiedSrc = getProxiedUrl(src);

  // Check if this is the specific GLB file that needs the special camera orbit
  const isSpecificGLB = src.includes('32ada135-8e38-42f1-abe6-b9af834505aa.glb');
  
  // Use the specific camera orbit for this file, or the provided cameraOrbit prop, or default
  const finalCameraOrbit = isSpecificGLB 
    ? '0deg -90deg auto' 
    : cameraOrbit || '';

  const defaultStyle = {
    ...style
  };

  return (
    <>
      {isLoaded ? (
        <div
          ref={modelViewerRef}
          className={`${styles.modelViewerContainer} ${className}`}
          style={defaultStyle}
          dangerouslySetInnerHTML={{
            __html: sanitizeHTML(`
              <model-viewer
                src="${proxiedSrc}"
                alt="${alt}"
                auto-rotate
                auto-rotate-delay="0"
                ${finalCameraOrbit ? `camera-orbit="${finalCameraOrbit}"` : ''}
                disable-zoom
                interaction-prompt="none"
                style="width: 100%; height: 100%;"
              ></model-viewer>
            `)
          }}
        />
      ) : (
        <div 
          className={`${styles.modelViewerPlaceholder} ${className}`}
          style={defaultStyle}
        >
          {t.loading}
        </div>
      )}
    </>
  );
};

export default ModelViewer; 