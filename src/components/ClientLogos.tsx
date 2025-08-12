'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

interface ClientLogosProps {
  title?: string;
  subtitle?: string;
}

export default function ClientLogos({ 
  title = "Trusted by Leading Entities", 
  subtitle = "A trusted partner to leading organizations across vital sectors, delivering continuity and reliability." 
}: ClientLogosProps) {
  return (
    <section className="client-logos-section">
      <div className="container-fluid">
        <div className="section-header text-center" data-aos="fade-up">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>
        <div className="logos-container" data-aos="fade-up">
          {/* Top Row - Sliding Left to Right */}
          <div className="logos-row top-row">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={0}
              slidesPerView="auto"
              loop={true}
              speed={5000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: false,
              }}
              allowTouchMove={false}
              className="logos-swiper"
            >
              {/* Top row logos - exact order from original HTML */}
              {[
                'logo2.png', 'logo3.png', 'logo4.png', 'logo5.png', 'logo6.png', 
                'logo7.png', 'logo9.png', 'client-logo1.png', 'client-logo2.png',
                'client-logo3.png', 'client-logo4.png', 'client-logo5.png', 
                'client-logo6.png', 'client-logo7.png', 'client-logo8.png', 'client-logo9.png'
              ].map((logo, index) => (
                <SwiperSlide key={`top-${index}`} className="logo-slide">
                  <div className="logo-item">
                    <div className="logo-circle">
                      <img src={`/assets/img/clients/${logo}`} alt="Client Logo" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Bottom Row - Sliding Right to Left */}
          <div className="logos-row bottom-row">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={0}
              slidesPerView="auto"
              loop={true}
              speed={5000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: true,
              }}
              allowTouchMove={false}
              className="logos-swiper"
            >
              {/* Bottom row logos - exact order from original HTML */}
              {[
                'client-logo10.png', 'client-logo11.png', 'client-logo12.png', 'client-logo13.png',
                'client-logo14.png', 'client-logo15.png', 'client-logo16.png', 'client-logo17.png',
                'client-logo18.png', 'client-logo19.png', 'client-logo20.png', 'client-logo21.png',
                'logo11.png', 'logo20.png', 'logo17.png', 'logo22.png'
              ].map((logo, index) => (
                <SwiperSlide key={`bottom-${index}`} className="logo-slide">
                  <div className="logo-item">
                    <div className="logo-circle">
                      <img src={`/assets/img/clients/${logo}`} alt="Client Logo" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}