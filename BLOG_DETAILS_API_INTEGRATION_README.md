# Blog Details Page API Integration

## Overview
The blog details page has been updated to use dynamic content from the API endpoint instead of static content. This allows for easy content management through the CMS.

## API Endpoint
- **URL**: `https://stc.nexacmstest.com/api/blog/details?urlTitle={urlTitle}&lang={locale}`
- **Method**: GET
- **Parameters**: 
  - `urlTitle` (required) - The URL title of the blog post
  - `lang` (en/ar) - Language locale

## Files Modified

### 1. New Type Definitions
- `src/types/blog-details.ts` - TypeScript interfaces for the API response

### 2. API Configuration
- `src/lib/api-config.ts` - Added blog details API function that calls external API directly

### 3. Custom Hook
- `src/lib/hooks/useBlogDetails.ts` - React hook for fetching blog details

### 4. Main Component
- `src/app/[locale]/blog/[slug]/page.tsx` - Updated to use dynamic content

## API Response Structure

```typescript
interface BlogDetailsApiResponse {
  title: string;
  description: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  otherBlog: {
    heading: string;
    data: BlogDetailsOtherBlog[];
  };
}

interface BlogDetailsOtherBlog {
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
- Blog post title, image, date, and reading time
- Full blog content with HTML formatting
- Related blogs carousel with dynamic data
- Proper loading and error states

### 2. Responsive Design
- Maintains existing responsive design
- Swiper carousel for related blogs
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

The blog details page automatically fetches content based on the URL title and locale:

```typescript
const { data: blogData, loading, error } = useBlogDetails(slug, locale);
```

The component handles all states:
- **Loading**: Shows spinner and loading message
- **Error**: Shows error message with retry option
- **Success**: Renders dynamic content from API

## URL Structure

The blog details page expects URLs in the format:
- `/en/blogs/{urlTitle}` for English
- `/ar/blogs/{urlTitle}` for Arabic

Where `{urlTitle}` matches the `urlTitle` parameter used in the API call.

**Note**: The routing uses "blogs" (plural) to match the API response structure.

## Testing

To test the API integration:

1. Start the development server: `npm run dev`
2. Navigate to a blog details page (e.g., `/en/blogs/Seamless-Integration-How-stcs-Business-Critical-Network-Brings-Together-Diverse-Communication-Systems`)
3. Verify that content loads dynamically
4. Test error handling by temporarily disabling the API

## API Response Example

```json
{
  "title": "Seamless Integration: How stc's Business Critical Network Brings Together Diverse Communication Systems?.",
  "description": "<p>In work environments where delays or errors are unacceptable...</p>",
  "image": "https://stc.nexacmstest.com/Admin/Content/d260fd11-ef1b-4667-9622-98c0578fc0b7.png",
  "publishedDate": "16 June 2025",
  "readingTime": "5-minute read",
  "otherBlog": {
    "heading": "View more blogs",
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

## Integration with Blog List Page

The blog details page works seamlessly with the blog list page:
- Links from the blog list page use the `readNowLink` from the API
- Related blogs in the details page also use dynamic links
- All content is managed through the CMS 