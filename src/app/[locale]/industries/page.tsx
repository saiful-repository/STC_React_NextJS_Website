'use client';

import React from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { useIndustryContent } from '@/lib/hooks/useIndustryContent';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { sanitizeHTML } from '@/lib/sanitize';

interface IndustriesPageProps {
  params: Promise<{
    locale: string;
  }>;
}



export default function IndustriesPage({ params }: IndustriesPageProps) {
  const { locale } = React.use(params);
  const { data, loading, error } = useIndustryContent(locale);
  const t = getTranslations(locale);

  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingIndustriesContent}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-fluid px-5 py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="alert alert-danger" role="alert">
              {error || t.failedToLoadIndustryContent}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {data?.seoInfo && (
        <SEOHead 
          seoInfo={data.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/industries`}
        />
      )}
      
      {/* Inner Banner */}
      <section className="inner-banner-section" style={{backgroundImage: 'url(\'/assets/img/industries/industry-map.png\')'}}>
        <div className="container-fluid px-5" data-aos="fade-up">
          <div className="row justify-content-center align-items-center text-center">
            <div className="col-lg-6">
              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.description) }} />
              <Link href={data.contactUsLink} className="btn-default-red">
                <span>{data.contactUsText}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries List */}
      <section className="industries-list-section">
        <div className="container-fluid px-5">
          <ul className="industries-list">
            {data.industry.map((item, index) => (
              <li key={index} data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
                <Link href={item.readMoreLink}>
                  <div className="content">
                    <img src={item.icon} className="img-fluid" alt={item.title} />
                    <span>{item.title}</span>
                  </div>
                  <div className="overlay" style={{backgroundImage: `url(${item.hoverImage})`}}>
                    <img src={item.icon} className="img-fluid" alt={item.title} />
                    <span>{item.title}</span>
                    <div className="buttont">
                      <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
                        <path d="M18.9276 7.82789L18.9532 19.1579L17.8279 19.1579L17.8279 9.69492L7.98123 19.5415L7.21396 18.7743L17.0606 8.92765L7.5976 8.92765L7.62317 7.82789L18.9276 7.82789Z" fill="white"/>
                      </svg>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 