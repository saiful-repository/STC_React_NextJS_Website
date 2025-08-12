'use client';

import React, { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import styles from './ModelViewer.module.css';

interface ModelViewerProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  cameraOrbit?: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ 
  src, 
  alt, 
  className = '', 
  style = {},
  cameraOrbit
}) => {
  const modelViewerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if model-viewer is already defined
    if (typeof window !== 'undefined' && (window as any).customElements?.get('model-viewer')) {
      setIsLoaded(true);
    }
  }, []);

  const handleScriptLoad = () => {
    setIsLoaded(true);
  };

  const defaultStyle = {
    ...style
  };

  return (
    <>
      <Script
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="beforeInteractive"
        onLoad={handleScriptLoad}
      />
      
      {isLoaded ? (
        <div
          ref={modelViewerRef}
          className={`${styles.modelViewerContainer} ${className}`}
          style={defaultStyle}
          dangerouslySetInnerHTML={{
            __html: `
              <model-viewer
                src="${src}"
                alt="${alt}"
                auto-rotate
                auto-rotate-delay="0"
                ${cameraOrbit ? `camera-orbit="${cameraOrbit}"` : ''}
                disable-zoom
                interaction-prompt="none"
                style="width: 100%; height: 100%;"
              ></model-viewer>
            `
          }}
        />
      ) : (
        <div 
          className={`${styles.modelViewerPlaceholder} ${className}`}
          style={defaultStyle}
        >
          Loading 3D Model...
        </div>
      )}
    </>
  );
};

export default ModelViewer; 