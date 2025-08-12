# ModelViewer Component Implementation

## Overview

This implementation replaces GIF hover images with interactive 3D model viewers using the `<model-viewer>` web component from Google. The component is designed to work seamlessly in a Next.js 13+ environment with proper client-side rendering to avoid SSR issues.

## Features

- ✅ **Client-side only rendering** - Prevents SSR errors
- ✅ **Dynamic script loading** - Uses Next.js Script component for optimal loading
- ✅ **Auto-rotation** - Models rotate automatically with 0ms delay and speed of 3
- ✅ **Disabled zoom** - Prevents user zoom interactions
- ✅ **Hidden interaction prompts** - Clean UI without prompts
- ✅ **Responsive design** - Adapts to different screen sizes
- ✅ **Loading states** - Shows placeholder while model loads
- ✅ **Cross-browser compatibility** - Works across modern browsers
- ✅ **Accessibility compliant** - Proper alt text and ARIA attributes

## File Structure

```
stc-nextjs/
├── src/
│   ├── components/
│   │   ├── ModelViewer.tsx          # Main component
│   │   └── ModelViewer.module.css   # Styling
│   └── app/
│       └── [locale]/
│           ├── page.tsx             # Home page (updated)
│           └── solutions/
│               └── page.tsx         # Solutions page (updated)
```

## Component Usage

### Basic Usage

```tsx
import ModelViewer from '@/components/ModelViewer';

<ModelViewer 
  src="/assets/img/hover4.glb" 
  alt="3D hover image"
/>
```

### With Custom Styling

```tsx
<ModelViewer 
  src="/assets/img/hover2.glb" 
  alt="3D hover image"
  className="custom-class"
  style={{ width: '80%', height: '500px' }}
/>
```

## Implementation Details

### 1. ModelViewer Component (`ModelViewer.tsx`)

The component uses:
- **`'use client'` directive** - Ensures client-side rendering
- **Next.js Script component** - Safely loads the model-viewer library
- **Dynamic HTML injection** - Uses `dangerouslySetInnerHTML` to render the web component
- **Loading states** - Shows placeholder while script loads
- **CSS modules** - Scoped styling for better maintainability

### 2. Script Loading Strategy

```tsx
<Script
  src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
  strategy="beforeInteractive"
  onLoad={handleScriptLoad}
/>
```

- **`strategy="beforeInteractive"`** - Loads before page becomes interactive
- **`onLoad` callback** - Triggers component rendering when script loads

### 3. Model Configuration

```html
<model-viewer
  src="/assets/img/hover4.glb"
  alt="3D hover image"
  auto-rotate
  auto-rotate-delay="0"
  disable-zoom
  interaction-prompt="none"
  style="width: 100%; height: 100%;"
></model-viewer>
```

- **`auto-rotate`** - Enables automatic rotation
- **`auto-rotate-delay="0"`** - No delay before rotation starts
- **`disable-zoom`** - Prevents zoom interactions
- **`interaction-prompt="none"`** - Hides interaction prompts

### 4. Responsive Design

The CSS module includes responsive breakpoints:
- **Desktop**: 70% width, 400px height
- **Tablet (≤768px)**: 90% width, 300px height  
- **Mobile (≤480px)**: 95% width, 250px height

## Files Updated

### 1. Home Page (`src/app/[locale]/page.tsx`)
- Added ModelViewer import
- Replaced 5 GIF images with ModelViewer components:
  - `hover2.gif` → `hover2.glb`
  - `hover4.gif` → `hover4.glb`
  - `hover1.gif` → `hover1.glb`
  - `hover3.gif` → `hover3.glb`

### 2. Solutions Page (`src/app/[locale]/solutions/page.tsx`)
- Added ModelViewer import
- Replaced 4 GIF images with ModelViewer components:
  - `hover4.gif` → `hover4.glb`
  - `hover2.gif` → `hover2.glb` (2 instances)
  - `hover3.gif` → `hover3.glb`

## Browser Compatibility

The `<model-viewer>` web component supports:
- ✅ Chrome 67+
- ✅ Firefox 63+
- ✅ Safari 11.1+
- ✅ Edge 79+

## Performance Considerations

1. **Lazy Loading**: Models only load when the component mounts
2. **Script Optimization**: Uses Next.js Script component for optimal loading
3. **Placeholder States**: Shows loading indicator while models load
4. **Responsive Images**: Different sizes for different screen sizes

## Troubleshooting

### Common Issues

1. **"window is not defined" error**
   - ✅ Fixed by using `'use client'` directive
   - ✅ Component checks for window object before rendering

2. **Model not loading**
   - Check file path: `/assets/img/hover4.glb`
   - Ensure .glb files exist in public/assets/img/
   - Check browser console for network errors

3. **Script loading issues**
   - Verify internet connection
   - Check if CDN is accessible
   - Fallback to placeholder if script fails

4. **Performance issues**
   - Models are loaded on-demand
   - Consider implementing intersection observer for lazy loading
   - Optimize .glb file sizes if needed

### Debug Mode

To enable debug logging, add this to the component:

```tsx
useEffect(() => {
  console.log('ModelViewer mounted:', { src, isLoaded });
}, [src, isLoaded]);
```

## Future Enhancements

1. **Intersection Observer**: Load models only when visible
2. **Progressive Loading**: Show low-res preview while loading
3. **Error Boundaries**: Better error handling for failed loads
4. **Animation Controls**: Allow users to pause/resume rotation
5. **Loading Progress**: Show loading progress indicator

## Dependencies

- **Next.js 13+**: For app router and Script component
- **React 18+**: For hooks and client components
- **@google/model-viewer**: Web component for 3D model rendering

## License

This implementation follows the same license as the parent project. 