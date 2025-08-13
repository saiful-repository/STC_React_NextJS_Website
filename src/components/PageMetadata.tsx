'use client';

import { useEffect } from 'react';
import { getPageMetadata } from '@/lib/metadata';

interface PageMetadataProps {
  pageKey: string;
  locale: string;
  dynamicData?: any;
}

export default function PageMetadata({ pageKey, locale, dynamicData }: PageMetadataProps) {
  useEffect(() => {
    let metadata = getPageMetadata(pageKey, locale);
    
    // If we have dynamic data, create custom metadata
    if (dynamicData) {
      metadata = {
        title: `${dynamicData.title || pageKey} - Specialized by STC`,
        description: dynamicData.description ? 
          dynamicData.description.replace(/<[^>]*>/g, '').substring(0, 160) : 
          `Explore ${dynamicData.title || pageKey} solutions and services from STC.`,
        keywords: `${dynamicData.title || pageKey}, STC, communication solutions, specialized communications`,
        ogTitle: `${dynamicData.title || pageKey} - Specialized by STC`,
        ogDescription: dynamicData.description ? 
          dynamicData.description.replace(/<[^>]*>/g, '').substring(0, 160) : 
          `Explore ${dynamicData.title || pageKey} solutions and services from STC.`,
        ogImage: dynamicData.bannerImage || "/assets/img/Logo-light.png",
        canonical: `/${locale}/industries/${pageKey.replace('industry-', '')}`
      };
    }
    
    // Update document title
    document.title = metadata.title;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', metadata.description);
    
    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', metadata.keywords);
    
    // Update Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (!ogTag) {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', property);
        document.head.appendChild(ogTag);
      }
      ogTag.setAttribute('content', content);
    };
    
    updateOGTag('og:title', metadata.ogTitle || metadata.title);
    updateOGTag('og:description', metadata.ogDescription || metadata.description);
    updateOGTag('og:type', 'website');
    updateOGTag('og:locale', locale === 'ar' ? 'ar_SA' : 'en_US');
    
    if (metadata.ogImage) {
      updateOGTag('og:image', metadata.ogImage);
    }
    
    // Update Twitter Card tags
    const updateTwitterTag = (name: string, content: string) => {
      let twitterTag = document.querySelector(`meta[name="${name}"]`);
      if (!twitterTag) {
        twitterTag = document.createElement('meta');
        twitterTag.setAttribute('name', name);
        document.head.appendChild(twitterTag);
      }
      twitterTag.setAttribute('content', content);
    };
    
    updateTwitterTag('twitter:card', 'summary_large_image');
    updateTwitterTag('twitter:title', metadata.ogTitle || metadata.title);
    updateTwitterTag('twitter:description', metadata.ogDescription || metadata.description);
    
    if (metadata.ogImage) {
      updateTwitterTag('twitter:image', metadata.ogImage);
    }
    
    // Update canonical URL
    if (metadata.canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', metadata.canonical);
    }
    
  }, [pageKey, locale, dynamicData]);
  
  return null; // This component doesn't render anything
} 