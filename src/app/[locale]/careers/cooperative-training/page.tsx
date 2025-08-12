'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useCountryCity } from '@/lib/hooks/useCountryCity';
import { CustomDropdown } from '@/components/CustomDropdown';
import { api } from '@/lib/api-config';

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
  const recaptchaRef = useRef<HTMLDivElement>(null);
  
  // Country/City API hook
  const { countries, cities, loading, loadCities, resetCities } = useCountryCity();
  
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

    // Load reCAPTCHA script
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      const checkGrecaptcha = () => {
        if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
          setRecaptchaLoaded(true);
        } else {
          setTimeout(checkGrecaptcha, 100);
        }
      };
      checkGrecaptcha();
    };

    script.onerror = () => {
      console.error('Failed to load reCAPTCHA script');
      // Continue without reCAPTCHA
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Render reCAPTCHA when loaded
  useEffect(() => {
    if (recaptchaLoaded && recaptchaRef.current && window.grecaptcha && typeof window.grecaptcha.render === 'function') {
      // Clear the container first
      recaptchaRef.current.innerHTML = '';
      
      // Render reCAPTCHA
      try {
        window.grecaptcha.render('recaptcha-container-career-2', {
          sitekey: '6LesznQrAAAAAEz2ldSokrAFblqIp8e-_MEmrO9f',
          theme: 'light',
          size: 'normal'
        });
      } catch (error) {
        console.error('reCAPTCHA render error:', error);
        // If render fails, we'll work without reCAPTCHA
      }
    }
  }, [recaptchaLoaded]);

  useEffect(() => {
    // Initialize AOS
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init();
    }

    // Initialize form handling
    initializeFormHandling();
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

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Get reCAPTCHA response
    let captchaToken = 'recaptcha-not-available';
    if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
      try {
        const response = window.grecaptcha.getResponse();
        if (response && response.length > 0) {
          captchaToken = response;
        } else {
          // Show error message for missing reCAPTCHA
          if (errorMessageRef.current) {
            errorMessageRef.current.style.display = 'block';
            const span = errorMessageRef.current.querySelector('span');
            if (span) span.textContent = 'Please confirm you are not a robot';
            errorMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          return;
        }
      } catch (error) {
        console.error('reCAPTCHA getResponse error:', error);
        // Continue without reCAPTCHA if there's an error
      }
    }

    const submitBtn = formRef.current?.querySelector('#submitBtn') as HTMLButtonElement;
    const originalText = submitBtn?.querySelector('span')?.textContent;
    
    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtn.querySelector('span')) {
          submitBtn.querySelector('span')!.textContent = 'Submitting...';
        }
      }

      const formData = new FormData();
      
      // Add text fields with correct field names
      formData.append("ApplyFor", "Cooperative Training");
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
      formData.append("LinkedInLink", (document.getElementById('jobTitle') as HTMLInputElement)?.value || ""); // Using jobTitle field for LinkedIn
      formData.append("University_CollegeName", (document.getElementById('universityName') as HTMLInputElement)?.value || "");
      formData.append("AcademicQualification", (document.getElementById('educationQualification') as HTMLInputElement)?.value || "");
      formData.append("GraduationYear", (document.getElementById('graduationYear') as HTMLInputElement)?.value || "");
      formData.append("GPA", (document.getElementById('gpa') as HTMLInputElement)?.value || "");
      formData.append("CurrentAcademicLevel", ""); // Not in this form
      formData.append("TrainingAvailabilityPeriod", ""); // Not in this form
      formData.append("JobTitle_Specialization", ""); // Not in this form
      formData.append("YearsOfExperience", ""); // Not in this form

      // Add files
      const cvFile = (document.getElementById('cv') as HTMLInputElement)?.files?.[0];
      const uniLetterFile = (document.getElementById('letter') as HTMLInputElement)?.files?.[0];
      if (cvFile) formData.append("CV", cvFile);
      if (uniLetterFile) formData.append("UniversityLetter", uniLetterFile);

      // Add captcha token
      formData.append("CaptchaToken", captchaToken);

      // Submit form using API
      const response = await api.submitCareerApplication(formData);

      if (response && typeof response === 'object' && 'success' in response && (response as { success: boolean }).success) {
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
          try {
            window.grecaptcha.reset();
          } catch (error) {
            console.error('reCAPTCHA reset error:', error);
          }
        }
      } else {
        throw new Error((response as { message?: string })?.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      
      // Show error message
      if (errorMessageRef.current) {
        errorMessageRef.current.style.display = 'block';
      }
    } finally {
      // Reset submit button
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.querySelector('span')) {
          submitBtn.querySelector('span')!.textContent = originalText || 'Submit';
        }
      }
    }
  };

  const initializeFormHandling = () => {
    const form = document.getElementById('jobForm') as HTMLFormElement;
    if (!form) return;

    // Form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        validateField(input as HTMLInputElement);
      });
      input.addEventListener('input', () => {
        clearFieldError(input as HTMLInputElement);
      });
    });

    // File upload handling
    initializeFileUploads();
  };

  const validateForm = () => {
    const form = document.getElementById('jobForm') as HTMLFormElement;
    if (!form) return false;

    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!validateField(field as HTMLInputElement)) {
        isValid = false;
      }
    });

    return isValid;
  };

  const validateField = (field: HTMLInputElement) => {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    
    // Clear previous error
    clearFieldError(field);
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
      showFieldError(field, `Please enter your ${fieldName}`);
      return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
      }
    }
    
    // Phone validation
    if (fieldName === 'phone' && value) {
      if (value.length !== 10 || !/^\d+$/.test(value)) {
        showFieldError(field, 'Please enter a valid 10-digit phone number');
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
    const cvFileInfo = document.getElementById('fileInfo');
    const cvFileName = document.getElementById('fileName');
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
    const letterFileInfo = document.getElementById('fileInfo2');
    const letterFileName = document.getElementById('fileName2');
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
      showFileError('Please select a valid file type (PDF, DOC, or DOCX)');
      return;
    }

    const input = document.getElementById(type) as HTMLInputElement;
    const fileInfo = document.getElementById(type === 'cv' ? 'fileInfo' : 'fileInfo2');
    const fileName = document.getElementById(type === 'cv' ? 'fileName' : 'fileName2');
    const uploadArea = document.getElementById(type === 'cv' ? 'fileUploadArea' : 'fileUploadArea2');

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

  const removeFile = (type: 'cv' | 'letter') => {
    const input = document.getElementById(type) as HTMLInputElement;
    const fileInfo = document.getElementById(type === 'cv' ? 'fileInfo' : 'fileInfo2');
    const uploadArea = document.getElementById(type === 'cv' ? 'fileUploadArea' : 'fileUploadArea2');

    if (input && fileInfo && uploadArea) {
      input.value = '';
      (fileInfo as HTMLElement).style.display = 'none';
      (uploadArea.querySelector('.upload-content') as HTMLElement)!.style.display = 'block';
    }
  };

  const resetFileUploads = () => {
    removeFile('cv');
    removeFile('letter');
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

  return (
    <>
      <section className="career-inner-section">
        <div className="container-fluid px-7">
          <div className="contact-section" style={{backgroundImage: 'url("/assets/img/careers/bg2.png")'}}>
            <div className="contact-text text-white" data-aos="fade-left">
              <h1 className="mb-4">Cooperative Training</h1>
              <h2>Develop your career with us.</h2>
              <p>
                We are always seeking talents and expertise that make a difference. At specialized by stc, we offer you the opportunity to be part of teams that lead the transformation in the world of specialized communications. If you are a student seeking cooperative training, we provide an innovative work environment that supports your learning and helps you develop your skills, while offering real opportunities for growth and professional advancement.
              </p>
            </div>
            <div className="form-box" data-aos="fade-up">
              <form ref={formRef} id="jobForm">
                <div className="row mb-3">
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="fullName">First Name</label>
                      <input type="text" className="form-control" id="fullName" name="fullName" placeholder="Please enter your first name" required />
                      <div className="invalid-feedback">Please enter your first name</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="middleName">Middle Name</label>
                      <input type="text" className="form-control" id="middleName" name="middleName" placeholder="Enter your middle name" required />
                      <div className="invalid-feedback">Please enter your middle name</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name</label>
                      <input type="text" className="form-control" id="lastName" name="lastName" placeholder="Enter your last name" required />
                      <div className="invalid-feedback">Please enter your last name</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input type="email" className="form-control" id="email" name="email" placeholder="Enter your email" required />
                      <div className="invalid-feedback">Please enter a valid email</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="phone">Mobile Number</label>
                      <input type="text" className="form-control" id="phone" name="phone" maxLength={10} placeholder="Enter your phone number" required />
                      <div className="invalid-feedback">Please enter a valid 10-digit phone number</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="nationality">Nationality</label>
                      <CustomDropdown
                        id="nationality"
                        label="Nationality"
                        placeholder="Select nationality"
                        options={countries}
                        value={nationality}
                        onChange={setNationality}
                        required
                        loading={loading}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="dateOfBirth">Date of Birth</label>
                      <input type="date" className="form-control" id="dateOfBirth" name="dateOfBirth" required />
                      <div className="invalid-feedback">Please enter your date of birth</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="country">Country of Residence</label>
                      <CustomDropdown
                        id="country"
                        label="Country"
                        placeholder="Select country"
                        options={countries}
                        value={country}
                        onChange={setCountry}
                        required
                        loading={loading}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="city">City</label>
                      <CustomDropdown
                        id="city"
                        label="City"
                        placeholder="Select city"
                        options={cities}
                        value={city}
                        onChange={setCity}
                        required
                        disabled={!country}
                        loading={loading}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="universityName">University / College Name</label>
                      <input type="text" className="form-control" id="universityName" name="universityName" placeholder="Please enter university name" required />
                      <div className="invalid-feedback">Please enter university name</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="educationQualification">Educational Qualification</label>
                      <input type="text" className="form-control" id="educationQualification" name="educationQualification" placeholder="Please enter your qualification" required />
                      <div className="invalid-feedback">Please enter your qualification</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="specialization">Specialization</label>
                      <input type="text" className="form-control" id="specialization" name="specialization" placeholder="Please enter your specialization" required />
                      <div className="invalid-feedback">Please enter your specialization</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="graduationYear">Graduation Year</label>
                      <input type="number" className="form-control" id="graduationYear" name="graduationYear" placeholder="Please enter your graduation year" required />
                      <div className="invalid-feedback">Please enter your graduation year</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group gpa-input">
                      <label htmlFor="gpa">GPA</label>
                      <input type="number" className="form-control" id="gpa" name="gpa" placeholder="GPA" required />
                      <div className="floating-select">
                        <select className="form-select" id="gpaSelection">
                          <option value="1">From 5</option>
                          <option value="2">From 4</option>
                        </select>
                      </div>
                      <div className="invalid-feedback">Please enter your GPA</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="cv">Upload Resume <span className="required"> *(Required)</span></label>
                      <div className="custom-file-upload" id="fileUploadArea">
                        <input type="file" className="file-input" id="cv" accept=".pdf,.doc,.docx" />
                        <div className="upload-content">
                          <div className="upload-icon">
                            <i className="fas fa-cloud-upload-alt"></i>
                          </div>
                          <p className="upload-text">Drag your file here or upload it in PDF or DOC format</p>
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
                      <div className="invalid-feedback">Please upload your resume</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="letter">University Letter (Training Letter) <span className="required"> *(Required)</span></label>
                      <div className="custom-file-upload" id="fileUploadArea2">
                        <input type="file" className="file-input" id="letter" accept=".pdf,.doc,.docx" />
                        <div className="upload-content">
                          <div className="upload-icon">
                            <i className="fas fa-cloud-upload-alt"></i>
                          </div>
                          <p className="upload-text">Drag your file here or upload it in PDF or DOC format</p>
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
                      <div className="invalid-feedback">Please upload your training letter</div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group linkedin-input">
                      <label htmlFor="jobTitle">LinkedIn URL <span>(Optional)</span></label>
                      <input type="text" className="form-control" id="jobTitle" name="jobTitle" placeholder="LinkedIn URL" />
                      <div className="invalid-feedback">Please enter a valid LinkedIn URL</div>
                      <div className="floating-icon">
                        <i className="fa-brands fa-linkedin"></i>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="hasAccount" required />
                      <label className="form-check-label" htmlFor="hasAccount">
                        Agree to <Link href={`/${locale}/terms-and-conditions`}>terms and conditions</Link>
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      {recaptchaLoaded ? (
                        <div ref={recaptchaRef} id="recaptcha-container-career-2"></div>
                      ) : (
                        <div className="text-muted">
                          <small>Loading security verification...</small>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="row mt-5">
                  <div className="col-12 d-flex justify-content-end">
                    <button type="submit" className="btn-default-red" id="submitBtn">
                      <span>Submit</span>
                    </button>
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col-12">
                    <div className="alert alert-danger" ref={errorMessageRef} style={{display: 'none'}}>
                      <i className="fas fa-exclamation-circle me-2"></i>
                      <span>An error occurred while submitting the form. Please try again.</span>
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
              <p>Your message has been sent successfully. We will contact you soon.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 