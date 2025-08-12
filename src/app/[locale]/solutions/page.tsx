'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import { solutionsData } from '@/data/mock/solutions';
import ContactForm from '@/components/ContactForm';
import AOS from 'aos';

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
  const swiperRef = useRef<any>(null);
  const solutions = Object.values(solutionsData);
  
  // State for slide titles
  const [slideTitles, setSlideTitles] = useState({
    nextTitle: '',
    previousTitle: '',
    showNext: true,
    showPrevious: false,
  });

  // Solution titles for the slider
  const sliderSolutions = [
    { title: 'Business Critical Network by STC', subtitle: 'Comprehensive Coverage. Uninterrupted Communication' },
    { title: 'Forun by stc', subtitle: 'Notify. Coordinate. Control.' },
    { title: 'Event Management Platform EMP', subtitle: 'Comprehensive Overview.Full Control' },
    { title: 'TETRA', subtitle: 'Transparency. Security. Precision' },
  ];

  // Function to update slide titles based on current slide
  const updateSlideTitles = (swiper: any) => {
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

    // Initialize slide titles for the first slide
    setSlideTitles({
      nextTitle: sliderSolutions[1]?.title || '',
      previousTitle: '',
      showNext: true,
      showPrevious: false,
    });
  }, []);

  const solutionFeatures = {
    'forun': [
      { icon: '/assets/img/solution/solution-icon1.png', title: 'Hajj' },
      { icon: '/assets/img/solution/solution-icon2.png', title: 'Oil and Gas' },
      { icon: '/assets/img/solution/solution-icon3.png', title: 'Entertainment and Tourism' },
      { icon: '/assets/img/solution/solution-icon4.png', title: 'Location identification and tracking' },
      { icon: '/assets/img/solution/solution-icon5.png', title: 'Real Estate' },
      { icon: '/assets/img/solution/solution-icon6.png', title: 'Defense' },
      { icon: '/assets/img/solution/solution-icon7.png', title: 'Retail' },
      { icon: '/assets/img/solution/solution-img5-icon4.png', title: 'Public Services' },
    ],
    'tetra': [
      { icon: '/assets/img/solution/solution-icon1.png', title: 'Hajj' },
      { icon: '/assets/img/solution/solution-icon9.png', title: 'Healthcare' },
      { icon: '/assets/img/solution/solution-icon2.png', title: 'Oil and Gas' },
      { icon: '/assets/img/solution/solution-icon3.png', title: 'Entertainment and Tourism' },
      { icon: '/assets/img/solution/solution-icon4.png', title: 'Location identification and tracking' },
      { icon: '/assets/img/solution/solution-icon10.png', title: 'Transportation' },
      { icon: '/assets/img/solution/solution-icon6.png', title: 'Defense' },
      { icon: '/assets/img/solution/solution-img5-icon4.png', title: 'Public Services' },
    ],
    'event-management-platform': [
      { icon: '/assets/img/solution/solution-icon9.png', title: 'Healthcare' },
      { icon: '/assets/img/solution/solution-icon10.png', title: 'Transportation' },
      { icon: '/assets/img/solution/solution-icon1.png', title: 'Hajj' },
      { icon: '/assets/img/solution/solution-icon2.png', title: 'Oil and Gas' },
      { icon: '/assets/img/solution/solution-icon3.png', title: 'Entertainment and Tourism' },
      { icon: '/assets/img/solution/solution-icon4.png', title: 'Location identification and tracking' },
      { icon: '/assets/img/solution/solution-icon6.png', title: 'Defense' },
      { icon: '/assets/img/solution/solution-img5-icon4.png', title: 'Public Services' },
    ],
    'business-critical-network': [
      { icon: '/assets/img/solution/solution-icon10.png', title: 'Transportation' },
      { icon: '/assets/img/solution/solution-icon9.png', title: 'Healthcare' },
      { icon: '/assets/img/solution/solution-icon1.png', title: 'Hajj' },
      { icon: '/assets/img/solution/solution-icon2.png', title: 'Oil and Gas' },
      { icon: '/assets/img/solution/solution-icon3.png', title: 'Entertainment and Tourism' },
      { icon: '/assets/img/solution/solution-icon4.png', title: 'Location identification and tracking' },
      { icon: '/assets/img/solution/solution-img5-icon4.png', title: 'Public Services' },
    ],
    'push-to-talk-over-satellite': [
      { icon: '/assets/img/solution/solution-icon6.png', title: 'Defense' },
      { icon: '/assets/img/solution/solution-img5-icon4.png', title: 'Public Safety' },
      { icon: '/assets/img/solution/solution-img5-icon5.png', title: 'Industrial & Remote Field Sites' },
      { icon: '/assets/img/solution/solution-icon1.png', title: 'Hajj' },
      { icon: '/assets/img/solution/solution-icon2.png', title: 'Oil & Gas' },
      { icon: '/assets/img/solution/solution-icon4.png', title: 'Public services' },
      { icon: '/assets/img/solution/solution-icon10.png', title: 'Transportation & Logistics' },
    ]
  };

  const solutionImages = {
    'forun': [
      { icon: '/assets/img/solution/solution-bg-icon2.png', title: 'Instant voice communication' },
      { icon: '/assets/img/solution/solution-bg-icon3.png', title: 'Private and secure communication' },
      { icon: '/assets/img/solution/solution-bg-icon1.png', title: 'Location tracking and identification' },
    ],
    'tetra': [
      { icon: '/assets/img/solution/solution-bg-icon1.png', title: 'Encrypted and secure frequencies' },
      { icon: '/assets/img/solution/solution-bg-icon5.png', title: 'Group broadcasting and instant response' },
      { icon: '/assets/img/solution/solution-bg-icon1.png', title: 'Strong and wide coverage' },
    ],
    'event-management-platform': [
      { icon: '/assets/img/solution/solution-bg-icon7.png', title: 'Instant live recording and broadcasting' },
      { icon: '/assets/img/solution/solution-bg-icon8.png', title: 'Incident documentation and task management' },
      { icon: '/assets/img/solution/solution-bg-icon6.png', title: 'Location tracking and team monitoring' },
    ],
    'business-critical-network': [
      { icon: '/assets/img/solution/solution-bg-icon9.png', title: 'Strong coverage everywhere' },
      { icon: '/assets/img/solution/solution-bg-icon11.png', title: 'Efficient team coordination' },
      { icon: '/assets/img/solution/solution-bg-icon10.png', title: 'Encrypted and secure network' },
    ],
    'push-to-talk-over-satellite': [
      { icon: '/assets/img/solution/solution-img5-icon1.png', title: 'Wide-ranging coverage' },
      { icon: '/assets/img/solution/solution-img5-icon2.png', title: 'Advanced technologies and devices' },
      { icon: '/assets/img/solution/solution-img5-icon3.png', title: 'Instant response' },
    ]
  };

  return (
    <>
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
            <SwiperSlide className="slide">
              <h2>Business Critical Network by STC</h2>
              <h3>Comprehensive Coverage. Uninterrupted Communication</h3>
              <p>
                A robust infrastructure designed to support your critical operations through a dedicated network that performs even under the most demanding conditions.
              </p>
              <img 
                        src="/assets/img/hover4.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'contain' }} />
            </SwiperSlide>
            
            <SwiperSlide className="slide">
              <h2>Forun by stc</h2>
              <h3>Notify. Coordinate. Control.</h3>
              <p>
                A field response system that enables teams to send reports, pinpoint locations, and organize tasks in real time through a simple and secure interface.
              </p>
              <img src="/assets/img/hover2.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'contain' }} />
            </SwiperSlide>

            <SwiperSlide className="slide">
              <h2>Event Management Platform EMP</h2>
              <h3>Comprehensive Overview.Full Control</h3>
              <p>
                A comprehensive digital platform for event and crisis management, enabling planning, supervision, and documentation of all operations from initiation to completion.
              </p>
              <img 
                        src="/assets/img/hover3.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'contain' }} />
            </SwiperSlide>

            <SwiperSlide className="slide">
              <h2>TETRA</h2>
              <h3>Transparency. Security. Precision</h3>
              <p>
                A secure radio network for critical communications, dedicated to emergency and safety teams. Robust coverage, high reliability, and stable operation across all locations.
              </p>
              <img 
                        src="/assets/img/hover2.gif" 
                        alt="3D hover image"
                        style={{ width: '70%', height: '400px', margin: '0 auto', objectFit: 'contain' }} />
            </SwiperSlide>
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
                <h1>
                  Our technology solutions are tailored to meet your field and mission critical needs.
                </h1>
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
          {/* Forun Solution */}
          <div className="row solution-row">
            <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
              <div className="solution-label">
                <span>Forun by stc</span>
              </div>
              <h2 className="solution-title">
                Instant Field Communication
                <br />
                At the Tap of a Button
              </h2>
              
              <div className="solution-description">
                <p>
                  <strong>
                    The "Fawran" service keeps your teams connected wherever they are.
                  </strong>
                </p>
                <p>
                  Whether in emergencies or on-site operations, Fawran enables you to send instant instructions, track teams on the map, and ensure critical information is delivered at the right moment — all without complex infrastructure.
                </p>
              </div>
              
              <div className="solution-features">
                {solutionFeatures.forun.map((feature, index) => (
                  <div key={index} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                    <img src={feature.icon} alt="feature icon" />
                    <div className="feature-content">
                      <p>{feature.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-description">
                <p>Is your team spread out in the field?</p>
                <p>Need instant and effortless communication?</p>
                <p>Traditional solutions too slow or insecure?</p>
                <p><strong>
                  Fawran brings your entire team into one communication loop voice, text, and location in real time.
                </strong></p>
              </div>
              
              <div className="solution-btn">
                <Link href={`/${locale}/contact`} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                  <span>Contact Us</span>
                </Link>
                <Link href={`/${locale}/solutions/forun`} className="link" data-aos="fade-up" data-aos-delay="400">
                  <span>
                    Learn more about the service
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
              <div className="solution-image-box">
                <img src="/assets/img/solution/solution-img1.png" alt="solution image" />
                <div className="box-content">
                  {solutionImages.forun.map((item, index) => (
                    <div key={index} className={`box-image box-img${index + 1}`} data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                      <img src={item.icon} alt="solution image" />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* TETRA Solution */}
          <div className="row solution-row">
            <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
              <div className="solution-label">
                <span>TETRA</span>
              </div>
              <h2 className="solution-title">
                A closed communication network… for your critical missions.
              </h2>
              
              <div className="solution-description">
                <p>
                  <strong>
                    A closed communication network… for your critical missions.
                  </strong>
                </p>
                <p>
                  Whether at an oil facility, a border zone, or during a field security mission, TETRA gives you a closed and secure network with encrypted real-time communication channels—delivered through rugged devices built for the toughest conditions.
                  All of this… without relying on any public network.
                </p>
              </div>
              
              <div className="solution-features">
                {solutionFeatures.tetra.map((feature, index) => (
                  <div key={index} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                    <img src={feature.icon} alt="feature icon" />
                    <div className="feature-content">
                      <p>{feature.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-description">
                <p>Operating in hard-to-cover locations?</p>
                <p>Need instant communication within a sensitive area?</p>
                <p>Worried about operational data leaks?</p>
                <p>
                  <strong>
                    TETRA keeps you connected securely and encrypted at all times.
                  </strong>
                </p>
              </div>
              
              <div className="solution-btn">
                <Link href={`/${locale}/contact`} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                  <span>Contact Us</span>
                </Link>
                <Link href={`/${locale}/solutions/tetra`} className="link" data-aos="fade-up" data-aos-delay="400">
                  <span>
                    Learn more about the service
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
              <div className="solution-image-box">
                <img src="/assets/img/solution/solution-img2.png" alt="solution image" />
                <div className="box-content">
                  {solutionImages.tetra.map((item, index) => (
                    <div key={index} className={`box-image box-img${index + 1}`} data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                      <img src={item.icon} alt="solution image" />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Event Management Platform Solution */}
          <div className="row solution-row">
            <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
              <div className="solution-label">
                <span>Event Management Platform</span>
              </div>
              <h2 className="solution-title">
                All your events… under your control.
              </h2>
              
              <div className="solution-description">
                <p>
                  <strong>
                    Plan, monitor, respond, and analyze all in one place.
                  </strong>
                </p>
                <p>
                  The Event Management Platform gives you full control over everything happening within your facility.
                  Whether you're managing an industrial site, an emergency center, or a public event, the platform lets you coordinate teams and incidents in real time ensuring a professional response no matter the challenge.
                </p>
              </div>
              
              <div className="solution-features">
                {solutionFeatures['event-management-platform'].map((feature, index) => (
                  <div key={index} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                    <img src={feature.icon} alt="feature icon" />
                    <div className="feature-content">
                      <p>{feature.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-description">
                <p>Manual management with multiple teams?</p>
                <p>Delays in task assignment?</p>
                <p>Loss of control during emergencies?</p>
                <p>
                  <strong>
                    Our platform puts you at the heart of the action before it even happens.
                  </strong>
                </p>
              </div>
              
              <div className="solution-btn">
                <Link href={`/${locale}/contact`} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                  <span>Contact Us</span>
                </Link>
                <Link href={`/${locale}/solutions/event-management-platform`} className="link" data-aos="fade-up" data-aos-delay="400">
                  <span>
                    Learn more about the service
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
              <div className="solution-image-box">
                <img src="/assets/img/solution/solution-img3.png" alt="solution image" />
                <div className="box-content">
                  {solutionImages['event-management-platform'].map((item, index) => (
                    <div key={index} className={`box-image box-img${index + 1}`} data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                      <img src={item.icon} alt="solution image" />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Business Critical Network Solution */}
          <div className="row solution-row">
            <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
              <div className="solution-label">
                <span>Business Critical Network by STC</span>
              </div>
              <h2 className="solution-title">
                Uninterrupted connection… no matter what.
              </h2>
              
              <div className="solution-description">
                <p>
                  <strong>
                    With the Critical Business Network, your operations never stop.
                  </strong>
                </p>
                <p>
                  It offers you an independent operational network that covers remote and challenging locations, providing continuous and secure connectivity to keep operations running— even when public networks fail.
                </p>
              </div>
              
              <div className="solution-features">
                {solutionFeatures['business-critical-network'].map((feature, index) => (
                  <div key={index} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                    <img src={feature.icon} alt="feature icon" />
                    <div className="feature-content">
                      <p>{feature.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-description">
                <p>Remote sites out of coverage?</p>
                <p>An unstable network disrupting your operations?</p>
                <p>Is your data at risk on public networks?</p>
                <p>
                  <strong>
                    It provides you with a dedicated, encrypted network completely independent from any public network.
                  </strong>
                </p>
              </div>
              
              <div className="solution-btn">
                <Link href={`/${locale}/contact`} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                  <span>Contact Us</span>
                </Link>
                <Link href={`/${locale}/solutions/business-critical-network`} className="link" data-aos="fade-up" data-aos-delay="400">
                  <span>
                    Learn more about the service
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
              <div className="solution-image-box">
                <img src="/assets/img/solution/solution-img4.png" alt="solution image" />
                <div className="box-content">
                  {solutionImages['business-critical-network'].map((item, index) => (
                    <div key={index} className={`box-image box-img${index + 1}`} data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                      <img src={item.icon} alt="solution image" />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Push-to-Talk over Satellite Solution */}
          <div className="row solution-row">
            <div className="col-lg-8 col-md-8 solution-text" data-aos="fade-left">
              <div className="solution-label">
                <span>Push-to-Talk over Satellite</span>
              </div>
              <h2 className="solution-title">
                Communication without coverage limits.
              </h2>
              
              <div className="solution-description">
                <p>
                  <strong>
                    Precision. Coverage. Response.
                  </strong>
                </p>
                <p>
                  Push-to-Talk over Satellite is a field-ready solution that enables instant and secure communication in remote or out-of-coverage areas using specialized devices and advanced technologies without the need for any ground infrastructure.
                </p>
              </div>
              
              <div className="solution-features">
                {solutionFeatures['push-to-talk-over-satellite'].map((feature, index) => (
                  <div key={index} className="feature-item" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                    <img src={feature.icon} alt="feature icon" />
                    <div className="feature-content">
                      <p>{feature.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="solution-description">
                <p>Difficulty in communication between field teams and control rooms?</p>
                <p>Delayed decision-making due to weak or nonexistent network coverage?</p>
                <p>Heat, dust, shocks... standard communication devices can't handle it?</p>
                <p>
                  <strong>
                    It provides you with a dedicated, encrypted network completely independent from any public network.
                  </strong>
                </p>
              </div>
              
              <div className="solution-btn">
                <Link href={`/${locale}/contact`} className="btn-default-red" data-aos="fade-up" data-aos-delay="400">
                  <span>Contact Us</span>
                </Link>
                <Link href={`/${locale}/solutions/push-to-talk-over-satellite`} className="link" data-aos="fade-up" data-aos-delay="400">
                  <span>
                    Learn more about the service
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 solution-image" data-aos="fade-right">
              <div className="solution-image-box">
                <img src="/assets/img/solution/solution-img5.png" alt="solution image" />
                <div className="box-content">
                  {solutionImages['push-to-talk-over-satellite'].map((item, index) => (
                    <div key={index} className={`box-image box-img${index + 1}`} data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
                      <img src={item.icon} alt="solution image" />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />
    </>
  );
}