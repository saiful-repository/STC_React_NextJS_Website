'use client';

import React, { useEffect, useState } from 'react';
import { getPrivacyPolicyContent, PrivacyPolicyContent } from '@/lib/api';
import { getTranslations } from '@/lib/translations';
import PageMetadata from '@/components/PageMetadata';
import { sanitizeHTML } from '@/lib/sanitize';

interface PrivacyPolicyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function PrivacyPolicyPage({ params }: PrivacyPolicyPageProps) {
  const { locale } = React.use(params);
  const [content, setContent] = useState<PrivacyPolicyContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = getTranslations(locale);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getPrivacyPolicyContent(locale);
        if (response.success) {
          setContent(response.data);
        } else {
          setError(t.failedToLoadPrivacyPolicy);
        }
      } catch (err) {
        console.error('Error fetching privacy policy content:', err);
        setError(t.failedToLoadPrivacyPolicy);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [locale, t.failedToLoadPrivacyPolicy]);

  if (loading) {
    return (
      <>
        <PageMetadata pageKey="privacy" locale={locale} />
        <section className="terms-section-content">
          <div className="container-fluid px-7">
            <div className="row">
              <div className="col-12">
                <div className="terms-content">
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">{t.loading}</span>
                    </div>
                    <p className="mt-3">{t.loadingPrivacyPolicy}</p>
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
        <PageMetadata pageKey="privacy" locale={locale} />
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
        <PageMetadata pageKey="privacy" locale={locale} />
        <section className="terms-section-content">
          <div className="container-fluid px-7">
            <div className="row">
              <div className="col-12">
                <div className="terms-content">
                  <div className="text-center py-5">
                    <p>{t.noPrivacyPolicyContent}</p>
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
      <PageMetadata pageKey="privacy" locale={locale} />
      <section className="terms-section-content">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-12">
              <div className="terms-content">
                <div 
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(content.description) }}
                  className="privacy-policy-content"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 