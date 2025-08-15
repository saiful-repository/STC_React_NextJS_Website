'use client';

import React from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import HoverSolution from '@/components/HoverSolution';
import TabNavigation from '@/components/TabNavigation';
import { useSolutionDetails } from '@/lib/hooks/useSolutionDetails';
import PageMetadata from '@/components/PageMetadata';

interface SolutionPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function SolutionPage({ params }: SolutionPageProps) {
  const { locale, slug } = React.use(params);
  const { data: solutionDetails, loading, error } = useSolutionDetails(slug, locale);
  const t = getTranslations(locale);

  // Show loading state
  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingSolutionDetails}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error || !solutionDetails) {
    return (
      <div className="error-container" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '50vh',
        fontSize: '1.2rem',
        color: 'red'
      }}>
        {error || t.failedToLoadSolutionDetails}
      </div>
    );
  }

  // Transform sectors data from API to match the expected format
  const sectors = solutionDetails.sectorWeServe.data.map((sector, index) => ({
    id: `sector-${index}`,
    title: sector.title,
    image: sector.image,
    href: sector.readMoreLink
  }));

  // Transform how works data to match HoverSolution expected format
  const howWorksBenefits = solutionDetails.howWorks.data.map((item, index) => ({
    id: index,
    title: item.title,
    description: item.description
  }));

  // Transform FAQ data to match FAQ component expected format
  const faqItems = solutionDetails.faq.data.map((item, index) => ({
    id: index + 1,
    question: item.question,
    answer: item.answer
  }));

  return (
    <>
      {/* Dynamic Metadata */}
      <PageMetadata 
        pageKey={`solution-${slug}`} 
        locale={locale} 
        dynamicData={solutionDetails}
      />
      
      {/* Inner Banner */}
      <section className="solution-banner">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-md-6 p-1" data-aos="fade-left">
              <div className="content-box">
                <h1>{solutionDetails.title}</h1>
                <div dangerouslySetInnerHTML={{ __html: solutionDetails.description }} />
                <Link href={solutionDetails.contactUsLink} className="btn-default-red">
                  <span>{solutionDetails.contactUsText}</span>
                </Link>
              </div>
            </div>
            <div className="col-md-6 p-1" data-aos="fade-right">
              <div className="img-box">
                <img src={solutionDetails.image} className="w-100" alt="banner" />
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid px-7" data-aos="fade-up">
          <div className="title text-center">
            <h2>{solutionDetails.whyNeedService.heading}</h2>
          </div>
          <div className="list-icon">
            <ul className="list-unstyled d-flex justify-content-center">
              {solutionDetails.whyNeedService.data.map((feature, index) => (
                <li key={index}>
                  <img src={feature.image} alt="icon" />
                  <h3>{feature.title}</h3>
                  <div dangerouslySetInnerHTML={{ __html: feature.description }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-solutions-section">
        <div className="container" data-aos="fade-up">
          <div className="tite-solution">
            <h2>{solutionDetails.howWorks.heading}</h2>
          </div>
          <HoverSolution benefits={howWorksBenefits} />
        </div>
      </section>

      {/* Solution Slider */}
      <section className="solution-inner-section">
        <div className="container">
          <div className="slider mb-5" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Navigation]}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                nextEl: '.scenarios-swiper-button-next',
                prevEl: '.scenarios-swiper-button-prev',
              }}
              speed={1000}
              spaceBetween={30}
              slidesPerView={1}
            >
              {solutionDetails.realLifScenario.data.map((scenario, index) => (
                <SwiperSlide key={index}>
                  <div className="item">
                    <div className="img-content">
                      <img src={scenario.image} className="img-fluid" alt="scenario" />
                    </div>
                    <div className="overlay">
                      <span>{solutionDetails.realLifScenario.heading}</span>
                      <h2>{scenario.title}</h2>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Navigation Buttons */}
            <div className="slider-navigation">
              <div className="swiper-button-prev scenarios-swiper-button-prev"></div>
              <div className="swiper-button-next scenarios-swiper-button-next"></div>
            </div>
          </div>

          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Navigation]}
              loop={true}
              navigation={{
                nextEl: '.usecases-swiper-button-next',
                prevEl: '.usecases-swiper-button-prev',
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              speed={1000}
              spaceBetween={30}
              slidesPerView={1}
            >
              {solutionDetails.useCase.data.map((useCase, index) => (
                <SwiperSlide key={index}>
                  <div className="item">
                    <div className="img-content">
                      <img src={useCase.image} className="img-fluid" alt="scenario" />
                    </div>
                    <div className="overlay">
                      <span>{solutionDetails.useCase.heading}</span>
                      <h2>{useCase.title}</h2>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Navigation Buttons */}
            <div className="slider-navigation">
              <div className="swiper-button-prev usecases-swiper-button-prev"></div>
              <div className="swiper-button-next usecases-swiper-button-next"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <TabNavigation
        tabs={[
          {
            id: 'operational-benefits',
            label: solutionDetails.operationalBenefit.heading,
            content: (
              <ul className="list-unstyled d-flex gap-3">
                {solutionDetails.operationalBenefit.data.map((benefit, index) => (
                  <li key={index}>
                    <img src={benefit.image} alt="icon" />
                    <p>{benefit.title}</p>
                  </li>
                ))}
              </ul>
            )
          },
          {
            id: 'technical-features',
            label: solutionDetails.technicalFeature.heading,
            content: (
              <ul className="list-unstyled d-flex gap-3">
                {solutionDetails.technicalFeature.data.map((feature, index) => (
                  <li key={index}>
                    <img src={feature.image} alt="icon" />
                    <p>{feature.title}</p>
                  </li>
                ))}
              </ul>
            )
          }
        ]}
      />

      {/* Solution devices */}
      <section className="solutions-devices-section">
        <div className="container-fluid px-7" data-aos="fade-up">
          <div className="title">
            <h2>{solutionDetails.integrationHeading}</h2>
          </div>
          <div className="box-row">
            <h3>{solutionDetails.compatibleDevice.heading}</h3>
            <ul className="list-unstyled d-flex flex-wrap">
              {solutionDetails.compatibleDevice.data.map((device, index) => (
                <li key={index}>
                  <div className="box">
                    <img src={device.image} alt="icon" />
                    <h4>{device.title}</h4>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="box-row">
            <h3>{solutionDetails.integrationSystem.heading}</h3>
            <ul className="list-unstyled d-flex flex-wrap">
              {solutionDetails.integrationSystem.data.map((system, index) => (
                <li key={index}>
                  <div className="box">
                    <img src={system.image} alt="icon" />
                    <h4>{system.title}</h4>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="sectors-slider-section">
        <div className="container-fluid px-7" data-aos="fade-up">
          <div className="row">
            <div className="col-lg-6">
              <div className="title">
                <h2>{solutionDetails.sectorWeServe.heading}</h2>
                <p>
                  {locale === 'ar' 
                    ? 'نوفر حلولاً متكاملة تدعم القطاعات الحيوية المختلفة، معززة بتقنيات ذكية واتصالات آمنة لتلبية الاحتياجات التشغيلية اليومية والمهام الميدانية، مما يضمن كفاءة أعلى وتواصلاً سلساً عبر جميع البيئات التشغيلية.'
                    : 'We provide integrated solutions that support various vital sectors, enhanced with smart technologies and secure communications to meet daily operational needs and field tasks, ensuring higher efficiency and seamless communication across all operational environments.'
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="slider">
            <Swiper
              modules={[Autoplay, Navigation]}
              loop={true}
              navigation={{
                nextEl: '.sectors-swiper-button-next',
                prevEl: '.sectors-swiper-button-prev',
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              speed={1000}
              spaceBetween={30}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                992: {
                  slidesPerView: 3,
                },
                1200: {
                  slidesPerView: 4.5,
                },
              }}
            >
              {sectors.map((sector) => (
                <SwiperSlide key={sector.id}>
                  <div className="item">
                    <Link href={sector.href}>
                      <div className="img-content">
                        <img src={sector.image} className="img-fluid" alt="sector" />
                      </div>
                      <div className="overlay">
                        <h3>{sector.title}</h3>
                        <div className="button">
                          <i className="fa-solid fa-arrow-left"></i>
                        </div>
                      </div>
                    </Link>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Navigation Buttons */}
            <div className="slider-navigation">
              <div className="swiper-button-prev sectors-swiper-button-prev"></div>
              <div className="swiper-button-next sectors-swiper-button-next"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ faqs={faqItems} />

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 