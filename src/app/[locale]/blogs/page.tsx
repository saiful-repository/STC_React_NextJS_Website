'use client';

import React from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { useBlogContent } from '@/lib/hooks/useBlogContent';
import { sanitizeHTML } from '@/lib/sanitize';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface BlogPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function BlogPage({ params }: BlogPageProps) {
  const { locale } = React.use(params);
  const { data: blogData, loading, error } = useBlogContent(locale);
  const t = getTranslations(locale);

  // Show loading state
  if (loading) {
    return (
      <>
        {blogData?.seoInfo && (
          <SEOHead 
            seoInfo={blogData.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/blogs`}
          />
        )}
        <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingBlogsContent}</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  // Show error state
  if (error || !blogData) {
    return (
      <>
        {blogData?.seoInfo && (
          <SEOHead 
            seoInfo={blogData.seoInfo} 
            locale={locale}
            canonicalUrl={`/${locale}/blogs`}
          />
        )}
        <div className="container-fluid px-7 py-5">
          <div className="row justify-content-center">
            <div className="col-12 text-center">
              <div className="alert alert-danger" role="alert">
                <h4>{t.errorLoadingBlogContent}</h4>
                <p>{error || t.failedToLoadBlogContent}</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {blogData?.seoInfo && (
        <SEOHead 
          seoInfo={blogData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/blogs`}
        />
      )}
      <section className="blog-section">
        <div className="container">
          <div className="last-post-added" data-aos="fade-up">
            <h2 className="title">
              {blogData.title}
            </h2>
            <Link href={blogData.readNowLink}>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              {blogData.readNowText}
            </Link>
          </div>
          <div className="post-content" data-aos="zoom-in-up">
            <Link href={blogData.readNowLink} className="img-content">
              <img src={blogData.image} className="img-fluid" alt="poster" />
              <div className="overlay">
                <div className="time">{blogData.readingTime}</div>
                <div className="date">{blogData.publishedDate}</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Last Posts Section */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left">
            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(blogData.latest.heading) }} />
          </div>
          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={false}
              pagination={{ clickable: true }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
                1200: {
                  slidesPerView: 4,
                }
              }}
            >
              {blogData.latest.data.map((blog, index) => (
                <SwiperSlide key={index}>
                  <div className="post-content">
                    <Link href={blog.readNowLink} className="img-content">
                      {blog.image && <img src={blog.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="time">{blog.readingTime}</div>
                        <div className="date">{blog.publishedDate}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {blog.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={blog.readNowLink}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          {blog.readNowText}
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="see-all mt-5 text-center" data-aos="fade-up">
            <Link href={blogData.browseMoreLink} className="btn-default-red">
              {blogData.browseMoreText}
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 