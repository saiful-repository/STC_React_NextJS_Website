# Career Pages Implementation

This document describes the implementation of the three career pages in the Next.js application.

## Pages Created

1. **Fresh Graduates** - `/careers/fresh-graduates`
2. **Cooperative Training** - `/careers/cooperative-training`
3. **Experienced Professionals** - `/careers/experienced-professionals`

## Features Implemented

### Form Functionality
- ✅ Complete form validation with real-time feedback
- ✅ Custom dropdowns for nationality, country, and city selection
- ✅ File upload with drag-and-drop support
- ✅ Form submission with API integration
- ✅ Success modal display
- ✅ Error handling and user feedback

### API Integration
- ✅ Country/City API integration (`https://stc.nexacmstest.com/api/country/list` and `https://stc.nexacmstest.com/api/city/list`)
- ✅ Form data validation on both client and server side
- ✅ File type validation (PDF, DOC, DOCX)
- ✅ Career type-specific field validation

### UI/UX Features
- ✅ Responsive design using Bootstrap
- ✅ AOS animations for smooth page transitions
- ✅ Custom dropdowns with search functionality
- ✅ File upload with visual feedback
- ✅ Form validation with Bootstrap styling
- ✅ reCAPTCHA integration

## File Structure

```
src/app/[locale]/careers/
├── page.tsx                           # Main careers page
├── fresh-graduates/
│   └── page.tsx                       # Fresh graduates form
├── cooperative-training/
│   └── page.tsx                       # Cooperative training form
└── experienced-professionals/
    └── page.tsx                       # Experienced professionals form

src/app/api/careers/
└── route.ts                           # API endpoint for form submission

src/types/
└── global.d.ts                        # Global type declarations
```

## Form Fields by Career Type

### Fresh Graduates
- Personal Information (Name, Email, Phone, etc.)
- Nationality, Country, City
- University/College Name
- Educational Qualification
- Specialization
- Graduation Year
- GPA
- LinkedIn URL (Optional)
- Resume Upload

### Cooperative Training
- All Fresh Graduates fields
- Current Education Level
- Training Period (Start/End dates)
- University Letter (Training Letter) Upload

### Experienced Professionals
- All Fresh Graduates fields
- Years of Experience
- Job Title/Specialization
- Graduation Year (instead of Current Education Level)

## API Endpoint

**POST** `/api/careers`

### Request
- Content-Type: `multipart/form-data`
- Includes all form fields and file uploads

### Response
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "applicationId": "APP-1234567890-abc123def"
}
```

## Dependencies

The implementation uses the following external libraries (already included in the project):
- Bootstrap 5.3.3
- Font Awesome 6.5.1
- AOS (Animate On Scroll)
- Google reCAPTCHA

## CSS Classes Used

All styling is handled by the existing CSS files:
- `/assets/css/styles.css` - Main styles
- `/assets/css/en.css` - English-specific styles
- `/assets/css/ar.css` - Arabic-specific styles

## Browser Support

- Modern browsers with ES6+ support
- File upload with drag-and-drop support
- Custom dropdown functionality

## Notes

1. The API endpoint currently logs the form data to the console. In production, you would:
   - Save files to a cloud storage service
   - Send data to your backend API
   - Send confirmation emails
   - Log applications for HR review

2. The country/city API integration includes fallback options in case the API is unavailable.

3. All forms include proper validation for required fields and file types.

4. The implementation is fully responsive and works on mobile devices.

5. All existing CSS and styling from the original HTML files is preserved. 