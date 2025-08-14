# BlogCarousel API Integration Test

## Overview
This document outlines the testing process for the BlogCarousel component that has been updated to use dynamic content from the API endpoint.

## API Endpoint
- **URL**: `https://stc.nexacmstest.com/api/blog/latest?lang=en`
- **Method**: GET
- **Parameters**: `lang` (en/ar)

## Files Modified

### 1. Type Definitions
- `src/types/blog.ts` - Added `BlogLatestApiResponse` interface

### 2. API Configuration
- `src/lib/api-config.ts` - Added `getLatestBlogs` function

### 3. Custom Hook
- `src/lib/hooks/useLatestBlogs.ts` - New hook for fetching latest blogs

### 4. Component
- `src/components/BlogCarousel.tsx` - Updated to use dynamic data

## Testing Steps

### 1. Start Development Server
```bash
cd stc-nextjs
npm run dev
```

### 2. Navigate to About Page
- Go to `http://localhost:3000/en/about`
- The BlogCarousel component should be visible at the bottom of the page

### 3. Verify Dynamic Content
- Check that the blog carousel loads with data from the API
- Verify that the title and subtitle are extracted from the API response
- Confirm that blog posts display with:
  - Correct images
  - Correct titles
  - Correct dates
  - Correct reading times
  - Working links

### 4. Test Loading State
- The component should show a loading spinner while fetching data

### 5. Test Error State
- If the API is unavailable, the component should show an error message

### 6. Test Responsive Design
- Verify the carousel works on different screen sizes
- Check that navigation buttons work correctly

## Expected API Response
```json
{
  "heading": "<p><span>Blogs</span></p>\r\n\r\n<h2>Latest Blogs and Updates</h2>\r\n",
  "data": [
    {
      "title": "Seamless Integration: How stc's Business Critical Network Brings Together Diverse Communication Systems?.",
      "image": "https://stc.nexacmstest.com/Admin/Content/3cfbb9ab-87c8-477c-b983-9bc0d5b36e3d.png",
      "publishedDate": "16 June 2025",
      "readingTime": "5-minute read",
      "readNowText": " Read now",
      "readNowLink": "/en/blogs/Seamless-Integration-How-stcs-Business-Critical-Network-Brings-Together-Diverse-Communication-Systems"
    }
  ]
}
```

## Component Features

### 1. Dynamic Content Loading
- Fetches data from the API based on locale
- Parses HTML heading to extract title and subtitle
- Maps API data to component structure

### 2. Loading and Error States
- Shows loading spinner during data fetch
- Displays error message if API call fails
- Graceful fallbacks for missing data

### 3. Responsive Design
- Swiper carousel with navigation
- Autoplay functionality
- Responsive breakpoints for different screen sizes

### 4. SEO and Accessibility
- Proper alt text for images
- Semantic HTML structure
- Accessible navigation controls

## Integration Points

The BlogCarousel component is used in:
- `/en/about` - About page (English)
- `/ar/about` - About page (Arabic)

The component automatically adapts to the current locale and fetches appropriate content. 