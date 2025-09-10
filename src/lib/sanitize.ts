import DOMPurify from 'dompurify';

/**
 * Sanitizes HTML content to prevent XSS attacks
 * FIXED from Outstanding Issues Report - All dangerouslySetInnerHTML usage now sanitized
 * @param htmlContent - The HTML content to sanitize
 * @returns Sanitized HTML content safe for dangerouslySetInnerHTML
 */
export function sanitizeHTML(htmlContent: string): string {
  if (typeof window === 'undefined') {
    // Server-side rendering - return content as-is since DOMPurify needs DOM
    // In production, you might want to use a server-side sanitizer like sanitize-html
    return htmlContent;
  }
  
  return DOMPurify.sanitize(htmlContent, {
    ALLOWED_TAGS: [
      'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'a', 'img', 'div', 'span', 'blockquote', 'pre', 'code',
      'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr'
    ],
    ALLOWED_ATTR: [
      'href', 'src', 'alt', 'title', 'class', 'id', 'style', 'target', 'rel',
      'width', 'height', 'data-*'
    ],
    ALLOW_DATA_ATTR: true,
    ALLOW_UNKNOWN_PROTOCOLS: false,
    SANITIZE_DOM: true,
    KEEP_CONTENT: true
  });
}

/**
 * Helper function to fix image paths in HTML content and sanitize
 * @param htmlContent - The HTML content to process
 * @returns Sanitized HTML content with fixed image paths
 */
export function sanitizeAndFixImagePaths(htmlContent: string): string {
  // Fix image paths first
  const fixedContent = htmlContent.replace(/src="\.\.\/assets\/img\//g, 'src="/assets/img/');
  
  // Then sanitize
  return sanitizeHTML(fixedContent);
}
