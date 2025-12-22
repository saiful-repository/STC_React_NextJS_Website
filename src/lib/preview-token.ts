/**
 * Preview Token Utility
 * 
 * Handles detection, storage, and retrieval of preview tokens from URL query parameters
 * and cookies. Used for CMS preview mode functionality.
 */

const PREVIEW_TOKEN_COOKIE_NAME = 'preview_token';

/**
 * Get the preview token from cookie
 * @returns The preview token value or empty string if not found
 */
export function getPreviewToken(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === PREVIEW_TOKEN_COOKIE_NAME) {
      return decodeURIComponent(value || '');
    }
  }
  return '';
}

/**
 * Set the preview token in a cookie
 * @param token The token value to store
 */
export function setPreviewToken(token: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Set cookie with 1 year expiration, accessible across entire site
  const expirationDate = new Date();
  expirationDate.setFullYear(expirationDate.getFullYear() + 1);
  
  document.cookie = `${PREVIEW_TOKEN_COOKIE_NAME}=${encodeURIComponent(token)}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Lax`;
}

/**
 * Remove the preview token cookie
 */
export function clearPreviewToken(): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Set cookie with past expiration date to delete it
  document.cookie = `${PREVIEW_TOKEN_COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`;
}

/**
 * Check if a preview token exists
 * @returns true if token exists, false otherwise
 */
export function hasPreviewToken(): boolean {
  return getPreviewToken() !== '';
}

/**
 * Get token from URL query parameters
 * @param searchParams URL search parameters (from window.location.search or URLSearchParams)
 * @returns The token value or null if not found
 */
export function getTokenFromUrl(searchParams?: string | URLSearchParams): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  let params: URLSearchParams;
  
  if (searchParams instanceof URLSearchParams) {
    params = searchParams;
  } else if (typeof searchParams === 'string') {
    params = new URLSearchParams(searchParams);
  } else {
    params = new URLSearchParams(window.location.search);
  }

  return params.get('token');
}

/**
 * Initialize preview token from URL if present
 * This should be called on page load to detect and save tokens from URL
 */
export function initializePreviewToken(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const tokenFromUrl = getTokenFromUrl();
  
  if (tokenFromUrl) {
    // Save token to cookie
    setPreviewToken(tokenFromUrl);
    
    // Remove token from URL to clean up the address bar
    const url = new URL(window.location.href);
    url.searchParams.delete('token');
    window.history.replaceState({}, '', url.toString());
  }
}

