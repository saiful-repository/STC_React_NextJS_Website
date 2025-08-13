'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ContactForm from '@/components/ContactForm';

interface NewsArticlePageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { locale, slug } = React.use(params);

  // Mock news articles data
  const newsArticles = {
    'specialized-by-stc-showcases-readiness-during-hajj-season': {
      title: locale === 'ar' ? 'كجزء من جهودها المستمرة لدعم القطاعات الحيوية في المملكة، تبرز Specialized by stc جاهزيتها التقنية خلال موسم الحج.' : 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-2.png',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'STC Specialized تظهر حلول الاتصالات المتقدمة خلال موسم الحج، مما يضمن التنسيق السلس والأمان للحجاج والمشرفين على تنظيم الحج.'
            : 'STC Specialized demonstrates advanced communication solutions during the Hajj season, ensuring seamless coordination and safety for pilgrims and Hajj organizers.'
          }
        </p>
        <p>
          ${locale === 'ar'
            ? 'مع ملايين الحجاج من جميع أنحاء العالم، تعتبر إدارة الحشود والاتصالات الفورية أمرًا بالغ الأهمية لضمان تجربة حج آمنة ومنظمة.'
            : 'With millions of pilgrims from around the world, crowd management and instant communications are critical to ensuring a safe and organized Hajj experience.'
          }
        </p>
      `
    },
    'integrated-future-critical-communications-leap-2025': {
      title: locale === 'ar' ? 'نحو مستقبل متكامل للاتصالات الحرجة… مشاركتنا في LEAP 2025' : 'Toward an integrated future for critical communications… Our participation in LEAP 2025',
      image: '/assets/img/news-3.png',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'STC Specialized تعرض حلول الاتصالات الحرجة المتطورة في مؤتمر LEAP 2025 للتكنولوجيا، مما يسلط الضوء على مستقبل الاتصالات في القطاعات الحيوية.'
            : 'STC Specialized presents cutting-edge critical communications solutions at LEAP 2025 technology conference, highlighting the future of communications in vital sectors.'
          }
        </p>
      `
    },
    'stc-specialized-launches-bcn-for-vital-sector-continuity': {
      title: locale === 'ar' ? 'STC Specialized تطلق شبكة الأعمال الحرجة (BCN) لدعم استمرارية العمليات في القطاعات الحيوية.' : 'STC Specialized launches the Business Critical Network (BCN) to support operational continuity in vital sectors.',
      image: '/assets/img/news-4.png',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'أعلنت STC Specialized، ذراع الحلول التشغيلية لمجموعة stc، عن إطلاق خدمة شبكة الأعمال الحرجة (BCN) المتقدمة، المطورة خصيصًا لتلبية احتياجات القطاعات الحيوية التي تعتمد على العمليات المستمرة والاتصال الفوري في جميع الظروف.'
            : 'STC Specialized, the operational solutions arm of stc Group, has announced the launch of its advanced Business Critical Network (BCN) service, developed specifically to meet the needs of vital sectors that rely on continuous operations and instant communication under all circumstances.'
          }
        </p>
        <p>
          ${locale === 'ar'
            ? 'BCN هي شبكة اتصالات خاصة ومعزولة بالكامل، منفصلة تمامًا عن الشبكات العامة، مما يجعلها الخيار الأمثل للقطاعات التي لا تحتمل التوقف أو التأخير - مثل السلامة العامة والرعاية الصحية وعمليات الحج والنقل والطاقة والمجالات الحرجة الأخرى.'
            : 'BCN is a private and fully isolated communication network, completely separated from public networks, making it the ideal choice for sectors where downtime or delay is not an option — such as public safety, healthcare, Hajj operations, transportation, energy, and other critical fields.'
          }
        </p>
        <h4>
          ${locale === 'ar' ? 'الميزات الرئيسية لشبكة BCN:' : 'Key Features of the BCN Network:'}
        </h4>
        <ul>
          <li>${locale === 'ar' ? 'تغطية موسعة عبر المملكة' : 'Extended coverage across the Kingdom'}</li>
          <li>${locale === 'ar' ? 'الامتثال للمعايير العالمية (3GPP)' : 'Compliance with global standards (3GPP)'}</li>
          <li>${locale === 'ar' ? 'تشفير متقدم لحماية البيانات' : 'Advanced encryption for data protection'}</li>
          <li>${locale === 'ar' ? 'أجهزة معتمدة ومقاومة للبيئات الميدانية القاسية' : 'Certified rugged devices for harsh field environments'}</li>
          <li>${locale === 'ar' ? 'مراقبة في الوقت الفعلي وتتبع الفرق وإدارة المهام' : 'Real-time monitoring, team tracking, and task management'}</li>
          <li>${locale === 'ar' ? 'جاهزية التكامل الكامل مع أنظمة التشغيل والطوارئ والتحكم' : 'Full integration readiness with operational, emergency, and control systems'}</li>
        </ul>
        <p>
          ${locale === 'ar'
            ? 'أكدت STC Specialized أن الخدمة متاحة الآن للاشتراك من خلال التواصل مع فريقها المتخصص لتقييم المتطلبات التشغيلية وتفعيل الخدمة بسرعة وكفاءة.'
            : 'STC Specialized confirmed that the service is now available for subscription by contacting their expert team to assess operational requirements and activate the service swiftly and efficiently.'
          }
        </p>
      `
    },
    'specialized-by-stc-supports-hajj-season-with-advanced-readiness': {
      title: locale === 'ar' ? 'كجزء من جهودها المستمرة لدعم القطاعات الحيوية في المملكة، تبرز Specialized by stc جاهزيتها التقنية خلال موسم الحج.' : 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-1.png',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'STC Specialized تقدم دعمًا شاملاً لموسم الحج من خلال حلول اتصالات متطورة تضمن التنسيق الأمثل والسلامة لجميع المشاركين.'
            : 'STC Specialized provides comprehensive support for the Hajj season through advanced communication solutions ensuring optimal coordination and safety for all participants.'
          }
        </p>
      `
    }
  };

  const relatedNews = [
    {
      slug: 'specialized-by-stc-showcases-readiness-during-hajj-season',
      title: locale === 'ar' ? 'كجزء من جهودها المستمرة لدعم القطاعات الحيوية في المملكة، تبرز Specialized by stc جاهزيتها التقنية خلال موسم الحج.' : 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-2.png'
    },
    {
      slug: 'specialized-by-stc-supports-hajj-season-with-advanced-readiness',
      title: locale === 'ar' ? 'كجزء من جهودها المستمرة لدعم القطاعات الحيوية في المملكة، تبرز Specialized by stc جاهزيتها التقنية خلال موسم الحج.' : 'As part of its ongoing efforts to support vital sectors in the Kingdom, Specialized by stc showcases its technical readiness during the Hajj season.',
      image: '/assets/img/news-1.png'
    },
    {
      slug: 'integrated-future-critical-communications-leap-2025',
      title: locale === 'ar' ? 'نحو مستقبل متكامل للاتصالات الحرجة… مشاركتنا في LEAP 2025' : 'Toward an integrated future for critical communications… Our participation in LEAP 2025',
      image: '/assets/img/news-3.png'
    },
    {
      slug: 'stc-specialized-launches-bcn-for-vital-sector-continuity',
      title: locale === 'ar' ? 'STC Specialized تطلق شبكة الأعمال الحرجة (BCN) لدعم استمرارية العمليات في القطاعات الحيوية.' : 'STC Specialized launches the Business Critical Network (BCN) to support operational continuity in vital sectors.',
      image: '/assets/img/news-4.png'
    }
  ];

  const article = newsArticles[slug as keyof typeof newsArticles];

  if (!article) {
    notFound();
  }

  return (
    <>
      {/* News Banner */}
      <section className="news-banner">
        {article.image && <img src={article.image} className="img-fluid" alt="poster" />}
        <h2 className="title">
          {article.title}
        </h2>
      </section>
      
      {/* News Single Section */}
      <section className="blog-section blog-single-section news-single-section">
        <div className="blog-content-text" data-aos="fade-up">
          <div className="container-fluid px-7">
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
        </div>
      </section>

      {/* Last Posts Section with Swiper */}
      <section className="last-posts-section">
        <div className="container-fluid px-7">
          <div className="title d-flex" data-aos="fade-up">
            <h2>
              {locale === 'ar' ? 'تصفح المزيد من الأخبار' : 'Browse more news'}
            </h2>
            <Link href={`/${locale}/news`} className="btn-default-red">
              {locale === 'ar' ? 'تصفح المزيد' : 'Browse more'}
            </Link>
          </div>
          <div className="slider" data-aos="fade-up">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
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
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 30,
                },
              }}
            >
              {relatedNews.map((news, index) => (
                <SwiperSlide key={index}>
                  <div className="post-content">
                    <Link href={`/${locale}/news/${news.slug}`} className="img-content">
                      {news.image && <img src={news.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="date">{locale === 'ar' ? '15 يونيو 2025' : '15 June 2025'}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {news.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={`/${locale}/news/${news.slug}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M13 10.8V2M13 2H4.2M13 2L2 13" stroke="#FF385E" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          {locale === 'ar' ? 'اقرأ الآن' : 'Read now'}
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 