'use client';

import React from 'react';
import Link from 'next/link';
import { solutionsData } from '@/data/mock/solutions';
import { notFound } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import HoverSolution from '@/components/HoverSolution';
import TabNavigation from '@/components/TabNavigation';

interface SolutionPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function SolutionPage({ params }: SolutionPageProps) {
  const { locale, slug } = React.use(params);
  const solution = solutionsData[slug];

  if (!solution) {
    notFound();
  }

  // Mock sectors data for the slider
  const sectors = [
    {
      id: 'hajj',
      title: locale === 'ar' ? 'الحج' : 'Hajj',
      image: '/assets/img/solution/sector1.png',
      href: `/${locale}/industries/hajj`
    },
    {
      id: 'public-safety',
      title: locale === 'ar' ? 'السلامة العامة' : 'Public Safety',
      image: '/assets/img/solution/sector6.png',
      href: `/${locale}/industries/public-safety`
    },
    {
      id: 'defense',
      title: locale === 'ar' ? 'الدفاع' : 'Defense',
      image: '/assets/img/solution/sector8.png',
      href: `/${locale}/industries/defense`
    },
    {
      id: 'healthcare',
      title: locale === 'ar' ? 'الرعاية الصحية' : 'Healthcare',
      image: '/assets/img/solution/sector9.png',
      href: `/${locale}/industries/healthcare`
    },
    {
      id: 'transportation',
      title: locale === 'ar' ? 'النقل' : 'Transportation',
      image: '/assets/img/solution/sector11.png',
      href: `/${locale}/industries/transportation-and-logistics`
    },
    {
      id: 'oil-and-gas',
      title: locale === 'ar' ? 'النفط والغاز' : 'Oil and Gas',
      image: '/assets/img/solution/sector12.png',
      href: `/${locale}/industries/oil-and-gas`
    }
  ];

  return (
    <>
      {/* Inner Banner */}
      <section className="solution-banner">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-md-6 p-1" data-aos="fade-left">
              <div className="content-box">
                <h1>{solution.title}</h1>
                <p>{solution.description}</p>
                <Link href={`/${locale}/contact`} className="btn-default-red">
                  <span>{locale === 'ar' ? 'تواصل معنا' : 'Contact us'}</span>
                </Link>
              </div>
            </div>
            <div className="col-md-6 p-1" data-aos="fade-right">
              <div className="img-box">
                <img src={solution.banner_image} className="w-100" alt="banner" />
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid px-7" data-aos="fade-up">
          <div className="title text-center">
            <h2>{locale === 'ar' ? 'لماذا تحتاج هذه الخدمة؟' : 'Why do you need this service?'}</h2>
          </div>
          <div className="list-icon">
            <ul className="list-unstyled d-flex justify-content-center">
              {solution.features.map((feature, index) => (
                <li key={feature.id}>
                  <img src={feature.icon} alt="icon" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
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
            <h2>{locale === 'ar' ? 'كيف يعمل؟' : 'How does it work?'}</h2>
          </div>
          <HoverSolution benefits={solution.benefits} />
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
              <SwiperSlide>
                <div className="item">
                  <div className="img-content">
                    <img src="/assets/img/solution/Scenarios3.png" className="img-fluid" alt="scenario" />
                  </div>
                  <div className="overlay">
                    <span>{locale === 'ar' ? 'سيناريو من الواقع' : 'Real-life scenario'}</span>
                    <h2>
                      {locale === 'ar' 
                        ? 'إدارة الأمن في المرافق الحيوية (النفطية أو الصناعية) لضمان التنسيق الفوري بين فرق الأمن والسلامة في المواقع النائية.'
                        : 'Security management in vital facilities (oil or industrial) to ensure real-time coordination between security and safety teams in remote locations.'
                      }
                    </h2>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="item">
                  <div className="img-content">
                    <img src="/assets/img/solution/Scenarios4.png" className="img-fluid" alt="scenario" />
                  </div>
                  <div className="overlay">
                    <span>{locale === 'ar' ? 'سيناريو من الواقع' : 'Real-life scenario'}</span>
                    <h2>
                      {locale === 'ar' 
                        ? 'تأمين وإدارة الحشود في المواقع الحساسة (المطارات، الموانئ البحرية) للاستجابة الفورية للازدحام أو التهديدات أو الطوارئ في المناطق عالية الكثافة.'
                        : 'Securing and managing crowds in sensitive locations (airports, seaports) for immediate response to congestion, threats, or emergencies in high-density areas.'
                      }
                    </h2>
                  </div>
                </div>
              </SwiperSlide>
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
              <SwiperSlide>
                <div className="item">
                  <div className="img-content">
                    <img src="/assets/img/solution/case3.png" className="img-fluid" alt="scenario" />
                  </div>
                  <div className="overlay">
                    <span>{locale === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}</span>
                    <h2>
                      {locale === 'ar' 
                        ? 'تستخدم القطاعات الأمنية شبكة TETRA لضمان التواصل بين وحدات الدوريات في المناطق الصحراوية أو البحرية، مما يضمن الاستعداد والاستجابة السريعة.'
                        : 'Security sectors use the TETRA network to ensure communication between patrol units in desert or maritime areas, ensuring readiness and rapid response.'
                      }
                    </h2>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="item">
                  <div className="img-content">
                    <img src="/assets/img/solution/case4.png" className="img-fluid" alt="scenario" />
                  </div>
                  <div className="overlay">
                    <span>{locale === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}</span>
                    <h2>
                      {locale === 'ar' 
                        ? 'تعتمد فرق الأمن والسلامة في المرافق النفطية على شبكة TETRA لتوفير تغطية الاتصالات داخل المواقع النائية وتنسيق المهام بين فرق المراقبة والصيانة.'
                        : 'Security and safety teams in oil facilities rely on the TETRA network to provide communication coverage within remote sites and coordinate tasks between monitoring and maintenance teams.'
                      }
                    </h2>
                  </div>
                </div>
              </SwiperSlide>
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
            label: locale === 'ar' ? 'الفوائد التشغيلية' : 'Operational Benefits',
            content: (
              <ul className="list-unstyled d-flex gap-3">
                {solution.benefits.map((benefit) => (
                  <li key={benefit.id}>
                    <img src={`/assets/img/solution/solutionsl2-icon${benefit.id + 5}.png`} alt="icon" />
                    <p>{benefit.description}</p>
                  </li>
                ))}
              </ul>
            )
          },
          {
            id: 'technical-features',
            label: locale === 'ar' ? 'الميزات التقنية' : 'Technical Features',
            content: (
              <ul className="list-unstyled d-flex gap-3">
                {solution.features.map((feature) => (
                  <li key={feature.id}>
                    <img src={`/assets/img/solution/solutionsl2-icon${feature.id + 10}.png`} alt="icon" />
                    <p>{feature.description}</p>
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
            <h2>{locale === 'ar' ? 'الأجهزة وتكامل الأنظمة' : 'Devices & System Integration'}</h2>
          </div>
          <div className="box-row">
            <h3>{locale === 'ar' ? 'الأجهزة المتوافقة' : 'Compatible Devices'}</h3>
            <ul className="list-unstyled d-flex flex-wrap">
              {solution.specifications.map((spec) => (
                <li key={spec.id}>
                  <div className="box">
                    <img src={`/assets/img/solution/solutionsl2-icon${spec.id + 14}.png`} alt="icon" />
                    <h4>{spec.title}: {spec.value}</h4>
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
                <h2>{locale === 'ar' ? 'القطاعات التي نخدمها' : 'Sectors We Serve'}</h2>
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
      <FAQ faqs={solution.faqs} />

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 