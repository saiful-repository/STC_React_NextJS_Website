'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useCountryCity } from '@/lib/hooks/useCountryCity';
import { useExperiencedProfessionalsContent } from '@/lib/hooks/useExperiencedProfessionalsContent';
import { CustomDropdown } from '@/components/CustomDropdown';
import { api } from '@/lib/api-config';
import { getTranslations } from '@/lib/translations';
import SEOHead from '@/components/SEOHead';
import { sanitizeHTML } from '@/lib/sanitize';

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

interface ExperiencedProfessionalsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function ExperiencedProfessionalsPage({ params }: ExperiencedProfessionalsPageProps) {
  const { locale } = React.use(params);
  const formRef = useRef<HTMLFormElement>(null);
  const errorMessageRef = useRef<HTMLDivElement>(null);
  
  // Translations
  const t = getTranslations(locale);
  
  // Country/City API hook
  const { countries, cities, loading, loadCities, resetCities } = useCountryCity();
  
  // Experienced Professionals Content API hook
  const { data: experiencedProfessionalsData, loading: contentLoading, error: contentError } = useExperiencedProfessionalsContent(locale);
  
  // Form state for dropdowns
  const [nationality, setNationality] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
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

  // Initialize form handling after content is loaded and form is rendered
  useEffect(() => {
    if (!contentLoading && experiencedProfessionalsData) {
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
  }, [contentLoading, experiencedProfessionalsData, recaptchaLoaded]);

  useEffect(() => {
    // Initialize AOS
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init();
    }
  }, []);

  // Handle country change
  useEffect(() => {
    if (country) {
      loadCities(country);
    } else {
      resetCities();
      setCity('');
    }
  }, [country, loadCities, resetCities]);

  // Helper function to get display label - use API data if available, otherwise use translations
  const getDisplayLabel = (originalLabel: string): string => {
    if (experiencedProfessionalsData?.staticLabels) {
      const label = experiencedProfessionalsData.staticLabels.find(
        (label) => label.originalLabel === originalLabel
      );
      if (label) {
        return label.displayLabel;
      }
    }
    
    // Fallback to translations or original label
    switch (originalLabel) {
      case 'First Name':
        return t.firstName;
      case 'Middle Name':
        return t.firstName; // Using firstName as fallback
      case 'Last Name':
        return t.firstName; // Using firstName as fallback
      case 'Email Address':
        return t.emailAddress;
      case 'Mobile Number':
        return t.phoneNumber;
      case 'Nationality':
        return t.firstName; // Using firstName as fallback
      case 'Date of Birth':
        return t.firstName; // Using firstName as fallback
      case 'Country of Residence':
        return t.firstName; // Using firstName as fallback
      case 'City':
        return t.city;
      case 'Years of Experience':
        return t.firstName; // Using firstName as fallback
      case 'Job Title':
        return t.firstName; // Using firstName as fallback
      case 'LinkedIn URL':
        return t.firstName; // Using firstName as fallback
      case 'Upload Resume':
        return t.firstName; // Using firstName as fallback
      case 'Agree to':
        return t.firstName; // Using firstName as fallback
      case 'terms and conditions':
        return t.firstName; // Using firstName as fallback
      case 'Submit':
        return t.submit;
      default:
        return originalLabel;
    }
  };

  const updateHiddenInputs = () => {
    // Ensure hidden inputs are updated with current state values
    const nationalityInput = document.getElementById('nationality') as HTMLInputElement;
    const countryInput = document.getElementById('country') as HTMLInputElement;
    const cityInput = document.getElementById('city') as HTMLInputElement;
    const yearsOfExperienceInput = document.getElementById('yearsOfExperience') as HTMLInputElement;
    
    if (nationalityInput) nationalityInput.value = nationality;
    if (countryInput) countryInput.value = country;
    if (cityInput) cityInput.value = city;
    if (yearsOfExperienceInput) yearsOfExperienceInput.value = yearsOfExperience;
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // console.log('Form submission started');
    
    // Ensure hidden inputs are updated with current state values before validation
    updateHiddenInputs();
    
    if (!validateForm()) {
      // console.log('Form validation failed');
      return;
    }
    
    // console.log('Form validation passed');

    // Get reCAPTCHA response (matching original HTML logic)
    console.log('Checking reCAPTCHA...');
    if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
      const captchaResponse = window.grecaptcha.getResponse();
      console.log('reCAPTCHA response length:', captchaResponse.length);
      if (captchaResponse.length === 0) {
        console.log('reCAPTCHA validation failed');
        // Show error message for missing reCAPTCHA
        if (errorMessageRef.current) {
          errorMessageRef.current.style.display = 'block';
          const span = errorMessageRef.current.querySelector('span');
          if (span) span.textContent = t.pleaseConfirmNotRobot;
          errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
      console.log('reCAPTCHA validation passed');
    } else {
              console.log(t.failedToLoad);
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
      
      // Add text fields with correct field names
      formData.append("ApplyFor", "Experienced Professionals");
      formData.append("FirstName", (document.getElementById('fullName') as HTMLInputElement)?.value || "");
      formData.append("MiddleName", (document.getElementById('middleName') as HTMLInputElement)?.value || "");
      formData.append("LastName", (document.getElementById('lastName') as HTMLInputElement)?.value || "");
      formData.append("EmailAddress", (document.getElementById('email') as HTMLInputElement)?.value || "");
      formData.append("MobileNumber", (document.getElementById('phone') as HTMLInputElement)?.value || "");
      formData.append("Nationality", nationality || "");
      formData.append("City", city || "");
      formData.append("CountryOfResidence", country || "");
      formData.append("DateOfBirth", (document.getElementById('dateOfBirth') as HTMLInputElement)?.value || "");
      formData.append("Major_Specialization", (document.getElementById('specialization') as HTMLInputElement)?.value || "");
      formData.append("LinkedInLink", (document.getElementById('linkedinLink') as HTMLInputElement)?.value || "");
      formData.append("University_CollegeName", (document.getElementById('universityName') as HTMLInputElement)?.value || "");
      formData.append("AcademicQualification", (document.getElementById('educationQualification') as HTMLInputElement)?.value || "");
      formData.append("GraduationYear", (document.getElementById('graduationYear') as HTMLInputElement)?.value || "");
      formData.append("GPA", (document.getElementById('gpa') as HTMLInputElement)?.value || "");
      formData.append("CurrentAcademicLevel", ""); // Not in this form
      formData.append("TrainingAvailabilityPeriod", ""); // Not in this form
      formData.append("JobTitle_Specialization", (document.getElementById('jobTitle') as HTMLInputElement)?.value || "");
      formData.append("YearsOfExperience", yearsOfExperience || "");

      // Add files
      const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
      if (cvFile) formData.append("CV", cvFile);

      // Add captcha token
      formData.append("CaptchaToken", typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function' ? window.grecaptcha.getResponse() : '');

      // Submit form using API
      // console.log('Submitting form data:', Object.fromEntries(formData.entries()));
      const response = await api.submitCareerApplication(formData);
      // console.log('API response status:', response.status);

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
        setYearsOfExperience('');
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
    initializeFileUploads();
  };

  const validateForm = () => {
    // console.log('Starting form validation...');
    const form = document.getElementById('jobForm') as HTMLFormElement;
    if (!form) {
      // console.log('Form not found');
      return false;
    }

    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!validateField(field as HTMLInputElement)) {
        isValid = false;
      }
    });

    // Validate file uploads
    const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
    // console.log('CV file:', cvFile);
    
    if (!cvFile) {
      // console.log('CV file validation failed');
      showFieldError(document.getElementById('cv') as HTMLInputElement, t.pleaseUploadResume);
      isValid = false;
    }

    // Validate terms and conditions
    const termsCheckbox = document.getElementById('hasAccount') as HTMLInputElement;
    console.log('Terms checkbox:', termsCheckbox?.checked);
    if (termsCheckbox && !termsCheckbox.checked) {
      // console.log('Terms and conditions validation failed');
      if (errorMessageRef.current) {
        errorMessageRef.current.style.display = 'block';
        const span = errorMessageRef.current.querySelector('span');
        if (span) span.textContent = t.termsRequired;
        errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      isValid = false;
    }

    console.log('Form validation result:', isValid);
    return isValid;
  };

  const validateField = (field: HTMLInputElement) => {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    
    // Clear previous error
    clearFieldError(field);
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
      showFieldError(field, t.pleaseEnterFirstName); // Using firstName as fallback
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

  const clearFieldError = (field: HTMLInputElement) => {
    field.classList.remove('is-invalid');
    const errorElement = field.parentElement?.querySelector('.invalid-feedback');
    if (errorElement) {
      (errorElement as HTMLElement).style.display = 'none';
    }
  };

  const showFieldError = (field: HTMLInputElement, message: string) => {
    field.classList.add('is-invalid');
    const errorElement = field.parentElement?.querySelector('.invalid-feedback');
    if (errorElement) {
      errorElement.textContent = message;
      (errorElement as HTMLElement).style.display = 'block';
    }
  };

  const initializeFileUploads = () => {
    const uploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('cv') as HTMLInputElement;
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');
    const removeFile = document.getElementById('removeFile');

    if (uploadArea && fileInput) {
      // Drag and drop
      uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
      });

      uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
      });

      uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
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
      if (removeFile) {
        removeFile.addEventListener('click', removeFileHandler);
      }
    }
  };

  const handleFileSelection = (file: File) => {
    if (!isValidFileType(file)) {
      showFileError(t.pleaseSelectValidFileType);
      return;
    }

    const input = document.getElementById('cv') as HTMLInputElement;
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');
    const uploadArea = document.getElementById('fileUploadArea');

    if (input && fileInfo && fileName && uploadArea) {
      // Create a new FileList-like object
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      input.files = dataTransfer.files;

      // Update UI
      fileName.textContent = file.name;
      (fileInfo as HTMLElement).style.display = 'block';
      (uploadArea.querySelector('.upload-content') as HTMLElement)!.style.display = 'none';
    }
  };

  const removeFileHandler = () => {
    const input = document.getElementById('cv') as HTMLInputElement;
    const fileInfo = document.getElementById('fileInfo');
    const uploadArea = document.getElementById('fileUploadArea');

         if (input && fileInfo && uploadArea) {
       input.value = '';
       (fileInfo as HTMLElement).style.display = 'none';
       (uploadArea.querySelector('.upload-content') as HTMLElement)!.style.display = 'block';
     }
  };

  const resetFileUpload = () => {
    removeFileHandler();
  };

  const isValidFileType = (file: File) => {
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const fileName = file.name.toLowerCase();
    return allowedTypes.some(type => fileName.endsWith(type));
  };

  const showFileError = (message: string) => {
    // You can implement a toast or alert here
    alert(message);
  };

  // Show loading state while content is being fetched
  if (contentLoading) {
  return (
    <>
      {experiencedProfessionalsData?.seoInfo && (
        <SEOHead 
          seoInfo={experiencedProfessionalsData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/experienced-professionals`}
        />
      )}
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingExperiencedProfessionalsContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  // Show error state if content failed to load
  if (contentError) {
    return (
      <>
        <PageMetadata pageKey="experienced-professionals" locale={locale} />
        <section className="career-inner-section">
          <div className="container-fluid px-7">
            <div className="contact-section" style={{backgroundImage: 'url("/assets/img/careers/bg1.png")'}}>
              <div className="contact-text text-white text-center">
                <i className="fas fa-exclamation-triangle text-warning mb-3" style={{fontSize: '2rem'}}></i>
                <p>{t.failedToLoad}</p>
                <button className="btn btn-light" onClick={() => window.location.reload()}>
                  {t.tryAgain}
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {experiencedProfessionalsData?.seoInfo && (
        <SEOHead 
          seoInfo={experiencedProfessionalsData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/experienced-professionals`}
        />
      )}
      <section className="career-inner-section">
        <div className="container-fluid px-7">
          <div className="contact-section" style={{backgroundImage: `url("${experiencedProfessionalsData?.image || '/assets/img/careers/bg1.png'}")`}}>
            <div className="contact-text text-white" data-aos="fade-left">
              <h1 className="mb-4">{experiencedProfessionalsData?.title || 'Experienced Professionals'}</h1>
              <h2>{experiencedProfessionalsData?.subTitle || 'Develop your career with us.'}</h2>
              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(experiencedProfessionalsData?.description || 'We are always seeking talents and expertise that make a difference. At specialized by stc, we offer you the opportunity to be part of teams that lead the transformation in the world of specialized communications. If you are an experienced professional, we provide an innovative work environment that supports your growth and helps you develop your skills, while offering real opportunities for advancement and professional development.') }} />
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
                      <CustomDropdown
                        id="yearsOfExperience"
                        label={getDisplayLabel('Years of Experience')}
                        placeholder={getDisplayLabel('Select years of experience')}
                        options={(experiencedProfessionalsData?.yearsOfExperience || []).map(option => ({ name: option }))}
                        value={yearsOfExperience}
                        onChange={setYearsOfExperience}
                        required
                        loading={loading}
                      />
                      <div className="invalid-feedback">{t.pleaseSelectCountry}</div>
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
                      <label htmlFor="educationQualification">Educational Qualification</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="educationQualification" 
                        name="educationQualification" 
                        placeholder="Please enter your qualification" 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterQualification}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="specialization">Specialization</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="specialization" 
                        name="specialization" 
                        placeholder="Please enter your specialization" 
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
                          {experiencedProfessionalsData?.gpa ? (
                            experiencedProfessionalsData.gpa.map((option, index) => (
                              <option key={index} value={option}>{option}</option>
                            ))
                          ) : (
                            <>
                              <option value="From 5">From 5</option>
                              <option value="From 4">From 4</option>
                            </>
                          )}
                        </select>
                      </div>
                      <div className="invalid-feedback">{t.pleaseEnterGPA}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="jobTitle">{getDisplayLabel('Job Title')}</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="jobTitle" 
                        name="jobTitle" 
                        placeholder={getDisplayLabel('Enter your job title')} 
                        required 
                        onBlur={(e) => validateField(e.target)}
                        onChange={(e) => clearFieldError(e.target)}
                      />
                      <div className="invalid-feedback">{t.pleaseEnterJobTitle}</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group linkedin-input">
                      <label htmlFor="linkedinLink">{getDisplayLabel('LinkedIn URL')} <span>{t.optional}</span></label>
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
                        {getDisplayLabel('Agree to')} <Link href={experiencedProfessionalsData?.termsConditionLink || `/${locale}/terms-and-conditions`}>{getDisplayLabel('terms and conditions')}</Link>
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <div id="g-recaptcha" className="g-recaptcha" data-sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LesznQrAAAAAEz2ldSokrAFblqIp8e-_MEmrO9f'}></div>
                    </div>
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