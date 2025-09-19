'use client';

import React, { useEffect, useState } from 'react';
import { getTranslations } from '@/lib/translations';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { getContactPage, ContactPage as ContactPageData } from '@/lib/api';
import { sanitizeAndFixImagePaths } from '@/lib/sanitize';

interface ContactPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function ContactPage({ params }: ContactPageProps) {
  const { locale } = React.use(params);
  const [contactData, setContactData] = useState<ContactPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const t = getTranslations(locale);

  // Helper function to fix image paths in HTML content - FIXED from Outstanding Issues Report
  const fixImagePaths = (htmlContent: string): string => {
    return htmlContent.replace(/src="\.\.\/assets\/img\//g, 'src="/assets/img/');
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getContactPage(locale);

        if (response.success) {
          setContactData(response.data);
        }
      } catch (error) {
        console.error('Error fetching contact data:', error);
        // Use mock data as fallback
        // setContactData({
        //   contactDescription: '<h1 class="mb-4">Contact Us</h1><p class="lead">Our team is ready to respond to your inquiries and provide the support you need. Get in touch with us now.</p>',
        //   contactInfo: null,
        //   image: '/assets/img/contact-bg.jpg',
        //   city: ['riyadh', 'Mecca', 'Medina', 'Eastern Province', 'Qassim', 'Asir', 'Jazan', 'Najran', 'Al Bahah', 'Hail', 'Tabuk', 'Northern Borders'],
        //   requiredService: ['Business Critical Network by STC', 'Forun by STC', 'Event Management Platform (EMP)', 'Tetra'],
        //   requestType: ['General Inquiry', 'Suggestions', 'Complaint', 'Other'],
        //   staticLabels: [
        //     { originalLabel: 'First Name', displayLabel: 'First Name' },
        //     { originalLabel: 'Organization / Company Name', displayLabel: 'Organization / Company Name' },
        //     { originalLabel: 'Email Address', displayLabel: 'Email Address' },
        //     { originalLabel: 'Mobile Number', displayLabel: 'Mobile Number' },
        //     { originalLabel: 'City', displayLabel: 'City' },
        //     { originalLabel: 'Select City', displayLabel: 'Select City' },
        //     { originalLabel: 'Required Service', displayLabel: 'Required Service' },
        //     { originalLabel: 'Select Service', displayLabel: 'Select Service' },
        //     { originalLabel: 'Request Type', displayLabel: 'Request Type' },
        //     { originalLabel: 'Select Request Type', displayLabel: 'Select Request Type' },
        //     { originalLabel: 'Account Number', displayLabel: 'Account Number' },
        //     { originalLabel: 'Subject', displayLabel: 'Subject' },
        //     { originalLabel: 'Your Message', displayLabel: 'Your Message' },
        //     { originalLabel: 'Send', displayLabel: 'Send' }
        //   ]
        // });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [locale]);

  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingContactContent}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {contactData?.seoInfo && (
        <SEOHead 
          seoInfo={contactData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/contact`}
        />
      )}
      {/* Contact Form and Info */}
      <section className="contact-section" style={{backgroundImage: `url('${contactData?.image || '/assets/img/contact-bg.jpg'}')`}}>
        <div className="container-fluid px-7">
          <div className="row">
            {/* Left Column - Text */}
            <div className="col-lg-6 d-flex align-items-center">
              <div className="contact-text text-white" data-aos="fade-left">
                {contactData?.contactDescription ? (
                  <div dangerouslySetInnerHTML={{ __html: sanitizeAndFixImagePaths(contactData.contactDescription) }} />
                ) : (
                  <>
                    <h1 className="mb-4">Contact Us</h1>
                    <p className="lead">Our team is ready to respond to your inquiries and provide the support you need. Get in touch with us now.</p>
                  </>
                )}
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="col-lg-6 d-flex justify-content-end">
              <div className="form-box" data-aos="fade-up">
                <ContactForm 
                  showContactInfo={false}
                  className="contact-page-form"
                  locale={locale}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 