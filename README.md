# STC React App

A Next.js React application for STC Specialized services, featuring modern slider implementations and React hooks.

## Features

- **Swiper Integration**: Replaced Slick slider with Swiper for better performance and modern features
- **React Hooks**: Custom hooks for slider management, theme switching, and form handling
- **Responsive Design**: Mobile-first approach with responsive sliders
- **TypeScript**: Full TypeScript support for better development experience
- **AOS Animations**: Scroll animations for enhanced user experience

## Slider Sections

### 1. Main Slider (Hero Section)
- Fade effect transitions
- Autoplay with 8-second intervals
- Custom pagination dots
- Responsive design

### 2. Features Slider
- Multiple slides per view on desktop
- Center mode for better focus
- Autoplay with 5-second intervals
- Responsive breakpoints

### 3. Client Logos Section
- Static logo display (no slider needed)
- Animated scrolling effect
- Trust indicators for leading entities

## Custom Hooks

### useSlider
Handles slider state management and transitions:
- Slide change tracking
- Active slide management
- Zoom effects
- Transition animations

### useTheme
Manages theme switching functionality:
- Dark/light theme toggle
- Local storage persistence
- Theme switch UI updates

### useForm
Handles form validation and submission:
- Real-time validation
- Error state management
- Form submission handling
- Loading states

## Dependencies

- **Swiper**: Modern slider library
- **Bootstrap**: UI framework
- **AOS**: Scroll animations
- **React**: UI library
- **Next.js**: React framework

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Migration Notes

- Removed Slick slider dependencies
- Converted JavaScript functionality to React hooks
- Updated CSS for Swiper compatibility
- Maintained original design and functionality
- Improved performance with modern React patterns

## File Structure

```
src/
├── app/
│   └── [locale]/
│       └── page.tsx          # Main page with sliders
├── lib/
│   ├── hooks/
│   │   ├── useSlider.ts      # Slider management
│   │   ├── useTheme.ts       # Theme switching
│   │   └── useForm.ts        # Form handling
│   ├── api.ts                # API functions
│   └── utils.ts              # Utility functions
└── components/
    ├── Header.tsx            # Navigation header
    └── Footer.tsx            # Site footer
```

## Browser Support

- Modern browsers with ES6+ support
- Mobile responsive design
- Touch gesture support for sliders
