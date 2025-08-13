import { useRouter } from 'next/router';

export function getLocaleFromPath(pathname: string): string {
  const segments = pathname.split('/');
  return segments[1] === 'ar' ? 'ar' : 'en';
}

export function isArabic(locale: string): boolean {
  return locale === 'ar';
}

export function isEnglish(locale: string): boolean {
  return locale === 'en';
}

export function getDirection(locale: string): 'ltr' | 'rtl' {
  return isArabic(locale) ? 'rtl' : 'ltr';
}

export function formatDate(date: string | Date, locale: string = 'en'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function classNames(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getCurrentLocale(): string {
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    return getLocaleFromPath(pathname);
  }
  return 'en';
}

export function getLanguageSwitchUrl(currentPathname: string, targetLocale: string): string {
  // Remove the current locale from the pathname
  const segments = currentPathname.split('/');
  
  // If the first segment is a locale (ar or en), remove it
  if (segments[1] === 'ar' || segments[1] === 'en') {
    segments.splice(1, 1);
  }
  
  // Reconstruct the path with the target locale
  const pathWithoutLocale = segments.join('/') || '/';
  const newPath = `/${targetLocale}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;
  
  return newPath;
} 

/**
 * Transforms external URLs to use our proxy to avoid CORS issues
 * @param url The original URL
 * @returns The proxied URL if it's external, or the original URL if it's local
 */
export function getProxiedUrl(url: string): string {
  if (!url) return url;
  
  // If it's already a relative URL or localhost, return as is
  if (url.startsWith('/') || url.startsWith('http://localhost') || url.startsWith('https://localhost')) {
    return url;
  }
  
  // If it's an external URL, proxy it
  try {
    const urlObj = new URL(url);
    const allowedDomains = ['stc.nexacmstest.com', 'html.nexatestwp.com'];
    
    if (allowedDomains.includes(urlObj.hostname)) {
      return `/api/proxy/assets?url=${encodeURIComponent(url)}`;
    }
  } catch (error) {
    // If URL parsing fails, return the original URL
    console.warn('Failed to parse URL for proxying:', url);
  }
  
  return url;
}

/**
 * Checks if a URL is external (needs proxying)
 * @param url The URL to check
 * @returns True if the URL is external and needs proxying
 */
export function isExternalUrl(url: string): boolean {
  if (!url) return false;
  
  try {
    const urlObj = new URL(url);
    const allowedDomains = ['stc.nexacmstest.com', 'html.nexatestwp.com'];
    return allowedDomains.includes(urlObj.hostname);
  } catch (error) {
    return false;
  }
} 