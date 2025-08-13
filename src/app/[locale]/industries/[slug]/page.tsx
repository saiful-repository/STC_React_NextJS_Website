'use client';

import React from 'react';
import Link from 'next/link';
import { industriesData } from '@/data/mock/industries';
import { notFound } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ContactForm from '@/components/ContactForm';

interface IndustryPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function IndustryPage({ params }: IndustryPageProps) {
  const { locale, slug } = React.use(params);
  const industry = industriesData[slug];

  if (!industry) {
    notFound();
  }

  return (
    <>
      {/* Industry Banner */}
      <div className="industry-banner">
        <div className="container">
          {/* Breadcrumb */}
          <div className="breadcrumb-section" data-aos="fade-left">
            <div className="links">
              <Link href={`/${locale}`}>
                {locale === 'ar' ? 'الرئيسية' : 'Home'}
              </Link>
              <span><i className="fa-solid fa-chevron-left"></i></span>
              <Link href={`/${locale}/industries`}>
                {locale === 'ar' ? 'القطاعات' : 'Industries'}
              </Link>
              <span><i className="fa-solid fa-chevron-left"></i></span>
              <span className="current">
                {industry.title}
              </span>
            </div>
          </div>
          <div className="img-content" data-aos="fade-up">
            <img src={industry.banner_image} className="img-fluid" alt={`${industry.title}-banner`} />
            <div className="content">
              <span className="theme-text">
                {locale === 'ar' ? `في قطاع ${industry.title}` : `In the ${industry.title} sector.`}
              </span>
              <h1>
                {industry.subtitle}
              </h1>
              <Link href={`/${locale}/contact`} className="btn-default-red">
                <span>{locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Industry About */}
      <section className="industry-about">
        <div className="container">
          <div className="row">
            <div className="col-md-6" data-aos="fade-left">
              <div className="title-industry">
                <span>
                  {locale === 'ar' ? `حول قطاع ${industry.title}` : `About the ${industry.title} sector`}
                </span>
                <h2>
                  {industry.about_title || `${industry.title} solutions for enhanced operations`}
                </h2>
              </div>
            </div>
            <div className="col-md-6" data-aos="fade-right">
              <p>
                {industry.about}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="industry-solutions">
        <div className="container-fluid px-7">
          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Navigation]}
              loop={true}
              navigation={{
                nextEl: '.industry-swiper-button-next',
                prevEl: '.industry-swiper-button-prev',
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              speed={1000}
              spaceBetween={30}
              slidesPerView={1}
            >
              {industry.solutions.map((solution) => (
                <SwiperSlide key={solution.id}>
                  <div className="item">
                    <div className="row">
                      <div className="col-lg-5 col-md-6">
                        <div className="content">
                          <div className="title-industry">
                            <span>
                              {locale === 'ar' ? 'ما الذي نواجهه؟ وكيف نعالجه؟' : 'What do we face? And how do we address it?'}
                            </span>
                            <h2>
                              {locale === 'ar' ? 'لكل تحدٍ... نقدم الحل الأنسب.' : 'For every challenge... we provide the most suitable solution.'}
                            </h2>
                          </div>
                          <ul className="list-unstyled">
                            <li>
                              <div className="box">
                                {locale === 'ar' ? 'المشكلة' : 'The problem'}
                              </div>
                              <p>
                                {solution.problem}
                              </p>
                            </li>
                            <li>
                              <div className="box">
                                {locale === 'ar' ? 'الحل' : 'The solution'}
                              </div>
                              <p>
                                {solution.description}
                              </p>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-lg-7 col-md-6">
                        <div className="img-content">
                          <img src={solution.image} className="img-fluid" alt={`${industry.title}-slider`} />
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Navigation Buttons */}
            <div className="slider-navigation industry-slider-navigation">
              <div className="swiper-button-prev industry-swiper-button-prev"></div>
              <div className="swiper-button-next industry-swiper-button-next"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Fact */}
      <section className="industry-fact">
        <div className="container-fluid px-7">
          <div className="row justify-content-center align-items-center text-center" data-aos="fade-up">
            <div className="col-lg-6">
              <div className="title-industry">
                <h2>
                  {locale === 'ar' ? 'حالات الاستخدام الحقيقية' : 'Real-world use cases'}
                </h2>
                <p>
                  {industry.use_cases_description || `${industry.title} solutions that enhance operational efficiency and security across all environments.`}
                </p>
              </div>
            </div>
          </div>
          <div className="fact-content d-flex gap-3 align-items-center" data-aos="fade-up">
            {industry.facts.map((fact) => (
              <div key={fact.id} className="box">
                <div className="img-content">
                  <img src={fact.icon} className="img-fluid" alt={`${industry.title}-fact`} />
                </div>
                <h3>
                  {fact.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 