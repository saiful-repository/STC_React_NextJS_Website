'use client';

import React, { useState, useEffect } from 'react';
import { getTranslations } from '@/lib/translations';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { getPartnerContent } from '@/lib/api';
import 'swiper/css';
import 'swiper/css/autoplay';
import { sanitizeHTML } from '@/lib/sanitize';

interface PartnerLogo {
  title: string;
  logo: string;
}

interface PartnerData {
  partnerLogo: {
    description: string;
    logos: PartnerLogo[];
  };
}

interface ClientLogosProps {
  title?: string;
  subtitle?: string;
  locale?: string;
}

export default function ClientLogos({ 
  title = "Trusted by Leading Entities", 
  subtitle,
  locale = 'en'
}: ClientLogosProps) {
  const [partnerData, setPartnerData] = useState<PartnerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = getTranslations(locale);

  useEffect(() => {
    const fetchPartnerData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getPartnerContent(locale);
        
        if (response.success && response.data) {
          setPartnerData(response.data);
        } else {
          setError('Failed to fetch partner data');
        }
      } catch (err) {
        console.error('Error fetching partner data:', err);
        setError(t.failedToLoadPartnerLogos);
      } finally {
        setLoading(false);
      }
    };

    fetchPartnerData();
  }, [locale]);

  // Show loading state
  if (loading) {
    return (
      <section className="client-logos-section">
        <div className="container-fluid">
          <div className="section-header text-center" data-aos="fade-up">
            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(partnerData?.partnerLogo.description || "A trusted partner to leading organizations across vital sectors, delivering continuity and reliability.") }}>
            </div>
          </div>
          <div className="logos-container" data-aos="fade-up">
            <div className="text-center">
              <p>{t.loadingPartnerLogos}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error || !partnerData) {
    return (
      <section className="client-logos-section">
        <div className="container-fluid">
          <div className="section-header text-center" data-aos="fade-up">
            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(partnerData?.partnerLogo.description || "A trusted partner to leading organizations across vital sectors, delivering continuity and reliability.") }}>
            </div>
          </div>
          <div className="logos-container" data-aos="fade-up">
            <div className="text-center">
              <p>{t.errorLoadingPartnerLogos}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Split logos evenly between the two sliders - no duplicates
  const logos = partnerData.partnerLogo.logos || [];
  const midPoint = Math.ceil(logos.length / 2);
  const firstSliderLogos = logos.slice(0, midPoint);
  const secondSliderLogos = logos.slice(midPoint);

  // Ensure we have enough logos for smooth autoplay
  const hasEnoughLogos = logos.length > 0;

  return (
    <section className="client-logos-section">
      <div className="container-fluid">
        <div className="section-header text-center" data-aos="fade-up">
          <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(partnerData.partnerLogo.description || "A trusted partner to leading organizations across vital sectors, delivering continuity and reliability.") }}>
          </div>
        </div>
        <div className="logos-container" data-aos="fade-up">
          {/* Top Row - Sliding Left to Right */}
          <div className="logos-row top-row">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={0}
              slidesPerView="auto"
              loop={hasEnoughLogos}
              speed={3000}
              autoplay={hasEnoughLogos ? {
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              } : false}
              allowTouchMove={false}
              watchSlidesProgress={true}
              className="logos-swiper"
            >
              {firstSliderLogos.map((logo: PartnerLogo, index: number) => (
                <SwiperSlide key={`top-${index}`} className="logo-slide">
                  <div className="logo-item">
                    <div className="logo-circle">
                      {logo.logo && <img src={logo.logo} alt={logo.title} />}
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
              loop={hasEnoughLogos}
              speed={3000}
              autoplay={hasEnoughLogos ? {
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
                reverseDirection: true,
              } : false}
              allowTouchMove={false}
              watchSlidesProgress={true}
              className="logos-swiper"
            >
              {secondSliderLogos.map((logo: PartnerLogo, index: number) => (
                <SwiperSlide key={`bottom-${index}`} className="logo-slide">
                  <div className="logo-item">
                    <div className="logo-circle">
                      {logo.logo && <img src={logo.logo} alt={logo.title} />}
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