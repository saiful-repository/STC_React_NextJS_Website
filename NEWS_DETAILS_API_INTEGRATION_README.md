# News Details API Integration

This document describes the implementation of dynamic news details content integration for the STC React application.

## Overview

The news details page (`/[locale]/news/[slug]`) has been updated to fetch dynamic content from the external API endpoint instead of using static content, following the same pattern as the blog details implementation.

## API Endpoint

- **URL**: `https://stc.nexacmstest.com/api/news/details`
- **Method**: GET
- **Parameters**: 
  - `urlTitle` (string) - The slug/URL title of the news article
  - `lang` (string) - Language code ('en' or 'ar')

## API Response Structure

```typescript
{
  title: string;
  description: string; // HTML content
  image: string;
  publishedDate: string;
  otherNews: {
    heading: string;
    data: [
      {
        title: string;
        image: string;
        publishedDate: string;
        readNowText: string;
        readNowLink: string;
      }
    ]
  }
}
```

## Implementation Details

### 1. TypeScript Types
- **File**: `src/types/news-details.ts`
- Defines interfaces for the news details API response structure:
  - `NewsDetailsOtherNews`
  - `NewsDetailsOtherNewsSection`
  - `NewsDetailsApiResponse`

### 2. API Configuration
- **File**: `src/lib/api-config.ts`
- Added `getNewsDetails()` function
- Added `NEWS_DETAILS` proxy endpoint configuration

### 3. Proxy API Route
- **File**: `src/app/api/proxy/news-details/route.ts`
- Handles CORS and forwards requests to external API
- Validates required `urlTitle` parameter
- Provides proper error handling

### 4. Custom Hook
- **File**: `src/lib/hooks/useNewsDetails.ts`
- Manages state, loading, and error handling for news details data
- Follows the same pattern as `useBlogDetails`
- Returns `{ data, loading, error }`

### 5. Updated News Details Page
- **File**: `src/app/[locale]/news/[slug]/page.tsx`
- Replaced all static content with dynamic API data
- Added loading spinner and error handling
- Maintained responsive design and Swiper carousel
- Added fallback for empty related news data
- Supports both English and Arabic locales

## Features

- ✅ Dynamic content loading from API
- ✅ Loading states with spinner
- ✅ Error handling with user-friendly messages
- ✅ Bilingual support (English/Arabic)
- ✅ Responsive design maintained
- ✅ Swiper carousel for related news
- ✅ HTML content rendering for descriptions
- ✅ Fallback for empty related news data
- ✅ Proper TypeScript typing

## Usage

The news details page automatically fetches content based on the slug and locale:

```typescript
const { data: newsDetails, loading, error } = useNewsDetails(slug, locale);
```

## Page Structure

The updated news details page displays:

1. **News Banner**: Title and featured image from API
2. **News Content**: HTML description content from API
3. **Related News Carousel**: Other news articles from `otherNews.data`
4. **Contact Form**: Standard contact form component

## Error Handling

- Network errors are caught and displayed to users
- Empty data states are handled gracefully
- Loading states provide visual feedback
- Invalid slugs are handled through error states

## Integration with Main News Page

The news details page works seamlessly with the main news page:
- Links from the main news page lead to dynamic detail pages
- Related news in detail pages link back to other dynamic pages
- Consistent data structure across both pages

## Future Enhancements

- SEO optimization with dynamic meta tags
- Caching could be implemented for better performance
- Real-time updates could be added for live news
- Social sharing functionality could be enhanced 