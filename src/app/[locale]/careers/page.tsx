'use client';

import React from 'react';
import Link from 'next/link';
import PageMetadata from '@/components/PageMetadata';

interface CareersPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function CareersPage({ params }: CareersPageProps) {
  const { locale } = React.use(params);

  return (
    <>
      <PageMetadata pageKey="careers" locale={locale} />
      {/* Inner Banner */}
      <section className="career-banner-section">
        <div className="container-fluid px-7">
          <div className="banner-content-career" style={{backgroundImage: 'url(\'/assets/img/careers/banner.png\')'}}>
            <div className="row" data-aos="fade-up">
              <div className="col-lg-6 col-12">
                <h1>
                  Start your professional journey with us
                </h1>
                <p>
                  Be part of our team at specialized by stc, and contribute to building the Kingdom&apos;s digital future.
                  We believe in empowering national talents and providing a motivating work environment that supports your ambitions and develops your skills in one of the most vital sectors.
                </p>
                <Link href={`/${locale}/contact`} className="btn-default-red">
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>    
          </div>
        </div>
      </section>

      {/* Careers Info */}
      <section className="career-info-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-12" data-aos="fade-left">
              <div className="career-info-item">
                <div className="title">
                  <span>
                    What sets us apart?
                  </span>
                  <h2>
                    Flexible
                    <br />
                    Innovative
                    <br />
                    Fast decision-makers
                  </h2>
                </div>
                <p>
                  We believe that people are the true driving force behind every achievement.
                  We operate in an environment where purpose meets technology,
                  and ambition meets experience — to deliver specialized solutions
                  that support the Kingdom&apos;s critical infrastructure.
                  We are the executive arm of critical communications within stc Group.
                </p>
                <p>
                  Here, you&apos;re not just an employee —
                  you&apos;re an active contributor to shaping the future of critical communications,
                  developing services that impact lives and communities every day.
                  We give you the space to grow, the trust to lead, and the support to excel.
                </p>
                <p>
                  Join us if you&apos;re looking for deeper meaning in your work —
                  a place where your impact is visible from day one.
                </p>
                <Link href={`/${locale}/careers`} className="btn-default-red">
                  <span>Apply now</span>
                </Link>
              </div>
            </div>
            <div className="col-lg-6 col-12" data-aos="fade-right">
              <div className="career-info-item">
                <img src="/assets/img/careers/career-img.png" alt="info-img" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Jobs */}
      <section className="available-jobs-section">
        <div className="container-fluid px-7">
          <div className="job-typs">
            <div className="row" data-aos="fade-up">
              <div className="col-md-4 col-12">
                <Link href={`/${locale}/careers/cooperative-training`}>
                  <img src="/assets/img/careers/bg2.png" alt="cooperative-training" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        Cooperative Training
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      Apply now
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-md-4 col-12">
                <Link href={`/${locale}/careers/fresh-graduates`}>
                  <img src="/assets/img/careers/bg3.png" alt="fresh-graduates" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        Fresh Graduates
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      Apply now
                    </div>
                  </div>
                </Link>
              </div>
              <div className="col-md-4 col-12">
                <Link href={`/${locale}/careers/experienced-professionals`}>
                  <img src="/assets/img/careers/bg1.png" alt="experienced-professionals" className="img-fluid" />
                  <div className="content">
                    <div className="title">
                      <h3>
                        Experienced Professionals
                      </h3>
                    </div>
                    <div className="button">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M11 1V0H12V1H11ZM1.70711 11.7071C1.31658 12.0976 0.683418 12.0976 0.292893 11.7071C-0.0976311 11.3166 -0.0976311 10.6834 0.292893 10.2929L1.70711 11.7071ZM11 9H10V1H11H12V9H11ZM11 1V2H3V1V0H11V1ZM11 1L11.7071 1.70711L1.70711 11.7071L1 11L0.292893 10.2929L10.2929 0.292893L11 1Z" fill="#FF385E"/>
                      </svg>
                      Apply now
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 