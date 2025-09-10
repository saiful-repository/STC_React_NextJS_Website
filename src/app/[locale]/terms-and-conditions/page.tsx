'use client';

import React, { useEffect, useState } from 'react';
import { getTermsAndConditionsContent, TermsAndConditionsContent } from '@/lib/api';
import { getTranslations } from '@/lib/translations';
import PageMetadata from '@/components/PageMetadata';
import { sanitizeHTML } from '@/lib/sanitize';

interface TermsAndConditionsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function TermsAndConditionsPage({ params }: TermsAndConditionsPageProps) {
  const { locale } = React.use(params);
  const [content, setContent] = useState<TermsAndConditionsContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = getTranslations(locale);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getTermsAndConditionsContent(locale);
        if (response.success) {
          setContent(response.data);
        } else {
          setError(t.failedToLoadTermsAndConditions);
        }
      } catch (err) {
        console.error('Error fetching terms and conditions content:', err);
        setError(t.failedToLoadTermsAndConditions);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [locale, t.failedToLoadTermsAndConditions]);

  if (loading) {
    return (
      <>
        <PageMetadata pageKey="terms" locale={locale} />
        <section className="terms-section-content">
          <div className="container-fluid px-7">
            <div className="row">
              <div className="col-12">
                <div className="terms-content">
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">{t.loading}</span>
                    </div>
                    <p className="mt-3">{t.loadingTermsAndConditions}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMetadata pageKey="terms" locale={locale} />
        <section className="terms-section-content">
          <div className="container-fluid px-7">
            <div className="row">
              <div className="col-12">
                <div className="terms-content">
                  <div className="text-center py-5">
                    <div className="alert alert-danger" role="alert">
                      <h4>{t.error}</h4>
                      <p>{error}</p>
                      <button 
                        className="btn btn-primary" 
                        onClick={() => window.location.reload()}
                      >
                        {t.tryAgain}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (!content) {
    return (
      <>
        <PageMetadata pageKey="terms" locale={locale} />
        <section className="terms-section-content">
          <div className="container-fluid px-7">
            <div className="row">
              <div className="col-12">
                <div className="terms-content">
                  <div className="text-center py-5">
                    <p>{t.noTermsAndConditionsContent}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMetadata pageKey="terms" locale={locale} />
      <section className="terms-section-content">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-12">
              <div className="terms-content">
                <div 
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(content.description) }}
                  className="terms-conditions-content"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 