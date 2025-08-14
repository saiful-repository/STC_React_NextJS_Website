# News API Integration

This document describes the implementation of dynamic news content integration for the STC React application.

## Overview

The news page has been updated to fetch dynamic content from the external API endpoint instead of using static content.

## API Endpoint

- **URL**: `https://stc.nexacmstest.com/api/news/content`
- **Method**: GET
- **Parameters**: `lang` (string) - Language code ('en' or 'ar')

## API Response Structure

```typescript
{
  title: string;
  image: string;
  publishedDate: string;
  readNowText: string;
  readNowLink: string;
  latest: {
    heading: string; // HTML content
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
- **File**: `src/types/news.ts`
- Defines interfaces for the API response structure

### 2. API Configuration
- **File**: `src/lib/api-config.ts`
- Added `getNewsContent()` function
- Added proxy endpoint configuration

### 3. Proxy API Route
- **File**: `src/app/api/proxy/news-content/route.ts`
- Handles CORS and forwards requests to external API

### 4. Custom Hook
- **File**: `src/lib/hooks/useNewsContent.ts`
- Manages state, loading, and error handling for news data

### 5. Updated News Page
- **File**: `src/app/[locale]/news/page.tsx`
- Replaced static content with dynamic API data
- Added loading and error states
- Supports both English and Arabic locales

## Features

- ✅ Dynamic content loading from API
- ✅ Loading states with spinner
- ✅ Error handling with user-friendly messages
- ✅ Bilingual support (English/Arabic)
- ✅ Responsive design maintained
- ✅ Swiper carousel for latest news
- ✅ HTML content rendering for headings
- ✅ Fallback for empty news data

## Usage

The news page automatically fetches content based on the current locale:

```typescript
const { data: newsData, loading, error } = useNewsContent(locale);
```

## Error Handling

- Network errors are caught and displayed to users
- Empty data states are handled gracefully
- Loading states provide visual feedback

## Future Enhancements

- Individual news article detail pages could be made dynamic
- Caching could be implemented for better performance
- Real-time updates could be added for live news 