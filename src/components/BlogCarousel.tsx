'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

interface BlogPost {
  slug: string;
  title: string;
  image: string;
  readTime: string;
  date: string;
}

interface BlogCarouselProps {
  locale: string;
  title?: string;
  subtitle?: string;
  posts?: BlogPost[];
}

export default function BlogCarousel({
  locale,
  title = "Latest Blogs and Updates",
  subtitle = "Blogs",
  posts = [
    {
      slug: "importance-of-instant-alerts-in-emergency-response",
      title: "BCN Network by stc: A Smart Communications Infrastructure for Readiness and Rapid Response.",
      image: "/assets/img/blog2.png",
      readTime: "5-minute read",
      date: "15 June 2025"
    },
    {
      slug: "seamless-integration-critical-business-network-stc",
      title: "Seamless Integration: How stc's Business Critical Network Brings Together Diverse Communication Systems?",
      image: "/assets/img/blog4.png",
      readTime: "5-minute read",
      date: "15 June 2025"
    },
    {
      slug: "critical-alerts-enhance-transport-safety",
      title: "BCN by stc: The Communication Backbone for Smarter, Safer Mobility.",
      image: "/assets/img/blog3.png",
      readTime: "5-minute read",
      date: "15 June 2025"
    },
    {
      slug: "future-of-stc-fora-service",
      title: "The Future of Fawran by stc Innovations and Upcoming Advancements.",
      image: "/assets/img/blog1.png",
      readTime: "5-minute read",
      date: "15 June 2025"
    }
  ]
}: BlogCarouselProps) {
  const t = getTranslations(locale);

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
            {posts.map((post, index) => (
              <SwiperSlide key={index}>
                <div className="post-content">
                  <Link href={`/${locale}/blog/${post.slug}`} className="img-content">
                    {post.image && <img src={post.image} className="img-fluid" alt="poster" />}
                    <div className="overlay">
                      <div className="time">{post.readTime}</div>
                      <div className="date">{post.date}</div>
                    </div>
                  </Link>
                  <div className="title-post">
                    <h3>{post.title}</h3>
                    <div className="d-flex justify-content-end">
                      <Link href={`/${locale}/blog/${post.slug}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                          <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                        {t.readNow}
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Navigation buttons */}
          <div className="slider-navigation">
              <div className="swiper-button-prev"></div>
              <div className="swiper-button-next"></div>
          </div>
        </div>
        <div className="see-all mt-5 text-center" data-aos="fade-up">
          <Link href={`/${locale}/blog`} className="btn-default-red">
            {t.browseMore}
          </Link>
        </div>
      </div>
    </section>
  );
}