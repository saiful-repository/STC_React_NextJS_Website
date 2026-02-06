import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.stcsc.sa';

/**
 * Served at /robots.txt by Next.js (no redirect, no middleware).
 * Ensures Google and other crawlers always get a 200 at the root URL.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/en/privacy-policy',
          '/en/terms-and-conditions',
          '/ar/privacy-policy',
          '/ar/terms-and-conditions',
        ],
      },
      {
        userAgent: 'GPTBot',
        disallow: '/',
      },
      {
        userAgent: 'Google-Extended',
        disallow: '/',
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
