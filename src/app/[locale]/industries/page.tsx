'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { industriesData } from '@/data/mock/industries';
import ContactForm from '@/components/ContactForm';

interface IndustriesPageProps {
  params: Promise<{
    locale: string;
  }>;
}

// Define industry mapping with proper order and icons
const industryMapping = [
  {
    id: 'hajj',
    icon: '/assets/img/industries/industry-icon1.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover1.png',
    bgImage: '/assets/img/industries/industry-img1.png',
    delay: 100
  },
  {
    id: 'entertainment-and-tourism',
    icon: '/assets/img/industries/industry-icon2.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover2.png',
    bgImage: '/assets/img/industries/industry-img2.png',
    delay: 150
  },
  {
    id: 'public-safety',
    icon: '/assets/img/industries/industry-icon3.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover3.png',
    bgImage: '/assets/img/industries/industry-img3.png',
    delay: 200
  },
  {
    id: 'real-estate',
    icon: '/assets/img/industries/industry-icon4.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover4.png',
    bgImage: '/assets/img/industries/industry-img4.png',
    delay: 250
  },
  {
    id: 'defense',
    icon: '/assets/img/industries/industry-icon5.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover5.png',
    bgImage: '/assets/img/industries/industry-img5.png',
    delay: 300
  },
  {
    id: 'oil-and-gas',
    icon: '/assets/img/industries/industry-icon6.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover6.png',
    bgImage: '/assets/img/industries/industry-img6.png',
    delay: 350
  },
  {
    id: 'retail',
    icon: '/assets/img/industries/industry-icon7.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover7.png',
    bgImage: '/assets/img/industries/industry-img7.png',
    delay: 400
  },
  {
    id: 'healthcare',
    icon: '/assets/img/industries/industry-icon8.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover8.png',
    bgImage: '/assets/img/industries/industry-img8.png',
    delay: 450
  },
  {
    id: 'public-services',
    icon: '/assets/img/industries/industry-icon10.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover10.png',
    bgImage: '/assets/img/industries/industry-img10.png',
    delay: 550
  },
  {
    id: 'financial-and-banking-services',
    icon: '/assets/img/industries/industry-icon11.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover11.png',
    bgImage: '/assets/img/industries/industry-img11.png',
    delay: 600
  },
  {
    id: 'transportation-and-logistics',
    icon: '/assets/img/industries/industry-icon13.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover13.png',
    bgImage: '/assets/img/industries/industry-img13.png',
    delay: 700
  },
  {
    id: 'industrial',
    icon: '/assets/img/industries/industry-icon15.png',
    hoverIcon: '/assets/img/industries/industry-icon-hover15.png',
    bgImage: '/assets/img/industries/industry-img15.png',
    delay: 800
  }
];

export default function IndustriesPage({ params }: IndustriesPageProps) {
  const { locale } = React.use(params);

  return (
    <>
      {/* Inner Banner */}
      <section className="inner-banner-section" style={{backgroundImage: 'url(\'/assets/img/industries/industry-map.png\')'}}>
        <div className="container-fluid px-5" data-aos="fade-up">
          <div className="row justify-content-center align-items-center text-center">
            <div className="col-lg-6">
              <h1>
                Choose Your Industry
                <br />
                And Explore Suitable Solutions
              </h1>
              <p>
                We support various vital sectors through specialized communication solutions designed to meet your needs, wherever your field is. Discover how we can empower your sector with the latest technologies and expertise
              </p>
              <Link href={`/${locale}/contact`} className="btn-default-red">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries List */}
      <section className="industries-list-section">
        <div className="container-fluid px-5">
          <ul className="industries-list">
            {industryMapping.map((item) => {
              const industry = industriesData[item.id];
              if (!industry) return null;
              
              return (
                <li key={item.id} data-aos="fade-up" data-aos-delay={item.delay}>
                  <Link href={`/${locale}/industries/${item.id}`}>
                    <div className="content">
                      <img src={item.icon} className="img-fluid" alt="icon" />
                      <span>{industry.title}</span>
                    </div>
                    <div className="overlay" style={{backgroundImage: `url(${item.bgImage})`}}>
                      <img src={item.hoverIcon} className="img-fluid" alt="icon" />
                      <span>{industry.title}</span>
                      <div className="buttont">
                        <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
                          <path d="M18.9276 7.82789L18.9532 19.1579L17.8279 19.1579L17.8279 9.69492L7.98123 19.5415L7.21396 18.7743L17.0606 8.92765L7.5976 8.92765L7.62317 7.82789L18.9276 7.82789Z" fill="white"/>
                        </svg>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
} 