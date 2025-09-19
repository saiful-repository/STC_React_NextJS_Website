'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { SwiperRef } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Navigation, EffectFade } from 'swiper/modules';
import ContactForm from '@/components/ContactForm';
import ModelViewer from '@/components/ModelViewer';
import SEOHead from '@/components/SEOHead';
import { useSolutions } from '@/lib/hooks/useSolutions';
import AOS from 'aos';
import { sanitizeHTML } from '@/lib/sanitize';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

interface SolutionsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function SolutionsPage({ params }: SolutionsPageProps) {
  const { locale } = React.use(params);
  const swiperRef = useRef<SwiperRef | null>(null);
  const { data: solutionsData, loading, error, refetch, isRefetching } = useSolutions(locale);
  const t = getTranslations(locale);
  
  // State for slide titles
  const [slideTitles, setSlideTitles] = useState({
    nextTitle: '',
    previousTitle: '',
    showNext: true,
    showPrevious: false,
  });

  // Solution titles for the slider - will be populated from API data
  const sliderSolutions = useMemo(() => solutionsData?.solutionSliders || [], [solutionsData?.solutionSliders]);

  // Function to update slide titles based on current slide
  const updateSlideTitles = (swiper: SwiperType) => {
    const currentIndex = swiper.activeIndex;
    const totalSlides = sliderSolutions.length;
    
    let nextTitle = '';
    let previousTitle = '';
    let showNext = true;
    let showPrevious = true;
    
    // Handle next slide title
    if (currentIndex === totalSlides - 1) {
      showNext = false;
    } else {
      nextTitle = sliderSolutions[currentIndex + 1]?.title || '';
    }
    
    // Handle previous slide title
    if (currentIndex === 0) {
      showPrevious = false;
    } else {
      previousTitle = sliderSolutions[currentIndex - 1]?.title || '';
    }
    
    setSlideTitles({
      nextTitle,
      previousTitle,
      showNext,
      showPrevious,
    });
  };

  // Function to handle scroll down click
  const handleScrollDown = () => {
    const solutionsDetails = document.querySelector('.solutions-details');
    if (solutionsDetails) {
      solutionsDetails.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    // Initialize slide titles for the first slide when data is available
    if (sliderSolutions.length > 0) {
      setSlideTitles({
        nextTitle: sliderSolutions[1]?.title || '',
        previousTitle: '',
        showNext: true,
        showPrevious: false,
      });
    }
  }, [sliderSolutions]);

  // Show loading state
  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingSolutionsContent}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error || !solutionsData) {
    return (
      <div className="error-container" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '50vh',
        fontSize: '1.2rem',
        color: 'red'
      }}>
        {error || t.failedToLoadSolutionsData}
      </div>
    );
  }

  return (
    <>
      {solutionsData?.seoInfo && (
        <SEOHead 
          seoInfo={solutionsData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/solutions`}
        />
      )}
      {/* Banner Section with Swiper */}
      <section className="solutions-banner">
        <div className="container-fluid px-7">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, EffectFade]}
            slidesPerView={1}
            effect="fade"
            fadeEffect={{
              crossFade: true
            }}
            speed={1000}
            // autoplay={{
            //   delay: 5000,
            //   disableOnInteraction: false,
            // }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            onInit={(swiper) => updateSlideTitles(swiper)}
            onSlideChange={(swiper) => updateSlideTitles(swiper)}
            className="solutions-banner-slider"
            data-aos="fade-down"
          >
            {sliderSolutions.map((slide, index) => (
              <SwiperSlide key={index} className="slide">
                <h2>{slide.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(slide.description) }} />
                <ModelViewer 
                  src={slide.image} 
                  alt={`3D model for ${slide.title}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="nav-slider">
            <div className="slider-arrow">
              <div className="arrow left-arrow swiper-button-prev">
                <i className="fa-solid fa-arrow-left"></i>
                {slideTitles.showPrevious && (
                  <div className="previous-slide-title">{slideTitles.previousTitle}</div>
                )}
              </div>
              <div className="arrow right-arrow swiper-button-next">
                <i className="fa-solid fa-arrow-right"></i>
                {slideTitles.showNext && (
                  <div className="next-slide-title">{slideTitles.nextTitle}</div>
                )}
              </div>
            </div>
          </div>

          <div className="content-banner" data-aos="zoom-in-up">
            <div className="fixed-circle">
              <img className="circle" src="/assets/img/circle.png" alt="circle" data-aos="zoom-in" data-aos-duration="1500" />
              <div className="text" data-aos="fade-up">
                <div dangerouslySetInnerHTML={{ __html: solutionsData.circleText }} />
                <div className="scroll-down" data-aos="fade-up" data-aos-delay="800" onClick={handleScrollDown} style={{ cursor: 'pointer' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="54" height="54" viewBox="0 0 54 54" fill="none">
                    <path d="M26.958 0C18.1995 0 11.0742 7.12532 11.0742 15.8838V38.1162C11.0742 46.8747 18.1995 54 26.958 54C35.7164 54 42.8417 46.8747 42.8417 38.1162V15.8838C42.8417 7.12532 35.7164 0 26.958 0ZM39.6019 38.1162C39.6019 45.0879 33.9296 50.7601 26.958 50.7601C19.9863 50.7601 14.3141 45.0879 14.3141 38.1162V15.8838C14.3141 8.91211 19.9863 3.23987 26.958 3.23987C33.9296 3.23987 39.6019 8.91211 39.6019 15.8838V38.1162Z" fill="white"/>
                    <path d="M26.9583 10.7422C26.0635 10.7422 25.3384 11.4673 25.3384 12.3621V19.8183C25.3384 20.7127 26.0635 21.4382 26.9583 21.4382C27.8527 21.4382 28.5782 20.7127 28.5782 19.8183V12.3621C28.5782 11.4673 27.8531 10.7422 26.9583 10.7422Z" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Details Section */}
      <section className="solutions-details">
        <div className="container-fluid px-7">
          {solutionsData.solutions.map((solution, index) => (
            <div key={index} className="row solution-row">
              <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
                <div className="solution-label">
                  <span>{solution.title}</span>
                </div>
                <h2 className="solution-title">
                  {solution.subTitle}
                </h2>
                
                <div className="solution-description">
                  <div dangerouslySetInnerHTML={{ __html: solution.firstDescription }} />
                </div>
                
                <div className="solution-features">
                  {solution.solutionServe.map((feature, featureIndex) => (
                    <div key={featureIndex} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (featureIndex + 1)}>
                      <img src={feature.icon} alt="feature icon" />
                      <div className="feature-content">
                        <p>{feature.title}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="solution-description">
                  <div dangerouslySetInnerHTML={{ __html: solution.secondDescription }} />
                </div>
                
                <div className="solution-btn">
                  <Link href={solution.contactLink} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                    <span>{solution.contactText}</span>
                  </Link>
                  <Link href={solution.readMoreLink} className="link" data-aos="fade-up" data-aos-delay="400">
                    <span>
                      {solution.readMoreText}
                      <i className="fa-solid fa-chevron-left"></i>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
                <div className="solution-image-box">
                  <img src={solution.image} alt={`${solution.title} image`} />
                  <div className="box-content">
                    {solution.solutionFeature.map((item, itemIndex) => (
                      <div key={itemIndex} className={`box-image box-img${itemIndex + 1}`} data-aos="fade-up" data-aos-delay={100 * (itemIndex + 1)}>
                        <img src={item.icon} alt="solution feature" />
                        <span>{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm locale={locale} />
    </>
  );
}