'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getHomeContent, HomeContent } from '@/lib/api';
import { getProxiedUrl } from '@/lib/utils';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { useSlider } from '@/lib/hooks/useSlider';
import ClientLogos from '@/components/ClientLogos';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import ModelViewer from '@/components/ModelViewer';
import SEOHead from '@/components/SEOHead';
import CookiesPopup from '@/components/CookiesPopup';
import { sanitizeHTML } from '@/lib/sanitize';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Add type declarations for external libraries
declare global {
  interface Window {
    jQuery: unknown;
  }
}

interface HomePageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function HomePage({ params }: HomePageProps) {
  const { locale } = React.use(params);
  const [homeData, setHomeData] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const t = getTranslations(locale);

  // Custom hooks
  const { updateSlide } = useSlider(homeData?.topSlider?.length || 4); // Dynamic number of slides
  
  // Helper function to convert API link to Next.js link
  const convertApiLinkToNextLink = (apiLink: string | null | undefined): string => {
    // Handle null, undefined, or empty string cases
    if (!apiLink || typeof apiLink !== 'string') {
      return '';
    }
    
    // If the link already has a locale prefix, use it as is
    if (apiLink.startsWith('/en/') || apiLink.startsWith('/ar/')) {
      return apiLink;
    }
    // If the link doesn't have a locale prefix, add the current locale
    if (apiLink.startsWith('/')) {
      return `/${locale}${apiLink}`;
    }
    return apiLink;
  };
  
  // Swiper event handlers
  const handleSlideChange = useCallback((swiper: SwiperType) => {
    updateSlide(swiper.realIndex);
  }, [updateSlide]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const homeResponse = await getHomeContent(locale);

        if (homeResponse.success) {
          setHomeData(homeResponse.data);
        }

      } catch (error) {
        console.error('Error fetching home data:', error);
        // Fallback data structure matching the new API format
        setHomeData({
          topSlider: [
            {
              title: 'Business Critical Network by stc',
              description: 'The next generation of communications for vital sectors starts here.',
              image: '/assets/img/slide4.png',
              readMoreLink: '/solutions',
              readMoreText: 'Learn more'
            }
          ],
          videoInfo: {
            title: 'Instant Response. Secure Operations. Smart Technologies.',
            description: 'At specialized by stc, we provide advanced mission-critical communication solutions powered by the latest AI and IoT technologies.',
            video: getProxiedUrl('https://html.nexatestwp.com/stc/assets/videos/0504.mp4'),
            readMoreLink: '/about',
            readMoreText: 'Learn more'
          },
          solutions: [
            {
              title: 'Business Critical Network by STC',
              description: 'Comprehensive Coverage. Uninterrupted Communication',
              image: '/assets/img/solutions1.png',
              hoverImage: '/assets/img/hover1.glb',
              readMoreLink: '/solutions/business-critical-network',
              readMoreText: 'Read more',
              startServiceLink: '/solutions',
              startServiceText: 'Start service'
            },
            {
              title: 'Forun by stc',
              description: 'Notify. Coordinate. Control.',
              image: '/assets/img/solutions2.png',
              hoverImage: '/assets/img/hover2.glb',
              readMoreLink: '/solutions/forun',
              readMoreText: 'Read more',
              startServiceLink: '/solutions',
              startServiceText: 'Start service'
            },
            {
              title: 'Event Management Platform EMP',
              description: 'Comprehensive Overview. Full Control',
              image: '/assets/img/solutions3.png',
              hoverImage: '/assets/img/hover3.glb',
              readMoreLink: '/solutions/event-management-platform',
              readMoreText: 'Read more',
              startServiceLink: '/solutions',
              startServiceText: 'Start service'
            },
            {
              title: 'TETRA',
              description: 'Transparency. Security. Precision',
              image: '/assets/img/solutions4.png',
              hoverImage: '/assets/img/hover4.glb',
              readMoreLink: '/solutions/tetra',
              readMoreText: 'Read more',
              startServiceLink: '/solutions',
              startServiceText: 'Start service'
            }
          ],
          industry: {
            title: 'Industries',
            description: 'We support every sector that requires rapid response, secure communication, and uninterrupted operations.',
            readMoreLink: '/industries',
            readMoreText: 'Read more',
            industries: []
          },
          faq: {
            description: 'Your Questions Answered Here.',
            faqs: []
          },
          seoInfo: {
            metaTitle: 'Home - Specialized by STC',
            metaDescription: 'Explore advanced mission-critical communication solutions powered by the latest AI and IoT technologies.',
            metaKeywords: 'STC, communication solutions, mission-critical, AI, IoT',
            metaRobot: 'index, follow'
          }
        });

      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [locale]);

  // Initialize AOS
  useEffect(() => {
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out',
        disable: 'mobile'
      });
    }
  }, []);


  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingHomeContent}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {homeData?.seoInfo && (
        <SEOHead 
          seoInfo={homeData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}`}
        />
      )}
      
      {/* Slider Section */}
      <section className="slider-section" suppressHydrationWarning>
        <div className="slider-container container-fluid px-7" data-aos="fade-up">
          <div className="slider-wrapper">
            <Swiper
              modules={[Pagination, EffectFade]}
              effect="fade"
              fadeEffect={{
                crossFade: true
              }}
              speed={1000}
              slidesPerView={1}
              spaceBetween={0}
              loop={homeData?.topSlider && homeData.topSlider.length > 1}
              // autoplay={{
              //   delay: 5000,
              //   disableOnInteraction: false,
              // }}
              pagination={{
                clickable: true,
                el: '.slider-dots',
                bulletClass: 'dot',
                bulletActiveClass: 'active',
              }}
              onSlideChange={handleSlideChange}
              className="main-slider"
            >
              {homeData?.topSlider?.map((slide, index) => {
                const slideLink = convertApiLinkToNextLink(slide.readMoreLink);
                return (
                  <SwiperSlide key={`slide-${slide.title}-${index}`}>
                    <div className="slide">
                      <div className="slide-image">
                        {slide.image && <img src={slide.image} alt={slide.title} />}
                      </div>
                      <div className="slide-overlay">
                        <div className="slide-content">
                          <h2 className="slide-title">{slide.title}</h2>
                          <div 
                            className="slide-subtitle"
                            dangerouslySetInnerHTML={{ __html: sanitizeHTML(slide.description) }}
                          />
                          <Link href={slideLink} className="btn-default-red">
                            <span>{slide.readMoreText}</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
            <div className="slider-dots">
              {homeData?.topSlider?.map((_, index) => (
                <button key={index} className={`dot ${index === 0 ? 'active' : ''}`} data-slide={index}></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-lg-6" data-aos="fade-left">
              <div className="about-video">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  preload="auto"
                  onLoadedData={(e) => {
                    const video = e.target as HTMLVideoElement;
                    video.play().catch(error => {
                      console.log('Autoplay prevented:', error);
                    });
                  }}
                >
                  {homeData?.videoInfo?.video && <source src={homeData?.videoInfo?.video} type="video/mp4" />}
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-right">
              <div className="about-content">
                <h1 className="about-title">
                  {homeData?.videoInfo?.title}
                </h1>
                <div 
                  className="about-subtitle"
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(homeData?.videoInfo?.description || '') }}
                />
                <Link href={convertApiLinkToNextLink(homeData?.videoInfo?.readMoreLink || '/about')} className="btn-default-red">
                  <span>{homeData?.videoInfo?.readMoreText || 'Learn more'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container-fluid p-0">
          <div className="title px-7 mb-5" data-aos="fade-up">
            <h2>{homeData?.solutionHeading || 'Our Services'}</h2>
          </div>
          {/* Desktop Features Grid */}
          <div className="slider">
            <Swiper
              modules={[Navigation, Autoplay]}
              speed={1000}
              slidesPerView={4}
              spaceBetween={10}
              loop={false}
              navigation={{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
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
                  slidesPerView: 4,
                  spaceBetween: 30,
                }
              }}
              className="features-swiper"
            >
              {homeData?.solutions?.map((solution, index) => (
                <SwiperSlide key={index}>
                  <div className="feature-box">
                    <div className="feature-bg">
                      {solution.image && <img src={solution.image} alt={solution.title} />}
                    </div>
                    <div className="feature-overlay">
                      <div className="hover-image">
                        {solution.hoverImage && (
                          <ModelViewer 
                            src={solution.hoverImage} 
                            alt="3D hover image"
                          />
                        )}
                      </div>
                      <div className="feature-content">
                        <div className="feature-number">{(index + 1).toString().padStart(2, '0')}</div>
                        <h3 className="feature-title">{solution.title}</h3>
                        <div 
                          className="feature-subtitle"
                          dangerouslySetInnerHTML={{ __html: sanitizeHTML(solution.description) }}
                        />
                        <div className="feature-buttons">
                          <Link href={convertApiLinkToNextLink(solution.readMoreLink)} className="btn-default-white">
                            <span>{solution.readMoreText}</span>
                          </Link>
                          <Link href={convertApiLinkToNextLink(solution.startServiceLink)} className="link-default">
                            <span>{solution.startServiceText}</span>
                            <i className="fas fa-chevron-left"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Navigation Buttons - Only show if more than 4 solutions */}
            {homeData?.solutions && homeData.solutions.length > 4 && (
              <div className="features-navigation">
                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <ClientLogos locale={locale} />

      {/* Sectors Section */}
      <section className="sectors-section" id="sectors">
        {/* Desktop Sectors Grid */}
        <div className="container d-none d-lg-block">
          <div className="row sectors-grid">
            {/* Left Column */}
            <div className="col-lg-3 sectors-column">
              {homeData?.industry?.industries?.slice(0, 3).map((industry, index) => {
                const aosAnimations = ['fade-down', 'fade-left', 'fade-up'];
                return (
                  <Link key={index} href={convertApiLinkToNextLink(industry.readMoreLink)} className="sector-card" data-aos={aosAnimations[index]}>
                    {industry.shortImage && <img src={industry.shortImage} alt={industry.title} />}
                    <div className="sector-content">
                      <button className="sector-icon">
                        <i className="fas fa-arrow-left"></i>
                      </button>
                      <h3>{industry.title}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
            
            {/* Center Column */}
            <div className="col-lg-6 sectors-column center-column">
              <div className="sectors-grid-center">
                {homeData?.industry?.industries?.slice(3, 7).map((industry, index) => {
                  const aosAnimations = ['fade-down', 'fade-down', 'fade-up', 'fade-up'];
                  return (
                    <Link key={index} href={convertApiLinkToNextLink(industry.readMoreLink)} className="sector-card" data-aos={aosAnimations[index]}>
                      {industry.longImage && <img src={industry.longImage} alt={industry.title} />}
                      <div className="sector-content">
                        <button className="sector-icon">
                          <i className="fas fa-arrow-left"></i>
                        </button>
                        <h3>{industry.title}</h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
              {/* Center Circle */}
              <div className="ellipse-2"></div>
              <div className="center-circle">
                <h2>{homeData?.industry?.title}</h2>
                <div 
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(homeData?.industry?.description || '') }}
                />
                <Link href={convertApiLinkToNextLink(homeData?.industry?.readMoreLink || '/industries')} className="btn-default-red">
                  <span>{homeData?.industry?.readMoreText || 'Read More'}</span>
                </Link>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="col-lg-3 sectors-column">
              {homeData?.industry?.industries?.slice(7).map((industry, index) => {
                const aosAnimations = ['fade-down', 'fade-right', 'fade-up'];
                return (
                  <Link key={index} href={convertApiLinkToNextLink(industry.readMoreLink)} className="sector-card" data-aos={aosAnimations[index]}>
                    {industry.shortImage && <img src={industry.shortImage} alt={industry.title} />}
                    <div className="sector-content">
                      <button className="sector-icon">
                        <i className="fas fa-arrow-left"></i>
                      </button>
                      <h3>{industry.title}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Sectors Slider */}
        <div className="container d-lg-none">
          <div className="section-header text-center mb-4">
            <h2 className="section-title">{homeData?.industry?.title}</h2>
            <div 
              className="section-subtitle"
              dangerouslySetInnerHTML={{ __html: sanitizeHTML(homeData?.industry?.description || '') }}
            />
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            speed={1000}
            slidesPerView={1.5}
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
              '768': {
                slidesPerView: 3.5,
                spaceBetween: 30,
              },
              '480': {
                slidesPerView: 3.5,
                spaceBetween: 10,
              }
            }}
            className="sectors-swiper"
          >
            {homeData?.industry?.industries?.map((industry, index) => (
              <SwiperSlide key={index}>
                <Link href={convertApiLinkToNextLink(industry.readMoreLink)} className="mobile-sector-card">
                  {industry.shortImage && <img src={industry.shortImage} alt={industry.title} />}
                  <div className="sector-content">
                    <h3>{industry.title}</h3>
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="slider-navigation">
              <div className="swiper-button-prev"></div>
              <div className="swiper-button-next"></div>
            </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ 
        title={
          <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(homeData?.faq?.description || '') }} />
        } 
        faqs={homeData?.faq?.faqs?.map((faq, index) => ({
          id: index + 1,
          question: faq.question,
          answer: faq.answer
        })) || []} 
      />

      {/* Contact Form */}
      <ContactForm locale={locale} />

      {/* Cookies Popup */}
      <CookiesPopup locale={locale} />
    </>
  );
} 