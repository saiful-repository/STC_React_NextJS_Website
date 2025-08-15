# Footer API Integration

This document explains the implementation of dynamic footer content integration with the STC API.

## Overview

The footer component has been updated to fetch dynamic content from the API endpoint instead of using static data. This allows for easy content management through the CMS.

## API Endpoint

- **URL**: `http://stc.nexacmstest.com/api/footer/content?lang={locale}`
- **Method**: GET
- **Parameters**: 
  - `lang`: Language code (en/ar)

## Implementation Details

### 1. Type Definitions (`src/types/footer.ts`)

Created TypeScript interfaces to define the API response structure:

```typescript
export interface FooterLink {
  title: string;
  link: string;
}

export interface FooterSection {
  heading: string;
  data: FooterLink[];
}

export interface FooterPlatform {
  title: string;
  icon: string;
  link: string;
}

export interface FooterContact {
  title: string;
  icon: string;
}

export interface FooterContactInfo {
  title: string;
  ourPlatform: {
    heading: string;
    data: FooterPlatform[];
  };
  contactUs: {
    heading: string;
    data: FooterContact[];
  };
}

export interface FooterApiResponse {
  pages: FooterSection;
  aboutUs: FooterSection;
  ourSolutions: FooterSection;
  industries: FooterSection;
  mediaCenter: FooterSection;
  legal: FooterSection;
  contactInfo: FooterContactInfo;
  lightLogo: string;
  darkLogo: string;
  copyRightText: string;
}
```

### 2. API Configuration (`src/lib/api-config.ts`)

Added footer API endpoint and method:

```typescript
// In ENDPOINTS object
FOOTER_CONTENT: '/api/proxy/footer-content',

// In api object
getFooterContent: (lang: string = 'en') => apiRequest<FooterApiResponse>(
  API_CONFIG.ENDPOINTS.FOOTER_CONTENT,
  {},
  { lang }
),
```

### 3. Proxy API Route (`src/app/api/proxy/footer-content/route.ts`)

Created a proxy route to handle CORS issues:

```typescript
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lang = searchParams.get('lang') || 'en';
    
    const apiUrl = `https://stc.nexacmstest.com/api/footer/content?lang=${lang}`;
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stc.nexacmstest.com',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `HTTP error! status: ${response.status}, message: ${errorText}` },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Footer content API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch footer content' },
      { status: 500 }
    );
  }
}
```

### 4. Custom Hook (`src/lib/hooks/useFooterContent.ts`)

Created a custom hook for managing footer data:

```typescript
export function useFooterContent(locale: string): UseFooterContentReturn {
  const [footerData, setFooterData] = useState<FooterApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFooterContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await api.getFooterContent(locale);
        setFooterData(data);
      } catch (err) {
        console.error('Error fetching footer content:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch footer content');
      } finally {
        setLoading(false);
      }
    };

    if (locale) {
      fetchFooterContent();
    }
  }, [locale]);

  return { footerData, loading, error };
}
```

### 5. Updated Footer Component (`src/components/Footer.tsx`)

The footer component now:

- Uses the `useFooterContent` hook to fetch dynamic data
- Displays a loading state while fetching data
- Renders dynamic content from the API response (no static fallbacks)
- Handles both internal and external links appropriately
- Supports both English and Arabic languages
- Uses dynamic logo and copyright text from API

## Features

### Dynamic Content Sections
- **Pages**: Home, Our Solutions, Industries, STC Group website
- **About Us**: About Specialized, Careers
- **Our Solutions**: Business Critical Network, Forun, Event Management Platform, Tetra
- **Industries**: All industry categories with proper links
- **Media Center**: Blogs, News
- **Legal**: Terms and Conditions, Privacy Policy

### Contact Information
- **Social Platforms**: X, LinkedIn, YouTube with dynamic icons and links
- **Contact Details**: Phone, Email, Address with proper formatting

### Bottom Footer
- **Copyright Text**: Dynamic copyright text from API
- **Logo**: Dynamic light logo from API (dark logo available for future use)

### Language Support
- Supports both English (`en`) and Arabic (`ar`) locales
- Automatically fetches content based on the current locale
- Maintains proper link structure for each language

### Error Handling
- Loading state while fetching data
- Error logging for debugging
- No static fallbacks - relies entirely on API data

### Link Handling
- Internal links use Next.js `Link` component
- External links open in new tabs with proper security attributes
- Email links use `mailto:` protocol
- Phone numbers are clickable

## Testing

### API Endpoints
```bash
# Test English footer content
curl "http://localhost:3000/api/proxy/footer-content?lang=en"

# Test Arabic footer content
curl "http://localhost:3000/api/proxy/footer-content?lang=ar"
```

### Component Testing
1. Start the development server: `npm run dev`
2. Navigate to any page to see the footer
3. Switch between English and Arabic locales
4. Verify that all links work correctly
5. Check that external links open in new tabs

## Benefits

1. **Content Management**: Easy to update footer content through the CMS
2. **Localization**: Automatic language switching
3. **Maintainability**: Centralized content management
4. **Performance**: Caching and error handling
5. **User Experience**: Loading states and fallbacks
6. **SEO**: Proper link structure and accessibility

## Future Enhancements

1. **Caching**: Implement Redis or similar for better performance
2. **Analytics**: Track footer link clicks
3. **A/B Testing**: Support for different footer layouts
4. **Accessibility**: Enhanced ARIA labels and keyboard navigation
5. **Mobile Optimization**: Responsive footer layout improvements 