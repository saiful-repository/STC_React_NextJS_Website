'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCountryCity } from '@/lib/hooks/useCountryCity';
import { useCooperativeTrainingContent } from '@/lib/hooks/useCooperativeTrainingContent';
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

interface CooperativeTrainingPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function CooperativeTrainingPage({ params }: CooperativeTrainingPageProps) {
  const { locale } = React.use(params);
  const formRef = useRef<HTMLFormElement>(null);
  const errorMessageRef = useRef<HTMLDivElement>(null);
  
  // Translations
  const t = getTranslations(locale);
  
  // Country/City API hook
  const { countries, cities, loading, loadCities, resetCities } = useCountryCity();
  
  // Cooperative Training Content API hook
  const { data: cooperativeTrainingData, loading: contentLoading, error: contentError } = useCooperativeTrainingContent(locale);
  
  // Form state for dropdowns
  const [nationality, setNationality] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  // Helper function to get display label - use API data if available, otherwise use translations
  const getDisplayLabel = (originalLabel: string): string => {
    // First try to get from API static labels
    if (cooperativeTrainingData?.staticLabels) {
      const label = cooperativeTrainingData.staticLabels.find(l => l.originalLabel === originalLabel);
      if (label?.displayLabel) {
        return label.displayLabel;
      }
    }
    
    // Fallback to translation system
    switch (originalLabel) {
      case 'First Name':
        return t.firstName;
      case 'Middle Name':
        return t.middleName;
      case 'Last Name':
        return t.lastName;
      case 'Email Address':
        return t.emailAddress;
      case 'Mobile Number':
        return t.mobileNumber;
      case 'Nationality':
        return t.nationality;
      case 'Date of Birth':
        return t.dateOfBirth;
      case 'Country of Residence':
        return t.countryOfResidence;
      case 'City':
        return t.city;
      case 'University / College Name':
        return t.universityCollegeName;
      case 'Educational Qualification':
        return t.educationalQualification;
      case 'Specialization':
        return t.specialization;
      case 'Current Education Level':
        return t.currentEducationLevel;
      case 'GPA':
        return t.gpa;
      case 'Training Period':
        return t.trainingPeriod;
      case 'Upload Resume':
        return t.uploadResume;
      case 'University Letter (Training Letter)':
        return t.universityLetter;
      case 'LinkedIn URL':
        return t.linkedinUrl;
      case 'Agree to':
        return t.agreeTo;
      case 'terms and conditions':
        return t.termsAndConditions;
      case 'Submit':
        return t.submit;
      default:
        return originalLabel;
    }
  };

  // Helper function to fix image paths in HTML content
  const fixImagePaths = (htmlContent: string): string => {
    return htmlContent.replace(/src="\.\.\/assets\/img\//g, 'src="/assets/img/');
  };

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
    if (!contentLoading && cooperativeTrainingData) {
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
  }, [contentLoading, cooperativeTrainingData, recaptchaLoaded]);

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
      formData.append("ApplyFor", "Cooperative Training");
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
      formData.append("CurrentAcademicLevel", (document.getElementById('educationLevel') as HTMLInputElement)?.value || "");
      formData.append("GPA", (document.getElementById('gpa') as HTMLInputElement)?.value || "");
      formData.append("TrainingAvailabilityPeriod", getTrainingPeriod());
      formData.append("LinkedInLink", (document.getElementById('jobTitle') as HTMLInputElement)?.value || "");

      // Add files
      const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
      const uniLetterFile = (document.getElementById('letter') as HTMLInputElement)?.files?.[0];
      if (cvFile) formData.append("CV", cvFile);
      if (uniLetterFile) formData.append("UniversityLetter", uniLetterFile);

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
        resetFileUploads();
        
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

  const getTrainingPeriod = () => {
    const startDate = (document.getElementById('startDate') as HTMLInputElement)?.value;
    const endDate = (document.getElementById('endDate') as HTMLInputElement)?.value;
    if (startDate && endDate) {
      return `${startDate} to ${endDate}`;
    }
    return "";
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

  const initializeFormHandling = () => {
    // File upload handling
    initializeFileUploads();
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
    const letterFile = (document.getElementById('letter') as HTMLInputElement)?.files?.[0];
    
    if (!cvFile) {
      showFieldError(document.getElementById('cv') as HTMLInputElement, 'Please upload your resume');
      isValid = false;
    }
    
    if (!letterFile) {
      showFieldError(document.getElementById('letter') as HTMLInputElement, 'Please upload your training letter');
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
        case 'educationLevel':
          errorMessage = t.pleaseEnterEducationLevel;
          break;
        case 'gpa':
          errorMessage = t.pleaseEnterGPA;
          break;
        case 'startDate':
          errorMessage = t.pleaseEnterTrainingStartDate;
          break;
        case 'endDate':
          errorMessage = t.pleaseEnterTrainingEndDate;
          break;
        case 'cv':
          errorMessage = t.pleaseUploadResume;
          break;
        case 'letter':
          errorMessage = t.pleaseUploadTrainingLetter;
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

  const initializeFileUploads = () => {
    // CV file upload
    const cvUploadArea = document.getElementById('fileUploadArea');
    const cvInput = document.getElementById('cv') as HTMLInputElement;
    const cvRemoveFile = document.getElementById('removeFile');

    if (cvUploadArea && cvInput) {
      // Drag and drop for CV
      cvUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        cvUploadArea.classList.add('dragover');
      });

      cvUploadArea.addEventListener('dragleave', () => {
        cvUploadArea.classList.remove('dragover');
      });

      cvUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        cvUploadArea.classList.remove('dragover');
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          handleFileSelection(files[0], 'cv');
        }
      });

      // File input change for CV
      cvInput.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        if (target.files && target.files.length > 0) {
          handleFileSelection(target.files[0], 'cv');
        }
      });

      // Remove CV file
      if (cvRemoveFile) {
        cvRemoveFile.addEventListener('click', () => removeFile('cv'));
      }
    }

    // Letter file upload
    const letterUploadArea = document.getElementById('fileUploadArea2');
    const letterInput = document.getElementById('letter') as HTMLInputElement;
    const letterRemoveFile = document.getElementById('removeFile2');

    if (letterUploadArea && letterInput) {
      // Drag and drop for letter
      letterUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        letterUploadArea.classList.add('dragover');
      });

      letterUploadArea.addEventListener('dragleave', () => {
        letterUploadArea.classList.remove('dragover');
      });

      letterUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        letterUploadArea.classList.remove('dragover');
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          handleFileSelection(files[0], 'letter');
        }
      });

      // File input change for letter
      letterInput.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        if (target.files && target.files.length > 0) {
          handleFileSelection(target.files[0], 'letter');
        }
      });

      // Remove letter file
      if (letterRemoveFile) {
        letterRemoveFile.addEventListener('click', () => removeFile('letter'));
      }
    }
  };

  const handleFileSelection = (file: File, type: 'cv' | 'letter') => {
    if (!isValidFileType(file)) {
      showFileError(t.pleaseSelectValidFileType);
      return;
    }

    const input = document.getElementById(type) as HTMLInputElement;
    const uploadArea = document.getElementById(type === 'cv' ? 'fileUploadArea' : 'fileUploadArea2');
    const uploadContent = uploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = document.getElementById(type === 'cv' ? 'fileInfo' : 'fileInfo2') as HTMLElement;
    const fileName = document.getElementById(type === 'cv' ? 'fileName' : 'fileName2') as HTMLElement;

    if (input && uploadArea && uploadContent && fileInfo && fileName) {
      // Create a new FileList-like object
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      input.files = dataTransfer.files;

      // Update UI
      uploadContent.style.display = 'none';
      fileInfo.style.display = 'block';
      fileName.textContent = file.name;
      uploadArea.classList.add('has-file');
    }
  };

  const removeFile = (type: 'cv' | 'letter') => {
    const input = document.getElementById(type) as HTMLInputElement;
    const uploadArea = document.getElementById(type === 'cv' ? 'fileUploadArea' : 'fileUploadArea2');
    const uploadContent = uploadArea?.querySelector('.upload-content') as HTMLElement;
    const fileInfo = document.getElementById(type === 'cv' ? 'fileInfo' : 'fileInfo2') as HTMLElement;

    if (input && uploadArea && uploadContent && fileInfo) {
      input.value = '';
      uploadContent.style.display = 'block';
      fileInfo.style.display = 'none';
      uploadArea.classList.remove('has-file');
    }
  };

  const resetFileUploads = () => {
    removeFile('cv');
    removeFile('letter');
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
      { id: 'educationLevel', message: t.pleaseEnterEducationLevel },
      { id: 'gpa', message: t.pleaseEnterGPA },
      { id: 'startDate', message: t.pleaseEnterTrainingStartDate },
      { id: 'endDate', message: t.pleaseEnterTrainingEndDate }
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
    const letterFile = (document.getElementById('letter') as HTMLInputElement)?.files?.[0];
    
    if (!cvFile) {
      const cvInput = document.getElementById('cv');
      if (cvInput) {
        showFieldError(cvInput as HTMLInputElement, t.pleaseUploadResume);
      }
    }

    if (!letterFile) {
      const letterInput = document.getElementById('letter');
      if (letterInput) {
        showFieldError(letterInput as HTMLInputElement, t.pleaseUploadTrainingLetter);
      }
    }
  };

  // Show loading state while content is being fetched
  if (contentLoading) {
  return (
    <>
      {cooperativeTrainingData?.seoInfo && (
        <SEOHead 
          seoInfo={cooperativeTrainingData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/cooperative-training`}
        />
      )}
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingCooperativeTrainingContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
      {cooperativeTrainingData?.seoInfo && (
        <SEOHead 
          seoInfo={cooperativeTrainingData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers/cooperative-training`}
        />
      )}
      <section className="career-inner-section">
        <div className="container-fluid px-7">
                      <div className="contact-section" style={{backgroundImage: `url('${cooperativeTrainingData?.image || '/assets/img/careers/bg2.png'}')`}}>
              <div className="contact-text text-white" data-aos="fade-left">
                <h1 className="mb-4">{cooperativeTrainingData?.title || 'CoopTraining'}</h1>
                <h2>{cooperativeTrainingData?.subTitle || 'Your first step toward the workplace of the future.'}</h2>
                {cooperativeTrainingData?.description ? (
                  <div dangerouslySetInnerHTML={{ __html: sanitizeAndFixImagePaths(cooperativeTrainingData.description) }} />
                ) : (
                  <p>
                    At Specialized by STC, we welcome ambitious students at the cooperative training stage.
                    We offer a real-world experience in an innovative professional environment helping you bridge academic knowledge with practical application, and opening new horizons to build your career with confidence and readiness.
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
                          <label htmlFor="educationLevel">{getDisplayLabel('Current Education Level')}</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            id="educationLevel" 
                            name="educationLevel" 
                            placeholder={getDisplayLabel('Please enter your education level')} 
                            required 
                            onBlur={(e) => validateField(e.target)}
                            onChange={(e) => clearFieldError(e.target)}
                          />
                          <div className="invalid-feedback">{t.pleaseEnterEducationLevel}</div>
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
                              {cooperativeTrainingData?.gpa?.map((option, index) => (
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
                        <div className="form-group">
                          <label htmlFor="trainingPeriod">{getDisplayLabel('Training Period')}</label>
                          <div className="range-date d-flex align-items-center gap-2">
                            <input 
                              type="date" 
                              className="form-control" 
                              id="startDate" 
                              required 
                              onBlur={(e) => validateField(e.target)}
                              onChange={(e) => clearFieldError(e.target)}
                            />
                            <span>To</span>
                            <input 
                              type="date" 
                              className="form-control" 
                              id="endDate" 
                              required 
                              onBlur={(e) => validateField(e.target)}
                              onChange={(e) => clearFieldError(e.target)}
                            />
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
                      <div className="col-lg-4 col-md-6">
                        <div className="form-group">
                          <label htmlFor="letter">{getDisplayLabel('University Letter (Training Letter)')} <span className="required"> *{t.required}</span></label>
                          <div className="custom-file-upload" id="fileUploadArea2">
                            <input type="file" className="file-input" id="letter" accept=".pdf,.doc,.docx" />
                            <div className="upload-content">
                              <div className="upload-icon">
                                <i className="fas fa-cloud-upload-alt"></i>
                              </div>
                              <p className="upload-text">{getDisplayLabel('Drag your file here or upload it in PDF or DOC format')}</p>
                            </div>
                            <div className="file-info" id="fileInfo2" style={{display: 'none'}}>
                              <div className="file-details">
                                <i className="fas fa-file-alt"></i>
                                <span className="file-name" id="fileName2"></span>
                                <button type="button" className="remove-file" id="removeFile2">
                                  <i className="fas fa-times"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="invalid-feedback">{t.pleaseUploadTrainingLetter}</div>
                        </div>
                      </div>
                      <div className="col-lg-4 col-md-6">
                        <div className="form-group linkedin-input">
                                                  <label htmlFor="jobTitle">{getDisplayLabel('LinkedIn URL')} <span>{t.optional}</span></label>
                        <input type="text" className="form-control" id="jobTitle" name="jobTitle" placeholder={t.linkedinUrl} />
                          <div className="invalid-feedback">{t.pleaseEnterValidLinkedInUrl}</div>
                          <div className="floating-icon">
                            <i className="fa-brands fa-linkedin"></i>
                          </div>
                        </div>
                      </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="hasAccount" required />
                                              <label className="form-check-label" htmlFor="hasAccount">
                         {getDisplayLabel('Agree to')} <Link href={cooperativeTrainingData?.termsConditionLink || `/${locale}/terms-and-conditions`}>{getDisplayLabel('terms and conditions')}</Link>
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