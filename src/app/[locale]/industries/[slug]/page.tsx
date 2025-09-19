'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { useIndustryDetails } from '@/lib/hooks/useIndustryDetails';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { sanitizeHTML } from '@/lib/sanitize';

interface IndustryPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function IndustryPage({ params }: IndustryPageProps) {
  const { locale, slug } = React.use(params);
  const { data, loading, error } = useIndustryDetails(slug, locale);
  const t = getTranslations(locale);

  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingIndustryDetails}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    if (error?.includes('404') || error?.includes('not found')) {
      notFound();
    }
    
    return (
      <div className="container-fluid px-5 py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="alert alert-danger" role="alert">
              {error || t.failedToLoadIndustryDetails}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {data?.seoInfo && (
        <SEOHead 
          seoInfo={data.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/industries/${slug}`}
        />
      )}
      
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
                {data.title}
              </span>
            </div>
          </div>
          <div className="img-content" data-aos="fade-up">
            <img src={data.bannerImage} className="img-fluid" alt={`${slug}-banner`} />
            <div className="content">
              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.description) }} />
              <Link href={data.contactUsLink} className="btn-default-red">
                <span>{data.contactUsText}</span>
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
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.aboutSectorFirstDescription) }} />
              </div>
            </div>
            <div className="col-md-6" data-aos="fade-right">
              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.aboutSectorSecondDescription) }} />
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="industry-solutions">
        <div className="container-fluid px-7">
          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Navigation, EffectFade]}
              loop={true}
              effect="fade"
              fadeEffect={{
                crossFade: true
              }}
              navigation={{
                nextEl: '.industry-swiper-button-next',
                prevEl: '.industry-swiper-button-prev',
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              speed={1000}
              slidesPerView={1}
            >
              {data.whatDoWeFace.data.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="item">
                    <div className="row">
                      <div className="col-lg-5 col-md-6">
                        <div className="content">
                          <div className="title-industry">
                            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.whatDoWeFace.description) }} />
                          </div>
                          <ul className="list-unstyled">
                            <li>
                              <div className="box">
                                {item.problemTitle}
                              </div>
                              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(item.problemDescription) }} />
                            </li>
                            <li>
                              <div className="box">
                                {item.solutionTitle}
                              </div>
                              <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(item.solutionDescription) }} />
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-lg-7 col-md-6">
                        <div className="img-content">
                          <img src={item.image} className="img-fluid" alt={`${slug}-slider`} />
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
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.realWorldUseCase.description) }} />
              </div>
            </div>
          </div>
          <div className="fact-content d-flex gap-3 align-items-center" data-aos="fade-up">
            {data.realWorldUseCase.data.map((item, index) => (
              <div key={index} className="box">
                <div className="img-content">
                  <img src={item.icon} className="img-fluid" alt={`${slug}-fact`} />
                </div>
                <h3>
                  {item.title}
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