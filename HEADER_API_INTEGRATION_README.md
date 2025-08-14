# Header API Integration

This document describes the implementation of dynamic header content integration for the STC React application.

## Overview

The header component has been updated to fetch dynamic content from the external API endpoint instead of using static content. This allows for easy content management through the CMS.

## API Endpoint

- **URL**: `https://stc.nexacmstest.com/api/header/content`
- **Proxy Route**: `/api/proxy/header-content`
- **Method**: GET
- **Parameters**: `lang` (en/ar)

## Files Modified

### 1. New Type Definitions
- `src/types/header.ts` - TypeScript interfaces for the API response

### 2. API Configuration
- `src/lib/api-config.ts` - Added header content endpoint and API function
- `src/app/api/proxy/header-content/route.ts` - New proxy route for the API

### 3. Custom Hook
- `src/lib/hooks/useHeaderContent.ts` - React hook for fetching header content

### 4. Main Component
- `src/components/Header.tsx` - Updated to use dynamic content

## API Response Structure

```typescript
interface HeaderApiResponse {
  lightLogo: string;
  darkLogo: string;
  homeMenu: HeaderHomeMenu;
  aboutUsMenu: HeaderAboutUsMenu;
  solutionMenu: HeaderSolutionMenu;
  industryMenu: HeaderIndustryMenu;
  mediaCenterMenu: HeaderMediaCenterMenu;
  contactUsLink: string;
  contactUsText: string;
}
```

## Features Implemented

### 1. Dynamic Content Loading
- Logo images (light and dark themes)
- All menu items with dynamic text and links
- Dropdown menus with dynamic content
- Contact Us button with dynamic text and link

### 2. Responsive Design
- Maintains existing responsive design
- Mobile menu with dynamic content
- Dropdown functionality preserved

### 3. SEO and Accessibility
- Dynamic content rendering
- Proper alt text for images
- Semantic HTML structure

### 4. Error Handling
- Graceful fallbacks to static content
- Loading states handled by existing component structure
- Error handling in custom hook

### 5. Bilingual Support
- Supports both English and Arabic locales
- Dynamic content based on language parameter

## Usage

The header component automatically fetches content based on the current locale:

```typescript
const { data: headerData, loading: headerLoading, error: headerError } = useHeaderContent(locale);
```

The component handles all states:
- **Loading**: Uses existing component structure
- **Error**: Falls back to static content
- **Success**: Renders dynamic content from API

## Dynamic Content Areas

### 1. Logo
- `lightLogo`: URL for light theme logo
- `darkLogo`: URL for dark theme logo

### 2. Menu Items
- All menu text and links are dynamic
- Dropdown content is fully dynamic
- Images in dropdowns are dynamic

### 3. Contact Information
- Contact Us button text and link are dynamic

### 4. Mobile Menu
- All mobile menu content is dynamic
- Maintains existing mobile functionality

## Fallback Strategy

The component includes comprehensive fallbacks:
- If API data is not available, falls back to static content
- If specific fields are missing, uses default values
- Maintains functionality even if API fails

## Benefits

1. **Content Management**: Easy content updates through CMS
2. **Localization**: Dynamic content for different languages
3. **Maintainability**: Centralized content management
4. **Flexibility**: Easy to add new menu items or modify existing ones
5. **Performance**: Efficient caching and error handling 