'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { useBlogContent } from '@/lib/hooks/useBlogContent';
import { sanitizeHTML } from '@/lib/sanitize';

interface BlogPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function BlogPage({ params }: BlogPageProps) {
  const { locale } = React.use(params);
  const { data: blogData, loading, error } = useBlogContent(locale);
  const t = getTranslations(locale);
  const [itemsToShow, setItemsToShow] = useState(4);

  const handleLoadMore = () => {
    setItemsToShow((prev) => prev + 4);
  };

  const displayedBlogs = blogData?.latest.data?.slice(0, itemsToShow) || [];
  const hasMoreBlogs = blogData?.latest.data && itemsToShow < blogData.latest.data.length;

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
          <div className="row" data-aos="fade-up">
            {displayedBlogs.length > 0 ? (
              displayedBlogs.map((blog, index) => (
                <div key={index} className="col-12 col-md-6 col-lg-3 mb-4">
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
                </div>
              ))
            ) : (
              <div className="col-12">
                <div className="post-content">
                  <div className="text-center py-5">
                    <p>{t.noBlogsAvailable}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          {hasMoreBlogs && (
            <div className="see-all mt-5 text-center" data-aos="fade-up">
              <button onClick={handleLoadMore} className="btn-default-red">
                {blogData.browseMoreText}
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