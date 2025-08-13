'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ContactForm from '@/components/ContactForm';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface NewsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function NewsPage({ params }: NewsPageProps) {
  const { locale } = React.use(params);

  // News data
  const newsData = [
    {
      id: 'specialized-by-stc-showcases-readiness-during-hajj-season',
      title: 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-2.png',
      date: '15 June 2025'
    },
    {
      id: 'specialized-by-stc-supports-hajj-season-with-advanced-readiness',
      title: 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-1.png',
      date: '15 June 2025'
    },
    {
      id: 'integrated-future-critical-communications-leap-2025',
      title: 'Toward an integrated future for critical communications… Our participation in LEAP 2025',
      image: '/assets/img/news-3.png',
      date: '15 June 2025'
    },
    {
      id: 'stc-specialized-launches-bcn-for-vital-sector-continuity',
      title: 'STC Specialized launches the Business Critical Network (BCN) to support operational continuity in vital sectors.',
      image: '/assets/img/news-4.png',
      date: '15 June 2025'
    }
  ];

  return (
    <>
      <section className="blog-section news-section">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-md-6">
              <div className="last-post-added" data-aos="fade-up">
                <div className="date">15 June 2025</div>
                <div className="status">Latest News</div>
                <h2 className="title">
                  We support the Hajj season with advanced communication readiness and operational expertise
                </h2>
                <Link href={`/${locale}/news/specialized-by-stc-showcases-readiness-during-hajj-season`} className="btn-default-red">
                  <span>Read now</span>
                </Link>
              </div>          
            </div>
            <div className="col-md-6">
              <div className="post-content" data-aos="fade-down">
                <img src="/assets/img/new-image2.png" className="img-fluid" alt="poster" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Last Posts Section */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left">
            <span>News</span>
            <h2>
              Latest News and Updates
            </h2>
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
              {newsData.map((news) => (
                <SwiperSlide key={news.id}>
                  <div className="post-content">
                    <Link href={`/${locale}/news/${news.id}`} className="img-content">
                      {news.image && <img src={news.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="date">{news.date}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {news.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={`/${locale}/news/${news.id}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          Read now
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="see-all mt-5 text-center" data-aos="fade-up">
            <Link href={`/${locale}/news`} className="btn-default-red">
              Browse more
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 