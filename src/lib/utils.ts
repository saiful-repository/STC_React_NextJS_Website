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