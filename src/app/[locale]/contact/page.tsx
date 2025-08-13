'use client';

import React, { useEffect, useState } from 'react';
import ContactForm from '@/components/ContactForm';
import PageMetadata from '@/components/PageMetadata';
import { getContactPage, ContactPage as ContactPageData } from '@/lib/api';

interface ContactPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function ContactPage({ params }: ContactPageProps) {
  const { locale } = React.use(params);
  const [contactData, setContactData] = useState<ContactPageData | null>(null);
  const [loading, setLoading] = useState(true);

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
        setContactData({
          title: 'Contact Us',
          subtitle: 'Get in touch with our team',
          description: 'Ready to discuss your communication needs? Contact our team of experts today.',
          form_fields: [
            { name: 'name', type: 'text', required: true, placeholder: 'Full Name' },
            { name: 'email', type: 'email', required: true, placeholder: 'Email Address' },
            { name: 'phone', type: 'tel', required: false, placeholder: 'Phone Number' },
            { name: 'company', type: 'text', required: false, placeholder: 'Company Name' },
            { name: 'message', type: 'textarea', required: true, placeholder: 'Your Message' }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [locale]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMetadata pageKey="contact" locale={locale} />
      {/* Contact Form and Info */}
      <section className="contact-section" style={{backgroundImage: "url('/assets/img/contact-bg.jpg')"}}>
        <div className="container-fluid px-7">
          <div className="row">
            {/* Left Column - Text */}
            <div className="col-lg-6 d-flex align-items-center">
              <div className="contact-text text-white" data-aos="fade-left">
                <h1 className="mb-4">Contact Us</h1>
                <p className="lead">Our team is ready to respond to your inquiries and provide the support you need. Get in touch with us now.</p>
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