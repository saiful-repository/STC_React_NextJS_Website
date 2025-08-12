# ContactForm Component

## Overview

The ContactForm component has been updated to be a shared, reusable component that includes all the validation logic from the original static HTML contact form. It can be used in two modes:

1. **Full ContactForm Section** (default) - Includes contact info sidebar
2. **Form Only** - Just the form without the contact info sidebar

## Features

- Complete form validation matching the original static HTML
- **reCAPTCHA integration (temporarily disabled)**
- Complaint section handling (shows when "Complaint" is selected as request type)
- Account number validation (numbers only)
- Error handling with specific error messages
- **Internal ThankYouModal** - No need for external modal management
- Form reset after successful submission

## Usage

### Basic Usage (Full ContactForm Section)
```tsx
import ContactForm from '@/components/ContactForm';

<ContactForm 
  title="Custom Title"
  subtitle="Custom subtitle"
/>
```

### Form Only (for Contact Us page)
```tsx
import ContactForm from '@/components/ContactForm';

<ContactForm 
  showContactInfo={false}
  className="contact-page-form"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | "With you every step of the way." | Title displayed in the contact info section |
| `subtitle` | string | "Our team is ready to answer..." | Subtitle displayed in the contact info section |
| `showContactInfo` | boolean | true | Whether to show the contact info sidebar |
| `className` | string | "" | Additional CSS classes |

## Form Fields

The form includes the following fields:
- First Name (required)
- Organization / Company Name (required)
- Email Address (required)
- Mobile Number (required)
- City (required, dropdown)
- Required Service (required, dropdown)
- Request Type (required, dropdown)
- Account Number (optional, numbers only)
- Subject (required)
- Your Message (required)
- **reCAPTCHA (temporarily disabled)**

## Validation Logic

- **Complaint Section**: When "Complaint" is selected as request type, a checkbox appears asking if the user is a current client
- **Account Number**: Only enabled when the complaint checkbox is checked, accepts only numbers
- **reCAPTCHA**: Temporarily disabled - validation is bypassed
- **Form Validation**: All required fields must be filled before submission

## API Integration

The form submits to: `https://stc.nexacmstest.com/api/Contact/submit`

The API expects the following data structure:
```json
{
  "fullName": "string",
  "companyName": "string", 
  "email": "string",
  "mobileNumber": "string",
  "city": "string",
  "requiredService": "string",
  "requestType": "string",
  "accountNumber": "string",
  "subject": "string",
  "message": "string",
  "captchaToken": "temporary-disabled"
}
```

## Error Handling

The component handles different types of errors:
- **400 Bad Request**: "Please check the entered data and try again."
- **500 Server Error**: "An error occurred on the server. Please try again later."
- **Other errors**: "We were unable to process your request. Please try again."

## ThankYouModal Integration

The ContactForm component now includes its own internal ThankYouModal:

- **No external modal management required** - The modal is automatically shown after successful form submission
- **Consistent behavior** - All pages using ContactForm will have the same modal experience
- **Simplified usage** - No need to import or manage ThankYouModal separately

## Recent Changes

1. **reCAPTCHA temporarily disabled** - The g-recaptcha element is commented out and validation is bypassed
2. **ThankYouModal centralized** - All ThankYouModal logic is now inside ContactForm component
3. **onSubmitSuccess prop removed** - No longer needed since modal is internal
4. **Simplified usage** - Pages no longer need to manage modal state

## Files Modified

1. `src/components/ContactForm.tsx` - Updated with internal modal and disabled reCAPTCHA
2. `src/app/[locale]/contact/page.tsx` - Updated to use the shared ContactForm component
3. `src/app/[locale]/page.tsx` - Removed external ThankYouModal
4. `src/app/[locale]/about/page.tsx` - Removed external ThankYouModal
5. `src/app/[locale]/news/page.tsx` - Removed external ThankYouModal
6. `src/app/[locale]/blog/page.tsx` - Removed external ThankYouModal
7. `src/app/[locale]/industries/page.tsx` - Removed external ThankYouModal
8. `src/app/layout.tsx` - Added reCAPTCHA script (for future use)

## Backward Compatibility

The component maintains backward compatibility with existing usage. All existing pages using `<ContactForm />` will continue to work without changes, and the modal experience is now consistent across all pages. 