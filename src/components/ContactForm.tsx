'use client';

import React, { useState, useRef, useEffect } from 'react';
import { getContactSection, ContactSection } from '@/lib/api';
import { getTranslations } from '@/lib/translations';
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

interface ContactFormProps {
  title?: string;
  subtitle?: string;
  showContactInfo?: boolean;
  className?: string;
  locale?: string;
}

export default function ContactForm({ 
  title = "With you every step of the way.", 
  subtitle = "Our team is ready to answer your inquiries and provide the support you need contact us now",
  showContactInfo = true,
  className = "",
  locale = "en"
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showComplaintSection, setShowComplaintSection] = useState(false);
  const [hasAccount, setHasAccount] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showError, setShowError] = useState(false);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const [contactData, setContactData] = useState<ContactSection | null>(null);
  const [loading, setLoading] = useState(true);
  const [componentMounted, setComponentMounted] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);
  const accountNumberRef = useRef<HTMLInputElement>(null);
  const recaptchaRef = useRef<HTMLDivElement>(null);
  const errorMessageRef = useRef<HTMLDivElement>(null);
  const t = getTranslations(locale);

  // Set component as mounted
  useEffect(() => {
    setComponentMounted(true);
  }, []);

  // Fetch contact section data
  useEffect(() => {
    const fetchContactData = async () => {
      try {
        setLoading(true);
        
        const response = await getContactSection(locale);
        
        if (response.success) {
          setContactData(response.data);
        } else {
          console.error('Failed to fetch contact section data:', response.message);
        }
      } catch (error) {
        console.error('Error fetching contact section data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactData();
  }, [locale]);

  // Helper function to get display label
  const getDisplayLabel = (originalLabel: string): string => {
    if (!contactData?.staticLabels) return originalLabel;
    const label = contactData.staticLabels.find(l => l.originalLabel === originalLabel);
    return label?.displayLabel || originalLabel;
  };

  // Fallback data in case API fails
  const fallbackData = {
    city: ['riyadh', 'Mecca', 'Medina', 'Eastern Province', 'Qassim', 'Asir', 'Jazan', 'Najran', 'Al Bahah', 'Hail', 'Tabuk', 'Northern Borders'],
    requiredService: ['Business Critical Network by STC', 'Forun by STC', 'Event Management Platform (EMP)', 'Tetra', 'Push-to-Talk over Satellite'],
    requestType: ['General Inquiry', 'Suggestions', 'Complaint', 'Other']
  };


  
  // Load reCAPTCHA script and initialize - EXACT SAME AS FreshGraduatesPage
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

  // Render reCAPTCHA when loaded - EXACT SAME AS FreshGraduatesPage
  useEffect(() => {
    
    if (recaptchaLoaded && componentMounted && window.grecaptcha && typeof window.grecaptcha.render === 'function') {
      // Add a small delay to ensure DOM is ready
      const renderRecaptcha = () => {
        
        if (recaptchaRef.current) {
          // Clear the container first
          recaptchaRef.current.innerHTML = '';
          
          // Render reCAPTCHA
          try {
            window.grecaptcha.render('recaptcha-container-contact', {
              sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LesznQrAAAAAEz2ldSokrAFblqIp8e-_MEmrO9f', // FIXED from Outstanding Issues Report - moved to env var
              theme: 'light',
              size: 'normal'
            });
          } catch (error) {
            console.error('reCAPTCHA render error:', error);
            // If render fails, we'll work without reCAPTCHA
          }
        } else {
          setTimeout(renderRecaptcha, 100);
        }
      };
      
      // Start the rendering process
      renderRecaptcha();
    }
  }, [recaptchaLoaded, componentMounted]);
  
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    city: '',
    requestType: '',
    service: '',
    accountNumber: '',
    subject: '',
    message: ''
  });

  // Handle service selection for complaint section
  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setFormData(prev => ({ ...prev, service: value }));
    
    if (value === 'Complaint') {
      setShowComplaintSection(true);
    } else {
      setShowComplaintSection(false);
      setHasAccount(false);
      setFormData(prev => ({ ...prev, accountNumber: '' }));
    }
  };

  // Handle account checkbox
  const handleAccountCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setHasAccount(checked);
    if (!checked) {
      setFormData(prev => ({ ...prev, accountNumber: '' }));
    }
  };

  // Validate account number input (numbers only)
  const handleAccountNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, accountNumber: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Form submission handler - EXACT SAME PATTERN AS FreshGraduatesPage
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowError(false);
    setErrorMessage('');

    try {
      // Check if form is valid
      if (!formRef.current?.checkValidity()) {
        e.stopPropagation();
        formRef.current?.classList.add('was-validated');
        setIsSubmitting(false);
        return;
      }

      // Get reCAPTCHA response - EXACT SAME AS FreshGraduatesPage
      let captchaToken = 'recaptcha-not-available';
      if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
        try {
          const response = window.grecaptcha.getResponse();
          if (response && response.length > 0) {
            captchaToken = response;
          } else {
            setErrorMessage(t.pleaseConfirmNotRobot);
            setShowError(true);
            setIsSubmitting(false);
            return;
          }
        } catch (error) {
          console.error('reCAPTCHA getResponse error:', error);
          // Continue without reCAPTCHA if there's an error
        }
      }

      // Prepare form data
      const submitData = {
        fullName: formData.fullName,
        companyName: formData.company,
        email: formData.email,
        mobileNumber: formData.phone,
        city: formData.city,
        requiredService: formData.service,
        requestType: formData.requestType,
        accountNumber: hasAccount ? formData.accountNumber : '',
        subject: formData.subject,
        message: formData.message,
        captchaToken: captchaToken
      };


      // Submit form via API
      const response = await fetch('https://stc.nexacmstest.com/api/Contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Origin': 'https://stc.nexacmstest.com',
          'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
        },
        body: JSON.stringify(submitData)
      });

      if (!response.ok) {
        if (response.status === 400) {
          throw new Error('bad_request');
        } else if (response.status === 500) {
          throw new Error('server_error');
        }
        throw new Error('unknown_error');
      }

      const data = await response.json();

      if (data.status === true) {
        // Show thank you modal
        setShowThankYouModal(true);
        
        // Reset form
        setFormData({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          city: '',
          requestType: '',
          service: '',
          accountNumber: '',
          subject: '',
          message: ''
        });
        setShowComplaintSection(false);
        setHasAccount(false);
        formRef.current?.classList.remove('was-validated');
        
        // Reset reCAPTCHA - EXACT SAME AS FreshGraduatesPage
        if (typeof window !== 'undefined' && window.grecaptcha && typeof window.grecaptcha.reset === 'function') {
          try {
            window.grecaptcha.reset();
          } catch (error) {
            console.error('reCAPTCHA reset error:', error);
          }
        }
      } else {
        // Show error message for failed submission
        setErrorMessage(t.unableToProcessRequest);
        setShowError(true);
      }
    } catch (error: unknown) {
      console.error('Error:', error);
      setShowError(true);

      // Set appropriate error message based on error type
      let errorText = t.unableToProcessRequest;
      if (error instanceof Error) {
        if (error.message === 'bad_request') {
          errorText = t.pleaseCheckDataAndTryAgain;
        } else if (error.message === 'server_error') {
          errorText = t.serverErrorTryAgainLater;
        }
      }

      setErrorMessage(errorText);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading state while fetching data
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">{t.loading}</span>
        </div>
      </div>
    );
  }

  const formContent = (
    <form ref={formRef} id="contactForm" onSubmit={handleSubmit}>
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="fullName">{getDisplayLabel('First Name')}</label>
            <input 
              type="text" 
              className="form-control" 
              id="fullName" 
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required 
            />
            <div className="invalid-feedback">{t.pleaseEnterFirstName}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="company">{getDisplayLabel('Organization / Company Name')}</label>
            <input 
              type="text" 
              className="form-control" 
              id="company" 
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              required 
            />
            <div className="invalid-feedback">{t.pleaseEnterCompanyName}</div>
          </div>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="email">{getDisplayLabel('Email Address')}</label>
            <input 
              type="email" 
              className="form-control" 
              id="email" 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
            <div className="invalid-feedback">{t.pleaseEnterEmail}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="phone">{getDisplayLabel('Mobile Number')}</label>
            <input 
              type="tel" 
              className="form-control" 
              id="phone" 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required 
            />
            <div className="invalid-feedback">{t.pleaseEnterPhone}</div>
          </div>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="city">{getDisplayLabel('City')}</label>
            <select 
              className="form-select" 
              id="city" 
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            >
              <option value="">{getDisplayLabel('Select City')}</option>
              {(contactData?.city || fallbackData.city).map((cityName, index) => (
                <option key={index} value={cityName}>{cityName}</option>
              ))}
            </select>
            <div className="invalid-feedback">{t.pleaseSelectCity}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="requestType">{getDisplayLabel('Required Service')}</label>
            <select 
              className="form-select" 
              id="requestType" 
              name="requestType"
              value={formData.requestType}
              onChange={handleInputChange}
              required
            >
              <option value="">{getDisplayLabel('Select Service')}</option>
              {(contactData?.requiredService || fallbackData.requiredService).map((service, index) => (
                <option key={index} value={service}>{service}</option>
              ))}
            </select>
            <div className="invalid-feedback">{t.pleaseSelectService}</div>
          </div>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="service">{getDisplayLabel('Request Type')}</label>
            <select 
              className="form-select" 
              id="service" 
              name="service"
              value={formData.service}
              onChange={handleServiceChange}
              required
            >
              <option value="">{getDisplayLabel('Select Request Type')}</option>
              {(contactData?.requestType || fallbackData.requestType).map((requestType, index) => (
                <option key={index} value={requestType}>{requestType}</option>
              ))}
            </select>
            <div className="invalid-feedback">{t.pleaseSelectRequestType}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="accountNumber">{getDisplayLabel('Account Number')}</label>
            <input 
              ref={accountNumberRef}
              type="text" 
              className="form-control" 
              id="accountNumber" 
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleAccountNumberChange}
              pattern="[0-9]*" 
              inputMode="numeric"
              disabled={!hasAccount}
            />
            <div className="invalid-feedback">{t.pleaseEnterAccountNumber}</div>
          </div>
        </div>
      </div>
      {showComplaintSection && (
        <div className="row mb-3 complaint-section">
          <div className="col-12">
            <div className="form-check">
              <input 
                className="form-check-input" 
                type="checkbox" 
                id="hasAccount"
                checked={hasAccount}
                onChange={handleAccountCheckboxChange}
              />
              <label className="form-check-label" htmlFor="hasAccount">
                Are you a current client?
              </label>
            </div>
          </div>
        </div>
      )}
      <div className="row mb-3">
        <div className="col-12">
          <div className="form-group">
            <label htmlFor="subject">{getDisplayLabel('Subject')}</label>
            <input 
              type="text" 
              className="form-control" 
              id="subject" 
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required 
            />
            <div className="invalid-feedback">{t.pleaseEnterSubject}</div>
          </div>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-12">
          <div className="form-group">
            <label htmlFor="message">{getDisplayLabel('Your Message')}</label>
            <textarea 
              className="form-control" 
              id="message" 
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={4} 
              required
            ></textarea>
            <div className="invalid-feedback">{t.pleaseEnterMessage}</div>
          </div>
        </div>
      </div>
      {/* reCAPTCHA - EXACT SAME PLACEMENT AS FreshGraduatesPage */}
      <div className="row mb-3">
        <div className="col-12">
          <div className="form-group">
            {recaptchaLoaded ? (
              <div ref={recaptchaRef} id="recaptcha-container-contact"></div>
            ) : (
              <div className="text-muted">
                <small>{t.loading}</small>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-12 d-flex justify-content-end">
          <button type="submit" className="btn-default-red" id="submitBtn" disabled={isSubmitting}>
            <span>{isSubmitting ? t.submitting : t.submit}</span>
          </button>
        </div>
      </div>
      {showError && (
        <div className="row mt-3">
          <div className="col-12">
            <div className="alert alert-danger" ref={errorMessageRef} id="errorMessage">
              <i className="fas fa-exclamation-circle me-2"></i>
              <span>{errorMessage}</span>
            </div>
          </div>
        </div>
      )}
    </form>
  );

  // If showContactInfo is false, return just the form
  if (!showContactInfo) {
    return (
      <>
        {formContent}
        
        {/* Thank You Modal */}
        {showThankYouModal && (
          <div className="modal fade show" id="thankYouModal" style={{display: 'block'}} tabIndex={-1} aria-labelledby="thankYouModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-body text-center">
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setShowThankYouModal(false)}
                    aria-label="Close"
                  ></button>
                  <i className="fas fa-check-circle text-success mb-3"></i>
                  <p>{t.messageSentSuccessfully}</p>
                </div>
              </div>
            </div>
            <div className="modal-backdrop fade show"></div>
          </div>
        )}
      </>
    );
  }

  // Return full component with contact info
  return (
    <>
      <div className={`contact-inner ${className}`}>
        <div className="container-fluid px-5">
          <section className="contact-section" style={{backgroundImage: `url('${contactData?.image || '/assets/img/contact-inner-banner.png'}')`}}>
            <div className="row">
              <div className="col-lg-6 d-flex justify-content-start">
                <div className="form-box" data-aos="fade-up">
                  {formContent}
                </div>
              </div>
              <div className="col-lg-6 d-flex align-items-center">
                <div className="contact-text text-white" data-aos="fade-down">
                  {contactData?.contactDescription ? (
                    <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(contactData.contactDescription) }} />
                  ) : (
                    <>
                      <h2 className="mb-4">{title}</h2>
                      <p className="lead">{subtitle}</p>
                    </>
                  )}
                  <div className="contact-info">
                    {contactData?.contactInfo && contactData.contactInfo.length > 0 ? (
                      <ul className="list-unstyled d-flex flex-column gap-2">
                        {contactData.contactInfo.map((info, index) => (
                          <li key={index} className="d-flex align-items-center gap-3">
                            <div className="icon">
                              <img src={info.icon} alt={info.title} />
                            </div>
                            {info.title.includes('@') ? (
                              <a href={`mailto:${info.title}`}>{info.title}</a>
                            ) : info.title.includes('909') ? (
                              <a href="#">{info.title}</a>
                            ) : (
                              <p>{info.title}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="list-unstyled d-flex flex-column gap-2">
                        <li className="d-flex align-items-center gap-2">
                          <div className="icon icon-phone">
                            <img src="/assets/img/call.png" alt="phone" />
                          </div>
                          <a href="#">Unified number 909</a>
                        </li>
                        <li className="d-flex align-items-center gap-3">
                          <div className="icon icon-email">
                            <img src="/assets/img/email.png" alt="email" />
                          </div>
                          <a href="mailto:info@stcsc.sa">info@stcsc.sa</a>
                        </li>
                        <li className="d-flex align-items-center gap-3">
                          <div className="icon icon-location">
                            <img src="/assets/img/build.png" alt="location" />
                          </div>
                          <p>
                            King Abdulaziz Telecom Complex,
                            stc Building No. 1
                          </p>
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Thank You Modal */}
      {showThankYouModal && (
        <div className="modal fade show" id="thankYouModal" style={{display: 'block'}} tabIndex={-1} aria-labelledby="thankYouModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body text-center">
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowThankYouModal(false)}
                  aria-label="Close"
                ></button>
                <i className="fas fa-check-circle text-success mb-3"></i>
                <p>Your message has been sent successfully. We will contact you soon.</p>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </div>
      )}
    </>
  );
}