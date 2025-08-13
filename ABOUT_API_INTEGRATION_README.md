# About Page API Integration

## Overview
The about page has been updated to use dynamic content from the API endpoint instead of static content. This allows for easy content management through the CMS.

## API Endpoint
- **URL**: `https://stc.nexacmstest.com/api/about/content?lang={locale}`
- **Proxy Route**: `/api/proxy/about-content`
- **Method**: GET
- **Parameters**: `lang` (en/ar)

## Files Modified

### 1. New Type Definitions
- `src/types/about.ts` - TypeScript interfaces for the API response

### 2. API Configuration
- `src/lib/api-config.ts` - Added about content endpoint and API function
- `src/app/api/proxy/about-content/route.ts` - New proxy route for the API

### 3. Custom Hook
- `src/lib/hooks/useAboutContent.ts` - React hook for fetching about content

### 4. Main Component
- `src/app/[locale]/about/page.tsx` - Updated to use dynamic content

## API Response Structure

```typescript
interface AboutApiResponse {
  title: string;
  description: string;
  image: string;
  contactUsLink: string;
  contactUsText: string;
  leadership: {
    heading: string;
    name: string;
    designation: string;
    description: string;
    image: string;
  };
  executeLeadership: {
    heading: string;
    data: Array<{
      name: string;
      designation: string;
      description: string;
      image: string;
    }>;
  };
  boardOfDirector: {
    heading: string;
    data: Array<{
      name: string;
      designation: string;
      image: string;
    }>;
  };
  statistics: {
    title: string;
    description: string;
    image: string;
    data: Array<{
      title: string;
      description: string;
      number: string;
      sybmol: string | null;
    }>;
  };
  ourMission: {
    title: string;
    description: string;
    image: string;
  };
  ourVision: {
    title: string;
    description: string;
    image: string;
  };
  ourCoreValues: {
    heading: string;
    data: Array<{
      title: string;
      description: string;
      image: string;
      features: string;
    }>;
  };
}
```

## Features Implemented

### 1. Loading State
- Shows a spinner while content is being fetched
- Displays "Loading about content..." message

### 2. Error Handling
- Shows error message if API request fails
- Graceful fallback with user-friendly error display

### 3. Dynamic Content Sections
- **About Section**: Title, description, image, and contact button
- **Leadership**: CEO information with expandable description
- **Executive Leadership**: Dynamic team member cards
- **Board of Directors**: Dynamic board member cards
- **Statistics**: Counter animations with dynamic data
- **Mission & Vision**: Dynamic mission and vision content
- **Core Values**: Dynamic values with features

### 4. HTML Content Support
- Uses `dangerouslySetInnerHTML` for rich HTML content from API
- Supports formatted descriptions with HTML tags

### 5. Responsive Design
- Maintains existing responsive layout
- Dynamic content adapts to different screen sizes

## Usage

The about page automatically fetches content based on the current locale:

```typescript
const { data: aboutData, loading, error } = useAboutContent(locale);
```

## Caching
- API requests are cached to prevent duplicate calls
- Uses the existing caching mechanism from `api-config.ts`

## Security
- All API requests include the required `Origin` header
- Proxy route validates and forwards requests securely

## Testing
- TypeScript compilation passes without errors
- ESLint shows only expected warnings (img vs Image component)
- Ready for deployment and testing

## Future Enhancements
- Consider implementing image optimization with Next.js Image component
- Add retry mechanism for failed API requests
- Implement offline fallback content 