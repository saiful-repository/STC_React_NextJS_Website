'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { useLatestBlogs } from '@/lib/hooks/useLatestBlogs';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

interface BlogCarouselProps {
  locale: string;
}

export default function BlogCarousel({ locale }: BlogCarouselProps) {
  const t = getTranslations(locale);
  const { data: latestBlogsData, loading, error } = useLatestBlogs(locale);

  // Show loading state
  if (loading) {
    return (
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left">
            <span>Blogs</span>
            <h2>Latest Blogs and Updates</h2>
          </div>
          <div className="slider" data-aos="fade-up">
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading latest blogs...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error || !latestBlogsData) {
    return (
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left">
            <span>Blogs</span>
            <h2>Latest Blogs and Updates</h2>
          </div>
          <div className="slider" data-aos="fade-up">
            <div className="text-center py-5">
              <div className="alert alert-danger" role="alert">
                <h4>Error Loading Content</h4>
                <p>{error || 'Failed to load latest blogs. Please try again later.'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Parse the heading HTML to extract title and subtitle
  const parseHeading = (heading: string) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = heading;
    
    const spanElement = tempDiv.querySelector('span');
    const h2Element = tempDiv.querySelector('h2');
    
    return {
      subtitle: spanElement?.textContent || 'Blogs',
      title: h2Element?.textContent || 'Latest Blogs and Updates'
    };
  };

  const { subtitle, title } = parseHeading(latestBlogsData.heading);

  return (
    <section className="last-posts-section">
      <div className="container-fluid px-7">
        <div className="title" data-aos="fade-left">
          <span>{subtitle}</span>
          <h2>{title}</h2>
        </div>
        <div className="slider" data-aos="fade-up">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 4,
              }
            }}
            className="blogs-swiper"
          >
            {latestBlogsData.data.map((post, index) => {
              // Extract slug from readNowLink
              const slug = post.readNowLink.split('/').pop() || '';
              
              return (
                <SwiperSlide key={index}>
                  <div className="post-content">
                    <Link href={`/${locale}/blogs/${slug}`} className="img-content">
                      {post.image && <img src={post.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="time">{post.readingTime}</div>
                        <div className="date">{post.publishedDate}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>{post.title}</h3>
                      <div className="d-flex justify-content-end">
                        <Link href={`/${locale}/blogs/${slug}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          {post.readNowText || t.readNow}
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
          {/* Navigation buttons */}
          <div className="slider-navigation">
              <div className="swiper-button-prev"></div>
              <div className="swiper-button-next"></div>
          </div>
        </div>
        <div className="see-all mt-5 text-center" data-aos="fade-up">
          <Link href={`/${locale}/blogs`} className="btn-default-red">
            {t.browseMore}
          </Link>
        </div>
      </div>
    </section>
  );
}