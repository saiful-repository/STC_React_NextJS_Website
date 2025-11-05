'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { useNewsContent } from '@/lib/hooks/useNewsContent';
import { sanitizeHTML } from '@/lib/sanitize';

interface NewsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function NewsPage({ params }: NewsPageProps) {
  const { locale } = React.use(params);
  const { data: newsData, loading, error } = useNewsContent(locale);
  const t = getTranslations(locale);
  const [itemsToShow, setItemsToShow] = useState(4);

  const handleLoadMore = () => {
    setItemsToShow((prev) => prev + 4);
  };

  const displayedNews = newsData?.latest.data?.slice(0, itemsToShow) || [];
  const hasMoreNews = newsData?.latest.data && itemsToShow < newsData.latest.data.length;

  // Show loading state
  if (loading) {
    return (
      <>
        {newsData?.seoInfo && (
          <SEOHead 
            seoInfo={newsData.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/news`}
          />
        )}
        <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingNewsContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  // Show error state
  if (error || !newsData) {
    return (
      <>
        {newsData?.seoInfo && (
          <SEOHead 
            seoInfo={newsData.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/news`}
          />
        )}
        <div className="container-fluid px-7 py-5">
          <div className="text-center">
            <h3>{t.errorLoadingNewsContent}</h3>
            <p>{error || t.failedToLoadNewsData}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {newsData?.seoInfo && (
        <SEOHead 
          seoInfo={newsData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/news`}
        />
      )}
      <section className="blog-section news-section">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-md-6">
              <div className="last-post-added" data-aos="fade-up">
                <div className="date">{newsData.publishedDate}</div>
                <div className="status">{newsData.latestNewsHeading}</div>
                <h2 className="title">
                  {newsData.title}
                </h2>
                <Link href={newsData.readNowLink} className="btn-default-red">
                  <span>{newsData.readNowText}</span>
                </Link>
              </div>          
            </div>
            <div className="col-md-6">
              <div className="post-content" data-aos="fade-down">
                <img src={newsData.image} className="img-fluid" alt="poster" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Last Posts Section */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left" dangerouslySetInnerHTML={{ __html: sanitizeHTML(newsData.latest.heading) }} />
          <div className="row" data-aos="fade-up">
            {displayedNews.length > 0 ? (
              displayedNews.map((news, index) => (
                <div key={index} className="col-12 col-md-6 col-lg-3 mb-4">
                  <div className="post-content">
                    <Link href={news.readNowLink} className="img-content">
                      {news.image && <img src={news.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="date">{news.publishedDate}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {news.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={news.readNowLink}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          {news.readNowText}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12">
                <div className="post-content">
                  <div className="text-center py-5">
                    <p>{t.noNewsAvailable}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          {hasMoreNews && (
            <div className="see-all mt-5 text-center" data-aos="fade-up">
              <button onClick={handleLoadMore} className="btn-default-red">
                {newsData.browseMoreText}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 