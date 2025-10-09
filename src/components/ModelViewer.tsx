'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getTranslations } from '@/lib/translations';
import styles from './ModelViewer.module.css';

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
  const [blobUrl, setBlobUrl] = useState<string>('');
  const [isLoadingModel, setIsLoadingModel] = useState(true);
  const [error, setError] = useState<string>('');
  const t = getTranslations(locale);

  // Check if model-viewer is available
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).customElements?.get('model-viewer')) {
      setIsLoaded(true);
    }
  }, []);

  // Fetch GLB file and convert to blob URL
  useEffect(() => {
    if (!src || !isLoaded) return;

    let objectUrl = '';
    const controller = new AbortController();

    const fetchModel = async () => {
      try {
        setIsLoadingModel(true);
        setError('');

        // Fetch the GLB file with authorization headers
        const response = await fetch(src, {
          method: 'GET',
          headers: {
            'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load model: ${response.status}`);
        }

        // Convert to blob
        const blob = await response.blob();
        
        // Create object URL
        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
        setIsLoadingModel(false);
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          console.error('Error loading model:', err);
          setError('Failed to load 3D model');
          setIsLoadingModel(false);
        }
      }
    };

    fetchModel();

    // Cleanup: revoke object URL when component unmounts or src changes
    return () => {
      controller.abort();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src, isLoaded]);

  // Check if this is the specific GLB file that needs the special camera orbit
  const isSpecificGLB = src.includes('32ada135-8e38-42f1-abe6-b9af834505aa.glb');
  
  // Use the specific camera orbit for this file, or the provided cameraOrbit prop, or default
  const finalCameraOrbit = isSpecificGLB 
    ? '0deg -90deg auto' 
    : cameraOrbit || '';

  const defaultStyle = {
    ...style
  };

  // Create model-viewer element dynamically
  useEffect(() => {
    if (!modelViewerRef.current || !blobUrl || !isLoaded) return;

    const modelViewer = document.createElement('model-viewer');
    modelViewer.setAttribute('src', blobUrl);
    modelViewer.setAttribute('alt', alt);
    modelViewer.setAttribute('auto-rotate', '');
    modelViewer.setAttribute('auto-rotate-delay', '0');
    if (finalCameraOrbit) {
      modelViewer.setAttribute('camera-orbit', finalCameraOrbit);
    }
    modelViewer.setAttribute('disable-zoom', '');
    modelViewer.setAttribute('interaction-prompt', 'none');
    modelViewer.style.width = '100%';
    modelViewer.style.height = '100%';

    // Clear any existing content
    modelViewerRef.current.innerHTML = '';
    // Append the model-viewer element
    modelViewerRef.current.appendChild(modelViewer);

    return () => {
      if (modelViewerRef.current) {
        modelViewerRef.current.innerHTML = '';
      }
    };
  }, [blobUrl, alt, finalCameraOrbit, isLoaded]);

  if (!isLoaded || isLoadingModel) {
    return (
      <div 
        className={`${styles.modelViewerPlaceholder} ${className}`}
        style={defaultStyle}
      >
        {t.loading}
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className={`${styles.modelViewerPlaceholder} ${className}`}
        style={defaultStyle}
      >
        {error}
      </div>
    );
  }

  return (
    <div
      ref={modelViewerRef}
      className={`${styles.modelViewerContainer} ${className}`}
      style={defaultStyle}
    />
  );
};

export default ModelViewer; 