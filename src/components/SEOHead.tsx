'use client';

import { useEffect } from 'react';
import { SeoInfo } from '@/types/seo';

interface SEOHeadProps {
  seoInfo: SeoInfo;
  locale: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export default function SEOHead({ seoInfo, locale, canonicalUrl, ogImage }: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = seoInfo.metaTitle;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', seoInfo.metaDescription);
    
    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', seoInfo.metaKeywords);
    
    // Update meta robots
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', seoInfo.metaRobot);
    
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
    
    updateOGTag('og:title', seoInfo.metaTitle);
    updateOGTag('og:description', seoInfo.metaDescription);
    updateOGTag('og:type', 'website');
    updateOGTag('og:locale', locale === 'ar' ? 'ar_SA' : 'en_US');
    
    if (ogImage) {
      updateOGTag('og:image', ogImage);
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
    updateTwitterTag('twitter:title', seoInfo.metaTitle);
    updateTwitterTag('twitter:description', seoInfo.metaDescription);
    
    if (ogImage) {
      updateTwitterTag('twitter:image', ogImage);
    }
    
    // Update canonical URL
    if (canonicalUrl) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    }
    
  }, [seoInfo, locale, canonicalUrl, ogImage]);
  
  return null; // This component doesn't render anything
}
