# Metadata Implementation Guide

## Overview

This implementation provides comprehensive metadata management for the STC Next.js application, ensuring proper SEO, social media sharing, and page-specific content for both English and Arabic locales.

## Features

- ✅ **Page-specific metadata** for all pages
- ✅ **Bilingual support** (English & Arabic)
- ✅ **SEO optimized** titles, descriptions, and keywords
- ✅ **Open Graph tags** for social media sharing
- ✅ **Twitter Card support** for Twitter sharing
- ✅ **Canonical URLs** for proper SEO
- ✅ **Client-side metadata updates** for dynamic content
- ✅ **Fallback system** for missing metadata

## File Structure

```
stc-nextjs/
├── src/
│   ├── lib/
│   │   └── metadata.ts              # Metadata configuration
│   ├── components/
│   │   └── PageMetadata.tsx         # Client-side metadata component
│   └── app/
│       ├── layout.tsx               # Root layout with default metadata
│       └── [locale]/
│           ├── page.tsx             # Home page
│           ├── about/
│           │   └── page.tsx         # About page
│           ├── solutions/
│           │   └── page.tsx         # Solutions page
│           ├── contact/
│           │   └── page.tsx         # Contact page
│           ├── careers/
│           │   └── page.tsx         # Careers page
│           └── ...                  # Other pages
```

## Implementation Details

### 1. Metadata Configuration (`src/lib/metadata.ts`)

The metadata configuration file contains:

- **Page-specific metadata** for each route
- **Bilingual support** with separate English and Arabic content
- **SEO elements**: title, description, keywords
- **Social media tags**: Open Graph and Twitter Cards
- **Canonical URLs** for proper SEO

#### Page Keys Available:
- `home` - Home page
- `about` - About page
- `solutions` - Solutions page
- `industries` - Industries page
- `contact` - Contact page
- `careers` - Careers page
- `news` - News page
- `blog` - Blog page
- `privacy` - Privacy Policy page
- `terms` - Terms and Conditions page

### 2. Client-Side Metadata Component (`src/components/PageMetadata.tsx`)

This component handles metadata updates for client-side rendered pages:

- **Dynamic metadata updates** using `useEffect`
- **DOM manipulation** to update meta tags
- **Support for all metadata types**: title, description, keywords, Open Graph, Twitter Cards
- **Automatic cleanup** and proper tag management

### 3. Usage in Pages

#### For Client Components:
```tsx
import PageMetadata from '@/components/PageMetadata';

export default function MyPage({ params }) {
  const { locale } = React.use(params);
  
  return (
    <>
      <PageMetadata pageKey="about" locale={locale} />
      {/* Page content */}
    </>
  );
}
```

#### For Server Components (if needed):
```tsx
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: { locale: string } }) {
  return generatePageMetadata('about', params.locale);
}
```

## Metadata Structure

### English Example:
```typescript
{
  title: "About Us - Specialized by STC",
  description: "Learn about Specialized by STC's mission to provide cutting-edge communication solutions for critical operations...",
  keywords: "about STC, STC leadership, STC mission, communication solutions, critical operations, STC team",
  ogTitle: "About Us - Specialized by STC",
  ogDescription: "Discover STC's mission and leadership team dedicated to critical communication solutions.",
  ogImage: "/assets/img/about-banner.png",
  canonical: "/en/about"
}
```

### Arabic Example:
```typescript
{
  title: "من نحن - متخصصون من stc",
  description: "تعرف على مهمة متخصصون من stc في توفير حلول اتصالات متقدمة للعمليات الحرجة...",
  keywords: "عن stc, قيادة stc, مهمة stc, حلول الاتصالات, العمليات الحرجة, فريق stc",
  ogTitle: "من نحن - متخصصون من stc",
  ogDescription: "اكتشف مهمة stc وفريق القيادة المكرس لحلول الاتصالات الحرجة.",
  ogImage: "/assets/img/about-banner.png",
  canonical: "/ar/about"
}
```

## SEO Benefits

### 1. Search Engine Optimization
- **Unique titles** for each page
- **Descriptive meta descriptions** (150-160 characters)
- **Relevant keywords** for each page
- **Canonical URLs** to prevent duplicate content issues

### 2. Social Media Sharing
- **Open Graph tags** for Facebook, LinkedIn, etc.
- **Twitter Card tags** for Twitter sharing
- **Custom images** for social media previews
- **Proper locale settings** for international content

### 3. Accessibility
- **Proper language attributes** (en/ar)
- **Descriptive alt text** for images
- **Semantic HTML structure**

## Implementation Status

### ✅ Completed Pages:
- **Home page** (`/`) - `pageKey: "home"`
- **About page** (`/about`) - `pageKey: "about"`
- **Solutions page** (`/solutions`) - `pageKey: "solutions"`
- **Contact page** (`/contact`) - `pageKey: "contact"`
- **Careers page** (`/careers`) - `pageKey: "careers"`

### 🔄 Pending Pages:
- **Industries page** (`/industries`) - `pageKey: "industries"`
- **News page** (`/news`) - `pageKey: "news"`
- **Blog page** (`/blog`) - `pageKey: "blog"`
- **Privacy Policy** (`/privacy-policy`) - `pageKey: "privacy"`
- **Terms & Conditions** (`/terms-and-conditions`) - `pageKey: "terms"`

## Adding New Pages

### 1. Add Metadata Configuration
```typescript
// In src/lib/metadata.ts
export const pageMetadata: Record<string, LocaleMetadata> = {
  // ... existing pages
  'new-page': {
    en: {
      title: "New Page - Specialized by STC",
      description: "Description for the new page...",
      keywords: "relevant, keywords, for, new, page",
      ogTitle: "New Page - Specialized by STC",
      ogDescription: "Open Graph description...",
      ogImage: "/assets/img/new-page-image.png",
      canonical: "/en/new-page"
    },
    ar: {
      title: "الصفحة الجديدة - متخصصون من stc",
      description: "وصف الصفحة الجديدة...",
      keywords: "كلمات, مفتاحية, للصفحة, الجديدة",
      ogTitle: "الصفحة الجديدة - متخصصون من stc",
      ogDescription: "وصف Open Graph...",
      ogImage: "/assets/img/new-page-image.png",
      canonical: "/ar/new-page"
    }
  }
};
```

### 2. Add PageMetadata Component
```tsx
// In your new page component
import PageMetadata from '@/components/PageMetadata';

export default function NewPage({ params }) {
  const { locale } = React.use(params);
  
  return (
    <>
      <PageMetadata pageKey="new-page" locale={locale} />
      {/* Page content */}
    </>
  );
}
```

## Testing and Validation

### 1. SEO Testing Tools
- **Google Search Console** - Monitor indexing and search performance
- **Google PageSpeed Insights** - Check page performance
- **Lighthouse** - Comprehensive SEO audit

### 2. Social Media Testing
- **Facebook Sharing Debugger** - Test Open Graph tags
- **Twitter Card Validator** - Test Twitter Card tags
- **LinkedIn Post Inspector** - Test LinkedIn sharing

### 3. Manual Testing
- **View page source** - Verify meta tags are present
- **Browser developer tools** - Check meta tag content
- **Different locales** - Test both English and Arabic

## Best Practices

### 1. Content Guidelines
- **Titles**: 50-60 characters, include brand name
- **Descriptions**: 150-160 characters, compelling and descriptive
- **Keywords**: Relevant, specific to page content
- **Images**: High-quality, appropriate aspect ratio (1200x630px)

### 2. Technical Guidelines
- **Unique content** for each page
- **Proper canonical URLs** to prevent duplicate content
- **Consistent brand messaging** across all pages
- **Regular updates** to keep content fresh

### 3. Performance Guidelines
- **Optimize images** for web use
- **Minimize metadata size** for faster loading
- **Use CDN** for image delivery
- **Implement caching** for static metadata

## Troubleshooting

### Common Issues:

1. **Metadata not updating**
   - Check if PageMetadata component is imported and used
   - Verify pageKey matches the configuration
   - Clear browser cache and test in incognito mode

2. **Social media previews not working**
   - Test with Facebook Sharing Debugger
   - Verify Open Graph image URLs are accessible
   - Check image dimensions and format

3. **SEO issues**
   - Verify canonical URLs are correct
   - Check for duplicate content
   - Ensure proper language attributes

### Debug Mode:
Add console logging to PageMetadata component:
```tsx
useEffect(() => {
  console.log('Updating metadata:', { pageKey, locale, metadata });
  // ... existing code
}, [pageKey, locale]);
```

## Future Enhancements

1. **Dynamic metadata** based on content
2. **Structured data** (JSON-LD) for rich snippets
3. **Automatic image optimization** for social media
4. **Analytics integration** for metadata performance tracking
5. **A/B testing** for metadata optimization

## Support

For questions or issues with metadata implementation:
1. Check this documentation
2. Review the metadata configuration
3. Test with browser developer tools
4. Contact the development team 