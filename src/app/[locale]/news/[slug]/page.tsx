'use client';

import React from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { useNewsDetails } from '@/lib/hooks/useNewsDetails';
import { sanitizeHTML } from '@/lib/sanitize';

interface NewsArticlePageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { locale, slug } = React.use(params);
  const { data: newsDetails, loading, error } = useNewsDetails(slug, locale);
  const t = getTranslations(locale);

  // Show loading state
  if (loading) {
    return (
      <>
        {newsDetails?.seoInfo && (
          <SEOHead 
            seoInfo={newsDetails.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/news/${slug}`}
          />
        )}
        <div className="container-fluid px-7 py-5">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Show error state
  if (error || !newsDetails) {
    return (
      <>
        {newsDetails?.seoInfo && (
          <SEOHead 
            seoInfo={newsDetails.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/news/${slug}`}
          />
        )}
        <div className="container-fluid px-7 py-5">
          <div className="text-center">
            <h3>{t.errorLoadingNewsDetails}</h3>
            <p>{error || t.failedToLoadNewsDetails}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {newsDetails?.seoInfo && (
        <SEOHead 
          seoInfo={newsDetails.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/news/${slug}`}
        />
      )}
      {/* News Banner */}
      <section className="news-banner">
        {newsDetails.image && <img src={newsDetails.image} className="img-fluid" alt="poster" />}
        <h2 className="title">
          {newsDetails.title}
        </h2>
      </section>
      
      {/* News Single Section */}
      <section className="blog-section blog-single-section news-single-section">
        <div className="blog-content-text" data-aos="fade-up">
          <div className="container-fluid px-7">
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: sanitizeHTML(newsDetails.description) }} />
          </div>
        </div>
      </section>

      {/* Last Posts Section with Swiper */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title d-flex" data-aos="fade-up">
            <h2>
              {newsDetails.otherNews.heading}
            </h2>
            <Link href={`/${locale}/news`} className="btn-default-red">
              {locale === 'ar' ? 'تصفح المزيد' : 'Browse more'}
            </Link>
          </div>
          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 30,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 30,
                },
              }}
            >
              {newsDetails.otherNews.data && newsDetails.otherNews.data.length > 0 ? (
                newsDetails.otherNews.data.map((news, index) => (
                  <SwiperSlide key={index}>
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
                  </SwiperSlide>
                ))
              ) : (
                <SwiperSlide>
                  <div className="post-content">
                    <div className="text-center py-5">
                      <p>{t.noOtherNewsAvailable}</p>
                    </div>
                  </div>
                </SwiperSlide>
              )}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 