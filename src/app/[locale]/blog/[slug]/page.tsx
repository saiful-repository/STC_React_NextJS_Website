'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ContactForm from '@/components/ContactForm';

interface BlogArticlePageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { locale, slug } = React.use(params);

  // Mock blog articles data
  const blogArticles = {
    'future-of-stc-fora-service': {
      title: locale === 'ar' ? 'مستقبل خدمة STC Fora  الابتكارات والتقدمات القادمة.' : 'The Future of Fawran by stc  Innovations and Upcoming Advancements.',
      image: '/assets/img/blog1.png',
      readTime: locale === 'ar' ? 'قراءة 5 دقائق' : '5-minute read',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar' 
            ? 'في عالم سريع التطور، تبقى الحاجة إلى حلول اتصالات آمنة وفورية أمرًا حيويًا - خاصة للقطاعات التي تعتمد على السرعة والدقة في اتخاذ القرار، مثل الأمن والبنية التحتية الحرجة والعمليات الصناعية والخدمات الميدانية.'
            : 'In a rapidly evolving world, the need for secure and instant communication solutions remains vital—especially for sectors that rely on speed and accuracy in decision-making, such as security, critical infrastructure, industrial operations, and field services.'
          }
        </p>
        <p>
          ${locale === 'ar'
            ? 'هنا يبرز "فوران" من stc كحل رائد، يجمع بين السرعة والأمان والتكامل لتوفير نظام بيئي للاتصالات في الوقت الفعلي يدعم البيئات الحرجة للمهام بغض النظر عن التحدي.'
            : 'This is where Fawran by stc emerges as a leading solution, combining speed, security, and integration to provide a real-time communication ecosystem that supports mission-critical environments regardless of the challenge.'
          }
        </p>
        <h3>${locale === 'ar' ? 'ما الجديد في فوران؟ ابتكارات تغير قواعد اللعبة' : 'What\'s New in Fawran? Game-Changing Innovations'}</h3>
        <h4>${locale === 'ar' ? 'تكامل شبكة 5G' : '5G Network Integration'}</h4>
        <p>
          ${locale === 'ar'
            ? 'قريبًا، سيكون فوران متوافقًا بالكامل مع شبكات 5G، مما يجلب:'
            : 'Soon, Fawran will be fully compatible with 5G networks, bringing:'
          }
        </p>
        <ul>
          <li>${locale === 'ar' ? 'اتصال فائق السرعة واستجابة في الوقت الفعلي.' : 'Ultra-fast connectivity and real-time responsiveness.'}</li>
          <li>${locale === 'ar' ? 'بث مباشر عالي الجودة من الميدان.' : 'High-quality live streaming from the field.'}</li>
          <li>${locale === 'ar' ? 'كفاءة متزايدة في نقل البيانات في الوقت الفعلي بين الأجهزة الذكية.' : 'Increased efficiency in real-time data transmission between smart devices.'}</li>
        </ul>
      `
    },
    'critical-alerts-enhance-transport-safety': {
      title: locale === 'ar' ? 'شبكة BCN من stc: العمود الفقري للاتصالات من أجل تنقل أذكى وأكثر أمانًا.' : 'BCN by stc: The Communication Backbone for Smarter, Safer Mobility.',
      image: '/assets/img/blog3.png',
      readTime: locale === 'ar' ? 'قراءة 5 دقائق' : '5-minute read',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'كيف تقوم أنظمة التنبيه الفوري بثورة في سلامة النقل وبروتوكولات الاستجابة للطوارئ.'
            : 'How instant alert systems are revolutionizing transportation safety and emergency response protocols.'
          }
        </p>
      `
    },
    'importance-of-instant-alerts-in-emergency-response': {
      title: locale === 'ar' ? 'شبكة BCN من stc: بنية تحتية ذكية للاتصالات من أجل الاستعداد والاستجابة السريعة.' : 'BCN Network by stc: A Smart Communications Infrastructure for Readiness and Rapid Response.',
      image: '/assets/img/blog2.png',
      readTime: locale === 'ar' ? 'قراءة 5 دقائق' : '5-minute read',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'فهم الدور الحاسم للاتصال في الوقت الفعلي في حالات الطوارئ وإدارة الأزمات.'
            : 'Understanding the critical role of real-time communication in emergency situations and crisis management.'
          }
        </p>
      `
    },
    'seamless-integration-critical-business-network-stc': {
      title: locale === 'ar' ? 'التكامل السلس: كيف تجمع شبكة الأعمال الحرجة من stc بين أنظمة الاتصالات المتنوعة؟' : 'Seamless Integration: How stc\'s Business Critical Network Brings Together Diverse Communication Systems?',
      image: '/assets/img/blog4.png',
      readTime: locale === 'ar' ? 'قراءة 5 دقائق' : '5-minute read',
      date: locale === 'ar' ? '15 يونيو 2025' : '15 June 2025',
      content: `
        <p>
          ${locale === 'ar'
            ? 'استكشاف كيفية دمج أنظمة الاتصالات المختلفة في شبكة موحدة للأعمال الحرجة.'
            : 'Exploring how different communication systems are integrated into a unified critical business network.'
          }
        </p>
      `
    }
  };

  const relatedBlogs = [
    {
      slug: 'importance-of-instant-alerts-in-emergency-response',
      title: locale === 'ar' ? 'شبكة BCN من stc: بنية تحتية ذكية للاتصالات من أجل الاستعداد والاستجابة السريعة.' : 'BCN Network by stc: A Smart Communications Infrastructure for Readiness and Rapid Response.',
      image: '/assets/img/blog2.png'
    },
    {
      slug: 'seamless-integration-critical-business-network-stc',
      title: locale === 'ar' ? 'التكامل السلس: كيف تجمع شبكة الأعمال الحرجة من stc بين أنظمة الاتصالات المتنوعة؟' : 'Seamless Integration: How stc\'s Business Critical Network Brings Together Diverse Communication Systems?',
      image: '/assets/img/blog4.png'
    },
    {
      slug: 'critical-alerts-enhance-transport-safety',
      title: locale === 'ar' ? 'شبكة BCN من stc: العمود الفقري للاتصالات من أجل تنقل أذكى وأكثر أمانًا.' : 'BCN by stc: The Communication Backbone for Smarter, Safer Mobility.',
      image: '/assets/img/blog3.png'
    },
    {
      slug: 'future-of-stc-fora-service',
      title: locale === 'ar' ? 'مستقبل فوران من stc  الابتكارات والتقدمات القادمة.' : 'The Future of Fawran by stc  Innovations and Upcoming Advancements.',
      image: '/assets/img/blog1.png'
    }
  ];

  const article = blogArticles[slug as keyof typeof blogArticles];

  if (!article) {
    notFound();
  }

  return (
    <>
      {/* Blog Single Section */}
      <section className="blog-section blog-single-section">
        <div className="container">
          <div className="last-post-added" data-aos="fade-up">
            <h2 className="title">
              {article.title}
            </h2>
          </div>
          <div className="post-content" data-aos="zoom-in-up">
            <div className="img-content">
              {article.image && <img src={article.image} className="img-fluid" alt="poster" />}
              <div className="overlay">
                <div className="time">{article.readTime}</div>
                <div className="date">{article.date}</div>
              </div>
            </div>
            <div className="social-share-content">
              <a href="#" className="social-share-content-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M24.4999 8.93676V9.33342C24.5008 10.5772 24.0053 11.7699 23.1232 12.6467L19.8332 15.9483C19.2194 16.5563 18.2305 16.5563 17.6167 15.9483L17.5 15.82C17.2776 15.5932 17.2776 15.2301 17.5 15.0033L21.5132 10.9901C21.9415 10.5459 22.1764 9.9503 22.1666 9.33342V8.93676C22.167 8.31489 21.9193 7.71854 21.4782 7.28011L20.7199 6.52179C20.2815 6.08075 19.6852 5.83297 19.0632 5.83346H18.6666C18.0447 5.83297 17.4484 6.08075 17.01 6.52179L12.9967 10.5001C12.7699 10.7224 12.4068 10.7224 12.18 10.5001L12.0517 10.3717C11.4437 9.75793 11.4437 8.76893 12.0517 8.1551L15.3533 4.8418C16.2359 3.97256 17.4279 3.48988 18.6666 3.50016H19.0632C20.3013 3.49918 21.489 3.99021 22.3649 4.86514L23.1349 5.63514C24.0098 6.51105 24.5008 7.69873 24.4999 8.93676ZM10.0916 16.2633L16.2632 10.0918C16.3728 9.98133 16.5219 9.91921 16.6774 9.91921C16.8329 9.91921 16.982 9.98133 17.0916 10.0918L17.9082 10.9084C18.0186 11.0179 18.0808 11.167 18.0808 11.3226C18.0808 11.4781 18.0186 11.6272 17.9082 11.7368L11.7366 17.9083C11.627 18.0188 11.4779 18.0809 11.3224 18.0809C11.1669 18.0809 11.0178 18.0188 10.9083 17.9083L10.0916 17.0917C9.98116 16.9821 9.91905 16.833 9.91905 16.6775C9.91905 16.522 9.98116 16.3729 10.0916 16.2633ZM15.8199 17.5C15.5931 17.2776 15.23 17.2776 15.0032 17.5L11.0016 21.4783C10.5603 21.9222 9.95919 22.1702 9.33328 22.1665H8.93661C8.31473 22.1671 7.71839 21.9193 7.27997 21.4783L6.52163 20.72C6.0806 20.2816 5.83282 19.6852 5.83331 19.0633V18.6667C5.83282 18.0447 6.0806 17.4484 6.52163 17.01L10.5116 12.9967C10.7339 12.7699 10.7339 12.4069 10.5116 12.18L10.3833 12.0517C9.76944 11.4438 8.78044 11.4438 8.16662 12.0517L4.87666 15.3533C3.99457 16.2302 3.49902 17.4229 3.5 18.6667V19.075C3.50212 20.309 3.99291 21.4919 4.86499 22.3649L5.63498 23.1349C6.51089 24.0099 7.69858 24.5009 8.93661 24.4999H9.33328C10.5623 24.5071 11.7445 24.0291 12.6232 23.1699L15.9482 19.845C16.5562 19.2311 16.5562 18.2421 15.9482 17.6283L15.8199 17.5Z" fill="#FF385E"/>
                </svg>
              </a>
              <a href="#" className="social-share-content-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <g clipPath="url(#clip0_1837_7696)">
                    <path d="M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516Z" fill="#FF385E"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1837_7696">
                      <rect width="24" height="24" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </a>
              <a href="#" className="social-share-content-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18.3263 1.90381H21.6998L14.3297 10.3273L23 21.7898H16.2112L10.894 14.8378L4.80995 21.7898H1.43443L9.31743 12.7799L1 1.90381H7.96111L12.7674 8.25814L18.3263 1.90381ZM17.1423 19.7706H19.0116L6.94539 3.81694H4.93946L17.1423 19.7706Z" fill="#FF385E"/>
                </svg>
              </a>
              <a href="#" className="social-share-content-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M25.6666 14.3542C25.6666 7.87147 20.4433 2.61621 13.9999 2.61621C7.55659 2.61621 2.33325 7.87147 2.33325 14.3542C2.33325 20.2128 6.59957 25.0689 12.177 25.9495V17.7472H9.21477V14.3542H12.177V11.7682C12.177 8.82633 13.9188 7.20135 16.5836 7.20135C17.8602 7.20135 19.1952 7.43061 19.1952 7.43061V10.3193H17.7242C16.2749 10.3193 15.8228 11.2241 15.8228 12.1524V14.3542H19.0585L18.5413 17.7472H15.8228V25.9495C21.4003 25.0689 25.6666 20.213 25.6666 14.3542Z" fill="#FF385E"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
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
              {locale === 'ar' ? 'عرض المزيد من المدونات' : 'View more blogs'}
            </h2>
            <Link href={`/${locale}/blog`} className="btn-default-red">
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
              {relatedBlogs.map((blog, index) => (
                <SwiperSlide key={index}>
                  <div className="post-content">
                    <Link href={`/${locale}/blog/${blog.slug}`} className="img-content">
                      {blog.image && <img src={blog.image} className="img-fluid" alt="poster" />}
                      <div className="overlay">
                        <div className="time">{locale === 'ar' ? 'قراءة 5 دقائق' : '5-minute read'}</div>
                        <div className="date">{locale === 'ar' ? '15 يونيو 2025' : '15 June 2025'}</div>
                      </div>
                    </Link>
                    <div className="title-post">
                      <h3>
                        {blog.title}
                      </h3>
                      <div className="d-flex justify-content-end">
                        <Link href={`/${locale}/blog/${blog.slug}`}>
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