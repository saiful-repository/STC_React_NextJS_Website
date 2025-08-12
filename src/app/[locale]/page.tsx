'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getHomeContent, getPartnerContent, HomeContent, PartnerContent } from '@/lib/api';
import { isArabic } from '@/lib/utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { useSlider } from '@/lib/hooks/useSlider';
import { useTheme } from '@/lib/hooks/useTheme';
import { useForm } from '@/lib/hooks/useForm';
import ClientLogos from '@/components/ClientLogos';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Add type declarations for external libraries
declare global {
  interface Window {
    jQuery: unknown;
    AOS: {
      init: (config?: any) => void;
    };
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
  const [partnerData, setPartnerData] = useState<PartnerContent | null>(null);
  const [loading, setLoading] = useState(true);

  // Home page FAQ data
  const homeFAQs = [
    {
      id: 1,
      question: "Are the services suitable for small and large companies?",
      answer: "Yes, all our services are designed to meet the needs of companies of all sizes. Whether you manage a small startup or a large multi-site corporation, specialized by stc solutions enables you to improve internal communication, organize field operations, and increase productivity efficiently. We offer features such as Push-To-Talk (PTT) calls, encrypted communications, and support for mobile teams, fully compatible with Saudi systems."
    },
    {
      id: 2,
      question: "Can the services be customized to suit my company's requirements?",
      answer: "Certainly. At specialized by stc, we offer highly customizable solutions tailored to your business needs. You can select the features that suit you, specify the number of users, and integrate the service with your existing systems for optimal performance."
    },
    {
      id: 3,
      question: "What is the cost of specialized by stc services?",
      answer: "The cost of services depends on several factors, such as the type of package, number of users, data volume, and the level of customization required. For a detailed and tailored quote that suits your needs, please contact us via the unified number 909 or through the \"Contact Us\" page."
    },
    {
      id: 4,
      question: "How can I contact technical support or submit a complaint?",
      answer: "To contact customer service or submit complaints, please call 909 or send an email to: care@stcsc.sa. For maintenance support, you can call: 0515448000 or email us at: servicecentercare@stcsc.sa"
    },
    {
      id: 5,
      question: "Can the services be integrated with the existing communication infrastructure?",
      answer: "Yes, our services can be easily integrated with existing communication systems without the need for major modifications. Our solutions are flexible and adaptable to different infrastructures, helping to accelerate deployment and reduce operational costs."
    },
    {
      id: 6,
      question: "Is my company's data secure with specialized by stc?",
      answer: "Yes, we guarantee the highest security standards. All communications are encrypted using advanced protection protocols, and we fully comply with all data protection regulations approved in the Kingdom of Saudi Arabia. Your data is safeguarded and secure with us every step of the way."
    }
  ];
  
  // Custom hooks
  const { currentSlide, updateSlide } = useSlider(4); // 4 slides in main slider
  
  // Swiper event handlers
  const handleSlideChange = useCallback((swiper: any) => {
    updateSlide(swiper.realIndex);
    console.log('Slide changed to:', swiper.realIndex);
    console.log('Active slide element:', swiper.slides[swiper.activeIndex]);
  }, [updateSlide]);
  
  const handleSlideChangeTransitionStart = useCallback(() => {
    // Handle transition start if needed
    console.log('Slide transition started');
  }, []);
  
  const handleSlideChangeTransitionEnd = useCallback(() => {
    // Handle transition end if needed
    console.log('Slide transition ended');
  }, []);
  const { isDarkTheme, toggleTheme } = useTheme();
  const { formData, errors, isSubmitting, updateField, handleSubmit } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [homeResponse, partnerResponse] = await Promise.all([
          getHomeContent(locale),
          getPartnerContent(locale)
        ]);

        if (homeResponse.success) {
          setHomeData(homeResponse.data);
        }

        if (partnerResponse.success) {
          setPartnerData(partnerResponse.data);
        }
      } catch (error) {
        console.error('Error fetching home data:', error);
        setHomeData({
          title: 'Specialized by STC',
          subtitle: 'Leadership in communications. Specialization in solutions.',
          description: 'We provide cutting-edge communication solutions designed specifically for critical operations and specialized applications.',
          banner_image: '/assets/img/banner.png'
        });
        setPartnerData({
          title: 'Our Partners',
          subtitle: 'Trusted by leading organizations worldwide',
          partners: []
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

  // Debug slider initialization
  useEffect(() => {
    if (typeof window !== 'undefined') {
      console.log('Slider section found:', document.querySelector('.slider-section'));
      console.log('Main slider found:', document.querySelector('.main-slider'));
      console.log('Active slide found:', document.querySelector('.swiper-slide-active'));
    }
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
    
      {/* Slider Section */}
      <section className="slider-section" suppressHydrationWarning>
        <div className="slider-container container-fluid px-7" data-aos="fade-up">
          <div className="slider-wrapper">
            <Swiper
              modules={[Pagination, Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{
                crossFade: true
              }}
              speed={1000}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                el: '.slider-dots',
                bulletClass: 'dot',
                bulletActiveClass: 'active',
              }}
              // navigation={{
              //   nextEl: '.swiper-button-next',
              //   prevEl: '.swiper-button-prev',
              // }}
              onSlideChange={handleSlideChange}
              onSlideChangeTransitionStart={handleSlideChangeTransitionStart}
              onSlideChangeTransitionEnd={handleSlideChangeTransitionEnd}
              className="main-slider"
            >
              <SwiperSlide>
                <div className="slide">
                  <div className="slide-image">
                    <img src="/assets/img/slide4.png" alt="Critical Communications Network by STC" />
                  </div>
                  <div className="slide-overlay">
                    <div className="slide-content">
                      <h2 className="slide-title">Business Critical Network by stc</h2>
                      <p className="slide-subtitle">
                        The next generation of communications for vital sectors starts here.
                      </p>
                      <Link href={`/${locale}/solutions/business-critical-network`} className="btn-default-red">
                        <span>Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="slide">
                  <div className="slide-image">
                    <img src="/assets/img/slide1.webp" alt="Forun" />
                  </div>
                  <div className="slide-overlay">
                    <div className="slide-content">
                      <h2 className="slide-title">Forun by stc </h2>
                      <p className="slide-subtitle">
                        Forun empowers sectors to efficiently handle urgent situations through instant, secure, and effective communication.
                      </p>
                      <Link href={`/${locale}/solutions/forun`} className="btn-default-red">
                        <span>Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="slide">
                  <div className="slide-image">
                    <img src="/assets/img/slide3.png" alt=" Event Management Platform " />
                  </div>
                  <div className="slide-overlay">
                    <div className="slide-content">
                      <h2 className="slide-title"> Event Management Platform </h2>
                      <p className="slide-subtitle">
                         A unified platform that empowers you to take smart, immediate control of incidents from the very first minute.
                      </p>
                      <Link href={`/${locale}/solutions/event-management-platform`} className="btn-default-red">
                        <span>Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="slide">
                  <div className="slide-image">
                    <img src="/assets/img/slide2.png" alt="Tetra " />
                  </div>
                  <div className="slide-overlay">
                    <div className="slide-content">
                      <h2 className="slide-title">Tetra </h2>
                      <p className="slide-subtitle">
                        Ensures secure, encrypted, and efficient communication in any environment reliably serving you when it matters most.
                      </p>
                      <Link href={`/${locale}/solutions/tetra`} className="btn-default-red">
                        <span>Learn more</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
            <div className="slider-dots">
              <button className="dot active" data-slide="0"></button>
              <button className="dot" data-slide="1"></button>
              <button className="dot" data-slide="2"></button>
              <button className="dot" data-slide="3"></button>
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
                <video autoPlay muted loop playsInline>
                  <source src="https://html.nexatestwp.com/stc/assets/videos/0504.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-right">
              <div className="about-content">
                <h1 className="about-title">
                  Instant Response. Secure Operations. Smart Technologies.
                </h1>
                <p className="about-subtitle">
                  At specialized by stc, we provide advanced mission-critical communication solutions powered by the latest AI and IoT technologies. Our aim is to empower vital sectors to achieve the highest levels of safety, efficiency, and responsiveness. We deliver a reliable communication infrastructure that ensures effective team coordination and rapid response especially in the most critical moments.
                </p>
                <Link href={`/${locale}/about`} className="btn-default-red">
                  <span>Learn more</span>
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
            <h2>Our Services</h2>
          </div>
          {/* Desktop Features Grid */}
          <div className="slider">
            <Swiper
              modules={[Navigation, Autoplay]}
              speed={1000}
              slidesPerView={4}
              spaceBetween={10}
              loop={false}
              // autoplay={{
              //   delay: 5000,
              //   disableOnInteraction: false,
              // }}
              navigation={{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
              }}
              breakpoints={{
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
              <SwiperSlide>
                <div className="feature-box">
                  <div className="feature-bg">
                    <img src="/assets/img/box2.png" alt="feature background" />
                  </div>
                  <div className="feature-overlay">
                    <div className="hover-image">
                    {/* <iframe src="https://cdpn.io/pen/debug/NPGaazN?authentication_hash=LDAmdWvamPZr" style={{width: '100%', height: '400px', border: 'none'}}></iframe> */}
                      <img 
                        src="/assets/img/hover2.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'cover' }} />
                    </div>
                    <div className="feature-content">
                      <div className="feature-number">02</div>
                      <h3 className="feature-title">Tetra </h3>
                      <p className="feature-subtitle">
                        Tetra ensures continuous field readiness at every critical moment.
                        An ideal solution for security operations and emergencies in complex environments.
                      </p>
                      <div className="feature-buttons">
                        <Link href={`/${locale}/solutions/tetra`} className="btn-default-white">
                          <span>Read more </span>
                        </Link>
                        <Link href={`/${locale}/solutions`} className="link-default">
                          <span>Start the service</span>
                          <i className="fas fa-chevron-left"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="feature-box">
                  <div className="feature-bg">
                    <img src="/assets/img/box4.png" alt="feature background" />
                  </div>
                  <div className="feature-overlay">
                    <div className="hover-image">
                      <img 
                        src="/assets/img/hover4.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'cover' }} />
                    </div>
                    <div className="feature-content">
                      <div className="feature-number">01</div>
                      <h3 className="feature-title">Business Critical Network by stc</h3>
                      <p className="feature-subtitle">
                        An encrypted, dedicated, and AI-powered network, keeping you always at the heart of the action.
                      </p>
                      <div className="feature-buttons">
                        <Link href={`/${locale}/solutions/business-critical-network`} className="btn-default-white">
                          <span>Read more </span>
                        </Link>
                        <Link href={`/${locale}/solutions`} className="link-default">
                          <span>Start the service</span>
                          <i className="fas fa-chevron-left"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="feature-box">
                  <div className="feature-bg">
                    <img src="/assets/img/box1.png" alt="feature background" />
                  </div>
                  <div className="feature-overlay">
                    <div className="hover-image">
                      <img 
                        src="/assets/img/hover1.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'cover' }} />
                    </div>
                    <div className="feature-content">
                      <div className="feature-number">02</div>
                      <h3 className="feature-title"> Forun by stc  </h3>
                      <p className="feature-subtitle">
                        Field readiness starts with Forun. Faster response and unprecedented operational efficiency.
                      </p>
                      <div className="feature-buttons">
                        <Link href={`/${locale}/solutions/forun`} className="btn-default-white">
                          <span>Read more </span>
                        </Link>
                        <Link href={`/${locale}/solutions`} className="link-default">
                          <span>Start the service</span>
                          <i className="fas fa-chevron-left"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="feature-box">
                  <div className="feature-bg">
                    <img src="/assets/img/box3.png" alt="feature background" />
                  </div>
                  <div className="feature-overlay">
                    <div className="hover-image">
                      <img 
                        src="/assets/img/hover3.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'cover' }} />
                    </div>
                    <div className="feature-content">
                      <div className="feature-number">03</div>
                      <h3 className="feature-title">    Event Management Platform (EMP)</h3>
                      <p className="feature-subtitle">
                        Full control over every event, from planning to response.
                      </p>
                      <div className="feature-buttons">
                        <Link href={`/${locale}/solutions`} className="btn-default-white">
                          <span>Read more </span>
                        </Link>
                        <Link href={`/${locale}/solutions/event-management-platform`} className="link-default">
                          <span>Start the service</span>
                          <i className="fas fa-chevron-left"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="feature-box">
                  <div className="feature-bg">
                    <img src="/assets/img/box2.png" alt="feature background" />
                  </div>
                  <div className="feature-overlay">
                    <div className="hover-image">
                      <img 
                        src="/assets/img/hover2.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'cover' }} />
                    </div>
                    <div className="feature-content">
                      <div className="feature-number">04</div>
                      <h3 className="feature-title">Tetra </h3>
                      <p className="feature-subtitle">
                        Tetra ensures continuous field readiness at every critical moment.
                        An ideal solution for security operations and emergencies in complex environments.
                      </p>
                      <div className="feature-buttons">
                        <Link href={`/${locale}/solutions/tetra`} className="btn-default-white">
                          <span>Read more </span>
                        </Link>
                        <Link href={`/${locale}/solutions`} className="link-default">
                          <span>Start the service</span>
                          <i className="fas fa-chevron-left"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
            {/* Navigation Buttons */}
            <div className="features-navigation">
              <div className="swiper-button-next"></div>
              <div className="swiper-button-prev"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <ClientLogos />

      {/* Sectors Section */}
      <section className="sectors-section" id="sectors">
        {/* Desktop Sectors Grid */}
        <div className="container d-none d-lg-block">
          <div className="row sectors-grid">
            {/* Left Column */}
            <div className="col-lg-3 sectors-column">
              <Link href={`/${locale}/industries/tourism`} className="sector-card" data-aos="fade-down">
                <img src="/assets/img/ind1.png" alt="Sector 1" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Tourism</h3>
          </div>
              </Link>
              <Link href={`/${locale}/industries/transportation-and-logistics`} className="sector-card" data-aos="fade-left">
                <img src="/assets/img/ind2.png" alt="Sector 2" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Transportation and Logistics</h3>
                </div>
              </Link>
              <Link href={`/${locale}/industries/entertainment`} className="sector-card" data-aos="fade-up">
                <img src="/assets/img/ind3.png" alt="Sector 3" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Entertainment</h3>
                </div>
              </Link>
            </div>
            
            {/* Center Column */}
            <div className="col-lg-6 sectors-column center-column">
              <div className="sectors-grid-center">
                <Link href={`/${locale}/industries/defense`} className="sector-card" data-aos="fade-down">
                  <img src="/assets/img/ind4.png" alt="Sector 4" />
                  <div className="sector-content">
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                    <h3> Defense</h3>
                  </div>
                </Link>
                <Link href={`/${locale}/industries/financial-and-banking-services`} className="sector-card" data-aos="fade-down">
                  <img src="/assets/img/ind6.png" alt="Sector 5" />
                  <div className="sector-content">
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                    <h3> Finance and Banking</h3>
                  </div>
                </Link>
                <Link href={`/${locale}/industries/public-sector`} className="sector-card" data-aos="fade-up">
                  <img src="/assets/img/ind5.png" alt="Sector 6" />
                  <div className="sector-content">
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                    <h3> Public Sector</h3>
                  </div>
                </Link>
                <Link href={`/${locale}/industries/healthcare`} className="sector-card" data-aos="fade-up">
                  <img src="/assets/img/ind7.png" alt="Sector 7" />
                  <div className="sector-content">
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                    <h3> Healthcare</h3>
                  </div>
                </Link>
              </div>
              {/* Center Circle */}
              <div className="ellipse-2"></div>
              <div className="center-circle">
                <h2>Industries</h2>
                <p>We support every sector that requires rapid response, secure communication, and uninterrupted operations.</p>
                <Link href={`/${locale}/industries`} className="btn-default-red">
                  <span>Read More</span>
                </Link>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="col-lg-3 sectors-column">
              <Link href={`/${locale}/industries/hajj`} className="sector-card" data-aos="fade-down">
                <img src="/assets/img/ind8.png" alt="Sector 8" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Hajj</h3>
                </div>
              </Link>
              <Link href={`/${locale}/industries/public-safety`} className="sector-card" data-aos="fade-right">
                <img src="/assets/img/ind9.png" alt="Sector 9" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Public safety</h3>
                </div>
              </Link>
              <Link href={`/${locale}/industries/real-estate`} className="sector-card" data-aos="fade-up">
                <img src="/assets/img/ind10.png" alt="Sector 10" />
                <div className="sector-content">
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                  <h3> Real Estate</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Sectors Slider */}
        <div className="container d-lg-none">
          <div className="section-header text-center mb-4">
            <h2 className="section-title">Industries</h2>
            <p className="section-subtitle">We support every sector that requires rapid response, secure communication, and uninterrupted operations.</p>
          </div>
                    <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            speed={1000}
            slidesPerView={1.5}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: '.mobile-sectors-pagination',
            }}
            navigation={{
              nextEl: '.mobile-sectors-button-next',
              prevEl: '.mobile-sectors-button-prev',
            }}
            breakpoints={{
              '768': {
                slidesPerView: 1.5,
                spaceBetween: 30,
              },
              '480': {
                slidesPerView: 1.5,
                spaceBetween: 10,
              }
            }}
            onSlideChange={handleSlideChange}
            onSlideChangeTransitionStart={handleSlideChangeTransitionStart}
            onSlideChangeTransitionEnd={handleSlideChangeTransitionEnd}
            className="mobile-sectors-swiper"
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div>
                <div className="mobile-sector-card">
                  <img src="/assets/img/ind1.png" alt="Sector 1" />
                  <div className="sector-content">
                    <h3>Tourism</h3>
                    <button className="sector-icon">
                      <i className="fas fa-arrow-left"></i>
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            {/* Slide 2 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/transportation-and-logistics`} className="mobile-sector-card">
                <img src="/assets/img/ind2.png" alt="Sector 2" />
                <div className="sector-content">
                  <h3>Transportation and Logistics</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 3 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/entertainment`} className="mobile-sector-card">
                <img src="/assets/img/ind3.png" alt="Sector 3" />
                <div className="sector-content">
                  <h3>Entertainment</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 4 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/defense`} className="mobile-sector-card">
                <img src="/assets/img/ind4-1.png" alt="Sector 4" />
                <div className="sector-content">
                  <h3>Defense</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 5 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/financial-and-banking-services`} className="mobile-sector-card">
                <img src="/assets/img/ind6-1.png" alt="Sector 5" />
                <div className="sector-content">
                  <h3>Finance and Banking</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 6 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/public-sector`} className="mobile-sector-card">
                <img src="/assets/img/ind5-1.png" alt="Sector 6" />
                <div className="sector-content">
                  <h3>Public Sector</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 7 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/healthcare`} className="mobile-sector-card">
                <img src="/assets/img/ind7-1.png" alt="Sector 7" />
                <div className="sector-content">
                  <h3>Healthcare</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 8 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/hajj`} className="mobile-sector-card">
                <img src="/assets/img/ind8.png" alt="Sector 8" />
                <div className="sector-content">
                  <h3>Hajj</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 9 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/public-safety`} className="mobile-sector-card">
                <img src="/assets/img/ind9.png" alt="Sector 9" />
                <div className="sector-content">
                  <h3>Public safety</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            {/* Slide 10 */}
            <SwiperSlide>
              <Link href={`/${locale}/industries/real-estate`} className="mobile-sector-card">
                <img src="/assets/img/ind10.png" alt="Sector 10" />
                <div className="sector-content">
                  <h3>Real Estate</h3>
                  <button className="sector-icon">
                    <i className="fas fa-arrow-left"></i>
                  </button>
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
          <div className="mobile-sectors-pagination"></div>
          <div className="mobile-sectors-button-prev"></div>
          <div className="mobile-sectors-button-next"></div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ 
        title={
          <>
            <span>Your Questions</span> <br /> Answered Here.
          </>
        } 
        faqs={homeFAQs} 
      />

      {/* Contact Form */}
      <ContactForm />
    </>
  );
} 