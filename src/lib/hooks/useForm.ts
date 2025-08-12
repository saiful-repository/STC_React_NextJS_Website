import { useState, useCallback } from 'react';

interface FormData {
  [key: string]: string | File | null;
}

interface ValidationErrors {
  [key: string]: string;
}

export const useForm = () => {
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback((field: string, value: string): string => {
    switch (field) {
      case 'fullName':
        return value.trim() ? '' : 'Please enter your First Name';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) ? '' : 'Please enter a valid email address';
      case 'phone':
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(value.replace(/\D/g, '')) ? '' : 'Please enter a valid phone number';
      case 'city':
        return value ? '' : 'Please select a city';
      case 'requestType':
        return value ? '' : 'Please select the required service';
      case 'service':
        return value ? '' : 'Please select the request type';
      case 'subject':
        return value.trim() ? '' : 'Please enter the subject';
      case 'message':
        return value.trim() ? '' : 'Please enter your message';
      default:
        return '';
    }
  }, []);

  const updateField = useCallback((field: string, value: string | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = {};
    
    // Validate required fields
    const requiredFields = ['fullName', 'email', 'phone', 'city', 'requestType', 'service', 'subject', 'message'];
    
    requiredFields.forEach(field => {
      const value = formData[field];
      if (typeof value === 'string') {
        const error = validateField(field, value);
        if (error) {
          newErrors[field] = error;
        }
      } else if (!value) {
        newErrors[field] = `${field} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateField]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      const modal = new (window as { bootstrap: { Modal: new (element: HTMLElement | null) => { show: () => void } } }).bootstrap.Modal(document.getElementById('thankYouModal'));
      modal.show();
      
      // Reset form
      setFormData({});
      setErrors({});
    } catch (error) {
      console.error('Form submission error:', error);
      // Show error message
      const errorMessage = document.getElementById('errorMessage');
      if (errorMessage) {
        errorMessage.style.display = 'block';
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [validateForm]);

  return {
    formData,
    errors,
    isSubmitting,
    updateField,
    handleSubmit,
    validateField,
  };
}; 