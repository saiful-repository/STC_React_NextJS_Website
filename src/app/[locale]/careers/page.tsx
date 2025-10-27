'use client';

import React from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import SEOHead from '@/components/SEOHead';
import { useCareersContent } from '@/lib/hooks/useCareersContent';
import { sanitizeHTML } from '@/lib/sanitize';

interface CareersPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function CareersPage({ params }: CareersPageProps) {
  const { locale } = React.use(params);
  const { data, loading, error } = useCareersContent(locale);
  const t = getTranslations(locale);

  // Show loading state
  if (loading) {
    return (
      <>
        {data?.seoInfo && (
          <SEOHead 
            seoInfo={data.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/careers`}
          />
        )}
        <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingCareersContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  // Show error state
  if (error || !data) {
    return (
      <>
        {data?.seoInfo && (
          <SEOHead 
            seoInfo={data.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/careers`}
          />
        )}
        <div className="container mt-5">
          <div className="alert alert-danger" role="alert">
            {error || t.failedToLoadCareersContent}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {data?.seoInfo && (
        <SEOHead 
          seoInfo={data.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/careers`}
        />
      )}
      {/* Inner Banner */}
      <section className="career-banner-section">
        <div className="container-fluid px-7">
          <div className="banner-content-career" style={{backgroundImage: `url('${data.image}')`}}>
            <div className="row" data-aos="fade-up">
              <div className="col-lg-6 col-12">
                <h1>
                  {data.title}
                </h1>
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.description) }} />
                <Link href={data.contactUsLink} className="btn-default-red">
                  <span>{data.contactUsText}</span>
                </Link>
              </div>
            </div>    
          </div>
        </div>
      </section>

      {/* Careers Info */}
      <section className="career-info-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-12" data-aos="fade-left">
              <div className="career-info-item">
                <div className="title">
                  <span>
                    {data.secondBox.title}
                  </span>
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.secondBox.subTitle) }} />
                </div>
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.secondBox.description) }} />
                {/* <Link href={data.secondBox.applyNowLink} className="btn-default-red">
                  <span>{data.secondBox.applyNowText}</span>
                </Link> */}
              </div>
            </div>
            <div className="col-lg-6 col-12" data-aos="fade-right">
              <div className="career-info-item">
                <img src={data.secondBox.image} alt="info-img" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Jobs */}
      <section className="available-jobs-section">
        <div className="container-fluid px-7">
          <div className="job-typs">
            <div className="row" data-aos="fade-up">
              <div className="col-md-4 col-12">
                <Link href={data.cooperativeTraining.applyNowLink}>
                  <img src={data.cooperativeTraining.image} alt="cooperative-training" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        {data.cooperativeTraining.title}
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      {data.cooperativeTraining.applyNowText}
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-md-4 col-12">
                <Link href={data.freshGraduate.applyNowLink}>
                  <img src={data.freshGraduate.image} alt="fresh-graduates" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        {data.freshGraduate.title}
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      {data.freshGraduate.applyNowText}
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-md-4 col-12">
                <Link href={data.experienceProfessional.applyNowLink}>
                  <img src={data.experienceProfessional.image} alt="experienced-professionals" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        {data.experienceProfessional.title}
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      {data.experienceProfessional.applyNowText}
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 