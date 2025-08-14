# Blog Page API Integration

## Overview
The blog page has been updated to use dynamic content from the API endpoint instead of static content. This allows for easy content management through the CMS.

## API Endpoint
- **URL**: `https://stc.nexacmstest.com/api/blog/content?lang={locale}`
- **Method**: GET
- **Parameters**: `lang` (en/ar)

## Files Modified

### 1. New Type Definitions
- `src/types/blog.ts` - TypeScript interfaces for the API response

### 2. API Configuration
- `src/lib/api-config.ts` - Added blog content API function that calls external API directly

### 3. Custom Hook
- `src/lib/hooks/useBlogContent.ts` - React hook for fetching blog content

### 4. Main Component
- `src/app/[locale]/blog/page.tsx` - Updated to use dynamic content

## API Response Structure

```typescript
interface BlogApiResponse {
  title: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  readNowText: string;
  readNowLink: string;
  latest: {
    heading: string;
    data: BlogItem[];
  };
}

interface BlogItem {
  title: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  readNowText: string;
  readNowLink: string;
}
```

## Features Implemented

### 1. Dynamic Content Loading
- Main featured blog post with title, image, date, and reading time
- Latest blogs carousel with dynamic data
- Proper loading and error states

### 2. Responsive Design
- Maintains existing responsive design
- Swiper carousel for latest blogs
- Mobile-friendly layout

### 3. SEO and Accessibility
- Dynamic content rendering
- Proper alt text for images
- Semantic HTML structure

### 4. Error Handling
- Loading spinner during data fetch
- Error messages for failed requests
- Graceful fallbacks

## Usage

The blog page automatically fetches content based on the current locale:

```typescript
const { data: blogData, loading, error } = useBlogContent(locale);
```

The component handles all states:
- **Loading**: Shows spinner and loading message
- **Error**: Shows error message with retry option
- **Success**: Renders dynamic content from API

## Testing

To test the API integration:

1. Start the development server: `npm run dev`
2. Navigate to `/en/blog` or `/ar/blog`
3. Verify that content loads dynamically
4. Test error handling by temporarily disabling the API

## API Response Example

```json
{
  "title": "Seamless Integration: How stc's Business Critical Network Brings Together Diverse Communication Systems?.",
  "image": "https://stc.nexacmstest.com/Admin/Content/d260fd11-ef1b-4667-9622-98c0578fc0b7.png",
  "publishedDate": "16 June 2025",
  "readingTime": "5-minute read",
  "readNowText": " Read now",
  "readNowLink": "/en/blogs/Seamless-Integration-How-stcs-Business-Critical-Network-Brings-Together-Diverse-Communication-Systems",
  "latest": {
    "heading": "<p><span>Blogs</span></p>\r\n\r\n<h2>Latest Blogs and Updates</h2>\r\n",
    "data": [
      {
        "title": "BCN Network by stc: A Smart Communications Infrastructure for Readiness and Rapid Response.",
        "image": "https://stc.nexacmstest.com/Admin/Content/4cde5ff1-e2e1-4617-a40f-8029bfd3eea4.png",
        "publishedDate": "16 June 2025",
        "readingTime": "5-minute read",
        "readNowText": " Read now",
        "readNowLink": "/en/blogs/BCN-Network-by-stc-A-Smart-Communications-Infrastructure-for-Readiness-and-Rapid-Response"
      }
    ]
  }
}
```

## Routing Structure

- **Blog List Page**: `/en/blog` (singular)
- **Blog Details Page**: `/en/blogs/{urlTitle}` (plural, matches API response)

The API returns URLs in the format `/en/blogs/{urlTitle}`, which is why the details page uses the "blogs" (plural) route. 