'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCountryCity } from '@/lib/hooks/useCountryCity';
import { useFreshGraduatesContent } from '@/lib/hooks/useFreshGraduatesContent';
import { CustomDropdown } from '@/components/CustomDropdown';
import { api } from '@/lib/api-config';
import { getTranslations } from '@/lib/translations';
import SEOHead from '@/components/SEOHead';
import { sanitizeAndFixImagePaths } from '@/lib/sanitize';

// TypeScript declarations for reCAPTCHA
declare global {
  interface Window {
    grecaptcha: {
      render: (elementId: string, options: RecaptchaOptions) => number;
      getResponse: (widgetId?: number) => string;
      reset: (widgetId?: number) => void;
    };
  }
}

interface RecaptchaOptions {
  sitekey: string;
  theme?: 'light' | 'dark';
  size?: 'normal' | 'compact' | 'invisible';
}

interface FreshGraduatesPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function FreshGraduatesPage({ params }: FreshGraduatesPageProps) {
  const { locale } = React.use(params);
  const formRef = useRef<HTMLFormElement>(null);
  const errorMessageRef = useRef<HTMLDivElement>(null);
  const recaptchaRef = useRef<HTMLDivElement>(null);
  
  // Translations
  const t = getTranslations(locale);
  
  // Country/City API hook
  const { countries, cities, loading, loadCities, resetCities } = useCountryCity();
  
  // Fresh Graduates Content API hook
  const { data: freshGraduatesData, loading: contentLoading, error: contentError } = useFreshGraduatesContent(locale);


  
  // Form state for dropdowns
  const [nationality, setNationality] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  // Load reCAPTCHA script and initialize
  useEffect(() => {
    // Check if reCAPTCHA is already loaded
    if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.render === 'function') {
      setRecaptchaLoaded(true);
      return;
    }

    // Check if script is already being loaded
    const existingScript = document.querySelector('script[src*="recaptcha"]');
    if (existingScript) {
      const checkGrecaptcha = () => {
        if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
          setRecaptchaLoaded(true);
        } else {
          setTimeout(checkGrecaptcha, 100);
        }
      };
      checkGrecaptcha();
      return;
    }

    // Load reCAPTCHA script (using the same approach as original HTML)
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      setRecaptchaLoaded(true);
    };

    script.onerror = () => {
              console.error(t.failedToLoad);
      // Continue without reCAPTCHA
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    // Initialize AOS
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init();
    }
  }, []);

  // Initialize form handling after content is loaded and form is rendered
  useEffect(() => {
    if (!contentLoading && freshGraduatesData) {
      // Small delay to ensure DOM is fully rendered
      const timer = setTimeout(() => {
        initializeFormHandling();
        
        // Re-initialize reCAPTCHA if it's loaded but not rendered
        if (recaptchaLoaded && typeof window !== 'undefined' && window.grecaptcha) {
          const recaptchaContainer = document.getElementById('g-recaptcha');
          if (recaptchaContainer && !recaptchaContainer.hasChildNodes()) {
            try {
              window.grecaptcha.render('g-recaptcha', {
                sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LesznQrAAAAAEz2ldSokrAFblqIp8e-_MEmrO9f' // FIXED from Outstanding Issues Report - moved to env var
              });
            } catch (error) {
              console.log('reCAPTCHA already rendered or error:', error);
            }
          }
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [contentLoading, freshGraduatesData, recaptchaLoaded]);

  // Handle country change
  useEffect(() => {
    if (country) {
      loadCities(country);
    } else {
      resetCities();
      setCity('');
    }
  }, [country, loadCities, resetCities]);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ensure hidden inputs are updated with current state values before validation
    updateHiddenInputs();
    
    if (!validateForm()) {
      return;
    }

    // Get reCAPTCHA response (matching original HTML logic)
    if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
      const captchaResponse = window.grecaptcha.getResponse();
      if (captchaResponse.length === 0) {
        // Show error message for missing reCAPTCHA
        if (errorMessageRef.current) {
          errorMessageRef.current.style.display = 'block';
          const span = errorMessageRef.current.querySelector('span');
          if (span) span.textContent = t.pleaseConfirmNotRobot;
          errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
    }

    const submitBtn = formRef.current?.querySelector('#submitBtn') as HTMLButtonElement;
    const originalText = submitBtn?.querySelector('span')?.textContent;
    
    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtn.querySelector('span')) {
          submitBtn.querySelector('span')!.textContent = t.submitting;
        }
      }

      const formData = new FormData();
      
      // Add text fields with correct field names matching the original HTML
      formData.append("ApplyFor", "Fresh Graduates");
      formData.append("FirstName", (document.getElementById('fullName') as HTMLInputElement)?.value || "");
      formData.append("MiddleName", (document.getElementById('middleName') as HTMLInputElement)?.value || "");
      formData.append("LastName", (document.getElementById('lastName') as HTMLInputElement)?.value || "");
      formData.append("EmailAddress", (document.getElementById('email') as HTMLInputElement)?.value || "");
      formData.append("MobileNumber", (document.getElementById('phone') as HTMLInputElement)?.value || "");
      formData.append("Nationality", (document.getElementById('nationality') as HTMLInputElement)?.value || "");
      formData.append("City", (document.getElementById('city') as HTMLInputElement)?.value || "");
      formData.append("CountryOfResidence", (document.getElementById('country') as HTMLInputElement)?.value || "");
      formData.append("DateOfBirth", (document.getElementById('dateOfBirth') as HTMLInputElement)?.value || "");
      formData.append("University_CollegeName", (document.getElementById('universityName') as HTMLInputElement)?.value || "");
      formData.append("AcademicQualification", (document.getElementById('educationQualification') as HTMLInputElement)?.value || "");
      formData.append("Major_Specialization", (document.getElementById('specialization') as HTMLInputElement)?.value || "");
      formData.append("GraduationYear", (document.getElementById('graduationYear') as HTMLInputElement)?.value || "");
      formData.append("GPA", (document.getElementById('gpa') as HTMLInputElement)?.value || "");
      formData.append("LinkedInLink", (document.getElementById('linkedinLink') as HTMLInputElement)?.value || "");
      formData.append("CurrentAcademicLevel", ""); // Not in this form
      formData.append("TrainingAvailabilityPeriod", ""); // Not in this form
      formData.append("JobTitle_Specialization", ""); // Not in this form
      formData.append("YearsOfExperience", ""); // Not in this form

      // Add files
      const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
      if (cvFile) formData.append("CV", cvFile);

      // Add captcha token
      formData.append("CaptchaToken", typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function' ? window.grecaptcha.getResponse() : '');

      // Submit form using API
      const response = await api.submitCareerApplication(formData);

      if (!response.ok) {
        if (response.status === 400) {
          throw new Error('bad_request');
        } else if (response.status === 500) {
          throw new Error('server_error');
        }
        throw new Error('unknown_error');
      }

      const data = await response.json();

      if (data && typeof data === 'object' && 'status' in data && data.status === true) {
        // Show success modal
        const modal = new (window as { bootstrap: { Modal: new (element: HTMLElement) => { show: () => void } } }).bootstrap.Modal(document.getElementById('thankYouModal')!);
        modal.show();
        
        // Reset form
        formRef.current?.reset();
        setNationality('');
        setCountry('');
        setCity('');
        resetFileUpload();
        
        // Reset reCAPTCHA
        if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.reset === 'function') {
          window.grecaptcha.reset();
        }
      } else {
        throw new Error((response as { message?: string })?.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      
      // Show error message with appropriate text based on error type
      if (errorMessageRef.current) {
        errorMessageRef.current.style.display = 'block';
        const errorSpan = errorMessageRef.current.querySelector('span');
        if (errorSpan) {
          let errorText = t.unableToProcessRequest;
          if (error instanceof Error) {
            if (error.message === 'bad_request') {
              errorText = t.pleaseCheckDataAndTryAgain;
            } else if (error.message === 'server_error') {
              errorText = t.serverErrorTryAgainLater;
            }
          }
          errorSpan.textContent = errorText;
        }
        errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } finally {
      // Reset submit button
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.querySelector('span')) {
          submitBtn.querySelector('span')!.textContent = originalText || t.submit;
        }
      }
    }
  };

  const initializeFormHandling = () => {
    // File upload handling
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('cv') as HTMLInputElement;
    const uploadContent = fileUploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = fileUploadArea?.querySelector('.file-info') as HTMLElement;
    const fileName = fileUploadArea?.querySelector('.file-name') as HTMLElement;
    const removeFileBtn = fileUploadArea?.querySelector('.remove-file') as HTMLElement;

    if (fileUploadArea && fileInput && uploadContent && fileInfo && fileName && removeFileBtn) {
      // Drag and drop functionality
      fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
      });

      fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
      });

      fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          handleFileSelection(files[0]);
        }
      });

      // File input change
      fileInput.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        if (target.files && target.files.length > 0) {
          handleFileSelection(target.files[0]);
        }
      });

      // Remove file
      removeFileBtn.addEventListener('click', () => {
        removeFile();
      });
    }

    // Real-time validation
    const form = formRef.current;
    if (form) {
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', () => {
          validateField(input as HTMLInputElement);
        });
      });
    }
  };

  const updateHiddenInputs = () => {
    // Ensure hidden inputs are updated with current state values
    const nationalityInput = document.getElementById('nationality') as HTMLInputElement;
    const countryInput = document.getElementById('country') as HTMLInputElement;
    const cityInput = document.getElementById('city') as HTMLInputElement;
    
    if (nationalityInput) nationalityInput.value = nationality;
    if (countryInput) countryInput.value = country;
    if (cityInput) cityInput.value = city;
  };

  const validateForm = () => {
    const form = document.getElementById('jobForm') as HTMLFormElement;
    if (!form) return false;

    // Immediately show all validation errors
    showAllValidationErrors();

    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!validateField(field as HTMLInputElement)) {
        isValid = false;
      }
    });

    // Validate file uploads
    const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
    
    if (!cvFile) {
      showFieldError(document.getElementById('cv') as HTMLInputElement, t.pleaseUploadResume);
      isValid = false;
    }

    // Validate terms and conditions
    const termsCheckbox = document.getElementById('hasAccount') as HTMLInputElement;
    if (termsCheckbox && !termsCheckbox.checked) {
      if (errorMessageRef.current) {
        errorMessageRef.current.style.display = 'block';
        const span = errorMessageRef.current.querySelector('span');
        if (span) span.textContent = t.termsRequired;
        errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      isValid = false;
    }

    return isValid;
  };

  const validateField = (field: HTMLInputElement) => {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    
    // Clear previous error
    clearFieldError(field);
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
      // Map field names to translation keys
      let errorMessage = '';
      switch (fieldName) {
        case 'fullName':
          errorMessage = t.pleaseEnterFirstName;
          break;
        case 'middleName':
          errorMessage = t.pleaseEnterMiddleName;
          break;
        case 'lastName':
          errorMessage = t.pleaseEnterLastName;
          break;
        case 'email':
          errorMessage = t.pleaseEnterValidEmail;
          break;
        case 'phone':
          errorMessage = t.pleaseEnterValidPhone;
          break;
        case 'dateOfBirth':
          errorMessage = t.pleaseEnterDateOfBirth;
          break;
        case 'universityName':
          errorMessage = t.pleaseEnterUniversityName;
          break;
        case 'educationQualification':
          errorMessage = t.pleaseEnterQualification;
          break;
        case 'specialization':
          errorMessage = t.pleaseEnterSpecialization;
          break;
        case 'graduationYear':
          errorMessage = t.pleaseEnterGraduationYear;
          break;
        case 'gpa':
          errorMessage = t.pleaseEnterGPA;
          break;
        case 'cv':
          errorMessage = t.pleaseUploadResume;
          break;
        default:
          errorMessage = t.pleaseEnterFirstName; // fallback
      }
      showFieldError(field, errorMessage);
      return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showFieldError(field, t.pleaseEnterValidEmail);
        return false;
      }
    }
    
    // Phone validation
    if (fieldName === 'phone' && value) {
      if (value.length !== 10 || !/^\d+$/.test(value)) {
        showFieldError(field, t.pleaseEnterValidPhone);
        return false;
      }
    }
    
    return true;
  };

  const showFieldError = (field: HTMLInputElement, message: string) => {
    field.classList.add('is-invalid');
    const errorElement = field.parentElement?.querySelector('.invalid-feedback');
    if (errorElement) {
      errorElement.textContent = message;
      (errorElement as HTMLElement).style.display = 'block';
    }
  };

  const clearFieldError = (field: HTMLInputElement) => {
    field.classList.remove('is-invalid');
    const errorElement = field.parentElement?.querySelector('.invalid-feedback');
    if (errorElement) {
      (errorElement as HTMLElement).style.display = 'none';
    }
  };

  const handleFileSelection = (file: File) => {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const uploadContent = fileUploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = fileUploadArea?.querySelector('.file-info') as HTMLElement;
    const fileName = fileUploadArea?.querySelector('.file-name') as HTMLElement;
    const fileInput = document.getElementById('cv') as HTMLInputElement;

          if (isValidFileType(file)) {
        if (uploadContent) uploadContent.style.display = 'none';
        if (fileInfo) fileInfo.style.display = 'block';
        if (fileName) fileName.textContent = file.name;
        if (fileUploadArea) fileUploadArea.classList.add('has-file');
        // Create a new FileList with the selected file
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        if (fileInput) fileInput.files = dataTransfer.files;
      } else {
      showFileError(t.pleaseSelectValidFileType);
      if (fileInput) fileInput.value = '';
    }
  };

  const removeFile = () => {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const uploadContent = fileUploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = fileUploadArea?.querySelector('.file-info') as HTMLElement;
    const fileInput = document.getElementById('cv') as HTMLInputElement;

    if (uploadContent) uploadContent.style.display = 'block';
    if (fileInfo) fileInfo.style.display = 'none';
    if (fileInput) fileInput.value = '';
    if (fileUploadArea) fileUploadArea.classList.remove('has-file');
  };

  const resetFileUpload = () => {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const uploadContent = fileUploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = fileUploadArea?.querySelector('.file-info') as HTMLElement;
    const fileInput = document.getElementById('cv') as HTMLInputElement;

    if (uploadContent) uploadContent.style.display = 'block';
    if (fileInfo) fileInfo.style.display = 'none';
    if (fileInput) fileInput.value = '';
    if (fileUploadArea) fileUploadArea.classList.remove('has-file');
  };

  const isValidFileType = (file: File) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    return allowedTypes.includes(file.type);
  };

  const showFileError = (message: string) => {
    if (errorMessageRef.current) {
      errorMessageRef.current.style.display = 'block';
      const span = errorMessageRef.current.querySelector('span');
      if (span) span.textContent = message;
      errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const showAllValidationErrors = () => {
    // Show errors for all required fields immediately
    const requiredFields = [
      { id: 'fullName', message: t.pleaseEnterFirstName },
      { id: 'middleName', message: t.pleaseEnterMiddleName },
      { id: 'lastName', message: t.pleaseEnterLastName },
      { id: 'email', message: t.pleaseEnterValidEmail },
      { id: 'phone', message: t.pleaseEnterValidPhone },
      { id: 'dateOfBirth', message: t.pleaseEnterDateOfBirth },
      { id: 'universityName', message: t.pleaseEnterUniversityName },
      { id: 'educationQualification', message: t.pleaseEnterQualification },
      { id: 'specialization', message: t.pleaseEnterSpecialization },
      { id: 'graduationYear', message: t.pleaseEnterGraduationYear },
      { id: 'gpa', message: t.pleaseEnterGPA }
    ];

    // Validate dropdown fields
    const nationalityValue = (document.getElementById('nationality') as HTMLInputElement)?.value || "";
    const countryValue = (document.getElementById('country') as HTMLInputElement)?.value || "";
    const cityValue = (document.getElementById('city') as HTMLInputElement)?.value || "";
    
    if (!nationalityValue) {
      const nationalityElement = document.getElementById('nationality');
      if (nationalityElement) {
        showFieldError(nationalityElement as HTMLInputElement, t.pleaseSelectNationality);
      }
    }
    if (!countryValue) {
      const countryElement = document.getElementById('country');
      if (countryElement) {
        showFieldError(countryElement as HTMLInputElement, t.pleaseSelectCountry);
      }
    }
    if (!cityValue) {
      const cityElement = document.getElementById('city');
      if (cityElement) {
        showFieldError(cityElement as HTMLInputElement, t.pleaseSelectCity);
      }
    }

    // Show errors for all empty required fields
    requiredFields.forEach(field => {
      const element = document.getElementById(field.id);
      if (element) {
        const isValueEmpty = !(element as HTMLInputElement).value.trim();
        
        if (isValueEmpty) {
          showFieldError(element as HTMLInputElement, field.message);
        }
      }
    });

    // Show file upload errors immediately
    const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
    
    if (!cvFile) {
      const cvInput = document.getElementById('cv');
      if (cvInput) {
        showFieldError(cvInput as HTMLInputElement, t.pleaseUploadResume);
      }
    }
  };

  // Helper function to get display label
  const getDisplayLabel = (originalLabel: string): string => {
    if (!freshGraduatesData?.staticLabels) return originalLabel;
    const label = freshGraduatesData.staticLabels.find(l => l.originalLabel === originalLabel);
    return label?.displayLabel || originalLabel;
  };

  // Helper function to fix image paths in HTML content
  const fixImagePaths = (htmlContent: string): string => {
    return htmlContent.replace(/src="\.\.\/assets\/img\//g, 'src="/assets/img/');
  };





  // Show loading state while content is being fetched
  if (contentLoading || !freshGraduatesData) {
  return (
    <>
      {freshGraduatesData?.seoInfo && (
        <SEOHead 
          seoInfo={freshGraduatesData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/fresh-graduates`}
        />
      )}
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingFreshGraduatesContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }



  return (
    <>
      {freshGraduatesData?.seoInfo && (
        <SEOHead 
          seoInfo={freshGraduatesData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/fresh-graduates`}
        />
      )}
      {/* Inner Banner */}
      <section className="career-inner-section">
        <div className="container-fluid px-7">
          <div className="contact-section" style={{backgroundImage: `url('${freshGraduatesData?.image || '/assets/img/careers/bg3.png'}')`}}>
            <div className="contact-text text-white" data-aos="fade-left">
              <h1 className="mb-4">{freshGraduatesData?.title || 'Fresh Graduates'}</h1>
              <h2>{freshGraduatesData?.subTitle || 'Develop your career with us.'}</h2>
              {freshGraduatesData?.description ? (
                <div dangerouslySetInnerHTML={{ __html: sanitizeAndFixImagePaths(freshGraduatesData.description) }} />
              ) : (
                <p>
                  We are always seeking talents and expertise that make a difference. At specialized by stc, we offer you the opportunity to be part of teams that lead the transformation in the world of specialized communications. If you are a recent graduate, we provide an innovative work environment that supports your ambitions and helps you develop your skills, while offering real opportunities for growth and professional advancement.
                </p>
              )}
            </div>
            <div className="form-box" data-aos="fade-up">
              <form ref={formRef} id="jobForm" onSubmit={handleSubmit}>
                <div className="row mb-3">
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="fullName">{getDisplayLabel('First Name')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="fullName" 
                        name="fullName"
                        placeholder={getDisplayLabel('Enter your first name')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterFirstName}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="middleName">{getDisplayLabel('Middle Name')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="middleName" 
                        name="middleName"
                        placeholder={getDisplayLabel('Enter your middle name')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterMiddleName}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="lastName">{getDisplayLabel('Last Name')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="lastName" 
                        name="lastName"
                        placeholder={getDisplayLabel('Enter your last name')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterLastName}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="email">{getDisplayLabel('Email Address')}</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        id="email" 
                        name="email"
                        placeholder={getDisplayLabel('Enter your email')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterValidEmail}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="phone">{getDisplayLabel('Mobile Number')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="phone" 
                        name="phone"
                        maxLength={10} 
                        placeholder={getDisplayLabel('Enter your phone number')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterValidPhone}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <CustomDropdown
                        id="nationality"
                        label={getDisplayLabel('Nationality')}
                        placeholder={getDisplayLabel('Select nationality')}
                        options={countries}
                        value={nationality}
                        onChange={setNationality}
                        required
                        loading={loading}
                      />
                      <div className="invalid-feedback">{t.pleaseSelectNationality}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="dateOfBirth">{getDisplayLabel('Date of Birth')}</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        id="dateOfBirth" 
                        name="dateOfBirth"
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterDateOfBirth}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <CustomDropdown
                        id="country"
                        label={getDisplayLabel('Country of Residence')}
                        placeholder={getDisplayLabel('Select country')}
                        options={countries}
                        value={country}
                        onChange={setCountry}
                        required
                        loading={loading}
                      />
                      <div className="invalid-feedback">{t.pleaseSelectCountry}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <CustomDropdown
                        id="city"
                        label={getDisplayLabel('City')}
                        placeholder={getDisplayLabel('Select city')}
                        options={cities}
                        value={city}
                        onChange={setCity}
                        required
                        disabled={!country}
                        loading={loading}
                      />
                      <div className="invalid-feedback">{t.pleaseSelectCity}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="universityName">{getDisplayLabel('University / College Name')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="universityName" 
                        name="universityName"
                        placeholder={getDisplayLabel('Please enter university name')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterUniversityName}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="educationQualification">{getDisplayLabel('Educational Qualification')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="educationQualification" 
                        name="educationQualification"
                        placeholder={getDisplayLabel('Please enter your qualification')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterQualification}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="specialization">{getDisplayLabel('Specialization')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="specialization" 
                        name="specialization"
                        placeholder={getDisplayLabel('Please enter your specialization')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterSpecialization}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="graduationYear">{getDisplayLabel('Graduation Year')}</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="graduationYear" 
                        name="graduationYear"
                        placeholder={getDisplayLabel('Please enter your graduation year')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterGraduationYear}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group gpa-input">
                      <label htmlFor="gpa">{getDisplayLabel('GPA')}</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="gpa" 
                        name="gpa"
                        placeholder={getDisplayLabel('Please enter your GPA')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="floating-select">
                        <select className="form-select" id="gpaSelection">
                          {freshGraduatesData?.gpa?.map((option, index) => (
                            <option key={index} value={index + 1}>{option}</option>
                          )) || (
                            <>
                              <option value="1">From 5</option>
                              <option value="2">From 4</option>
                            </>
                          )}
                        </select>
                      </div>
                      <div className="invalid-feedback">{t.pleaseEnterGPA}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group linkedin-input">
                      <label htmlFor="linkedinLink">
                        {getDisplayLabel('LinkedIn URL')} <span>{t.optional}</span>
                      </label>
                      <input type="text" className="form-control" id="linkedinLink" name="linkedinLink" placeholder={t.linkedinUrl} />
                      <div className="invalid-feedback">{t.pleaseEnterValidLinkedInUrl}</div>
                      <div className="floating-icon">
                        <i className="fa-brands fa-linkedin"></i>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="cv">{getDisplayLabel('Upload Resume')} <span className="required"> *{t.required}</span></label>
                      <div className="custom-file-upload" id="fileUploadArea">
                        <input type="file" className="file-input" id="cv" accept=".pdf,.doc,.docx" />
                        <div className="upload-content">
                          <div className="upload-icon">
                            <i className="fas fa-cloud-upload-alt"></i>
                          </div>
                          <p className="upload-text">{getDisplayLabel('Drag your file here or upload it in PDF or DOC format')}</p>
                        </div>
                        <div className="file-info" id="fileInfo" style={{display: 'none'}}>
                          <div className="file-details">
                            <i className="fas fa-file-alt"></i>
                            <span className="file-name" id="fileName"></span>
                            <button type="button" className="remove-file" id="removeFile">
                              <i className="fas fa-times"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="invalid-feedback">{t.pleaseUploadResume}</div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="hasAccount" required />
                      <label className="form-check-label" htmlFor="hasAccount">
                        {getDisplayLabel('Agree to')} <Link href={freshGraduatesData?.termsConditionLink || `/${locale}/terms-and-conditions`}>{getDisplayLabel('terms and conditions')}</Link>
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div id="g-recaptcha" className="g-recaptcha" data-sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LesznQrAAAAAEz2ldSokrAFblqIp8e-_MEmrO9f'}></div>
                  </div>
                </div>
                
                <div className="row mt-5">
                  <div className="col-12 d-flex justify-content-end">
                    <button type="submit" className="btn-default-red" id="submitBtn">
                      <span>{getDisplayLabel('Submit')}</span>
                    </button>
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col-12">
                    <div className="alert alert-danger" ref={errorMessageRef} style={{display: 'none'}}>
                      <i className="fas fa-exclamation-circle me-2"></i>
                      <span>{t.unableToProcessRequest}</span>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Thank You Modal */}
      <div className="modal fade" id="thankYouModal" tabIndex={-1} aria-labelledby="thankYouModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <i className="fas fa-check-circle text-success mb-3"></i>
              <p>{t.messageSentSuccessfully}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 