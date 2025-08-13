'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ContactForm from '@/components/ContactForm';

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

  // Blog data
  const blogData = [
    {
      id: 'importance-of-instant-alerts-in-emergency-response',
      title: 'BCN Network by stc: A Smart Communications Infrastructure for Readiness and Rapid Response.',
      image: '/assets/img/blog2.png',
      date: '15 June 2025',
      readTime: '5-minute read'
    },
    {
      id: 'seamless-integration-critical-business-network-stc',
      title: 'Seamless Integration: How stc\'s Business Critical Network Brings Together Diverse Communication Systems?',
      image: '/assets/img/blog4.png',
      date: '15 June 2025',
      readTime: '5-minute read'
    },
    {
      id: 'critical-alerts-enhance-transport-safety',
      title: 'BCN by stc: The Communication Backbone for Smarter, Safer Mobility.',
      image: '/assets/img/blog3.png',
      date: '15 June 2025',
      readTime: '5-minute read'
    },
    {
      id: 'future-of-stc-fora-service',
      title: 'The Future of Fawran by stc Innovations and Upcoming Advancements.',
      image: '/assets/img/blog1.png',
      date: '15 June 2025',
      readTime: '5-minute read'
    }
  ];

  return (
    <>
      <section className="blog-section">
        <div className="container">
          <div className="last-post-added" data-aos="fade-up">
            <h2 className="title">
              Seamless Integration: How stc&apos;s Business Critical Network Brings Together Diverse Communication Systems?
            </h2>
            <Link href={`/${locale}/blog/seamless-integration-critical-business-network-stc`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Read now
            </Link>
          </div>
          <div className="post-content" data-aos="zoom-in-up">
            <Link href={`/${locale}/blog/seamless-integration-critical-business-network-stc`} className="img-content">
              <img src="/assets/img/blog4.png" className="img-fluid" alt="poster" />
              <div className="overlay">
                <div className="time">5-minute read</div>
                <div className="date">15 June 2025</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Last Posts Section */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title" data-aos="fade-left">
            <span>Blogs</span>
            <h2>
              Latest Blogs and Updates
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
              {blogData.map((blog) => (
                <SwiperSlide key={blog.id}>
                  <div className="post-content">
                    <Link href={`/${locale}/blog/${blog.id}`} className="img-content">
                      {blog.image && <img src={blog.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="time">{blog.readTime}</div>
                        <div className="date">{blog.date}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {blog.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={`/${locale}/blog/${blog.id}`}>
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
            <Link href={`/${locale}/blog`} className="btn-default-red">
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