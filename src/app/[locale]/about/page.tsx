'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import AOSInitializer from '@/components/AOSInitializer';
import ClientLogos from '@/components/ClientLogos';
import ContactForm from '@/components/ContactForm';
import BlogCarousel from '@/components/BlogCarousel';
import PageMetadata from '@/components/PageMetadata';

interface AboutPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function AboutPage({ params }: AboutPageProps) {
  const { locale } = React.use(params);

  useEffect(() => {
    // Read More Functionality for Leader Description
    const handleReadMoreClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const description = button.previousElementSibling as HTMLElement;
      const isExpanded = description?.classList.contains('expanded');
      
      if (isExpanded) {
        description?.classList.remove('expanded');
        button.classList.remove('active');
        button.innerHTML = 'Learn more <i class="fa-solid fa-chevron-down"></i>';
      } else {
        description?.classList.add('expanded');
        button.classList.add('active');
        button.innerHTML = 'Show less <i class="fa-solid fa-chevron-up"></i>';
      }
    };

    // Team Member Bio Toggle
    const handleReadBioClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const teamCard = button.closest('.team-card') as HTMLElement;
      const description = teamCard?.querySelector('.team-description') as HTMLElement;
      const isExpanded = description?.classList.contains('expanded');
      
      if (isExpanded) {
        description?.classList.remove('expanded');
        button.classList.remove('active');
        button.innerHTML = 'Learn more <i class="fa-solid fa-chevron-down"></i>';
      } else {
        description?.classList.add('expanded');
        button.classList.add('active');
        button.innerHTML = 'Show less <i class="fa-solid fa-chevron-up"></i>';
      }
    };

    // Add event listeners
    const readMoreButtons = document.querySelectorAll('.read-more');
    const readBioButtons = document.querySelectorAll('.read-bio');
    
    readMoreButtons.forEach(button => {
      button.addEventListener('click', handleReadMoreClick);
    });

    readBioButtons.forEach(button => {
      button.addEventListener('click', handleReadBioClick);
    });

    // Counter Animation
    const animateCounter = (element: HTMLElement, target: number, duration: number = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          element.textContent = target.toString();
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(start).toString();
        }
      }, 16);
    };

    // Initialize counter animation when elements come into view
    const counterElements = document.querySelectorAll('[data-counter]');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          const target = parseInt(element.getAttribute('data-counter') || '0');
          animateCounter(element, target);
          counterObserver.unobserve(element);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(element => {
      counterObserver.observe(element);
    });

    // Cleanup event listeners and observers
    return () => {
      readMoreButtons.forEach(button => {
        button.removeEventListener('click', handleReadMoreClick);
      });
      readBioButtons.forEach(button => {
        button.removeEventListener('click', handleReadBioClick);
      });
      counterObserver.disconnect();
    };
  }, []);

  return (
    <>
      <PageMetadata pageKey="about" locale={locale} />
      <AOSInitializer />
      
      {/* About Section */}
      <section className="about-section m-0" id="about_1">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
              <div className="about-image">
                <img src="/assets/img/about-banner.png" className="img-fluid" alt="about-banner" />
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="400">
              <div className="about-content">
                <h1 className="about-title">
                  We empower critical communications, with uninterrupted confidence.
                </h1>
                <p className="about-subtitle">
                  specialized by stc is the strategic arm for mission-critical communications under the stc Group. Since its establishment in 2005, it has earned a solid reputation as the trusted technology partner for key sectors across the Kingdom.
                </p>
                <p className="about-subtitle">
                  We enable real-time, secure communication for both public and private entities through advanced technologies such as Push-to-Talk (PTT), TETRA systems, control centers, location-based services, and innovative solutions approved by the Communications, Space & Technology Commission (CST).
                </p>
                <p className="about-subtitle">
                  With over 20 years of hands-on expertise, we specialize in tailored solutions that elevate public safety, enhance emergency response, and ensure seamless connectivity between field and command. specialized benefits from stc's infrastructure and global partnerships, allowing us to drive innovation and deliver services aligned with international standards.
                </p>
                <p className="about-subtitle">
                  By championing digital transformation and upholding excellence in performance and quality, we remain focused on our mission: to be the leading provider of critical and group communication services across the Kingdom and the wider region.
                </p>
                <Link href={`/${locale}/contact`} className="btn-default-red">
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="our-team-section" id="about_2">
        <div className="leader-content" data-aos="fade-up">
          <div className="title">specialized by stc Leadership</div>
          <div className="box d-flex gap-2">
            <div className="leader-image">
              <img src="/assets/img/team1.png" alt="leader" />
            </div>
            <div className="leader-text">
              <h3 className="leader-title">
                Eng. Khaled bin Ibrahim Al-Dharrab
              </h3>
              <h4 className="leader-subtitle">Chief Executive Officer</h4>
              <div className="leader-description">
                <p>
                  Leading specialized by stc as its Chief Executive Officer, he brings over 23 years of experience in telecommunications, technology, and corporate transformation. He leads the company's strategic direction, innovation agenda, and operational excellence in delivering mission-critical communication solutions. Renowned for delivering impact, he has led large-scale, high-impact projects that have contributed to the transformation and expansion of stc's telecommunications and digital capabilities across the Kingdom of Saudi Arabia.
                  <br />
                  Throughout his career, he has played a key role in advancing Saudi Arabia's digital infrastructure, spearheading major strategic initiatives, and holding several executive positions at stc — most recently serving as Vice President of Technology Strategy & Architecture. His contributions have included the rollout of advanced telecom networks, enhancement of operational frameworks, and the introduction of innovative technologies tailored for public safety and secure communications.
                  <br />
                  Under his leadership, specialized by stc plays a vital role in supporting national security, emergency response, and digital infrastructure modernization across key sectors.
                </p>
              </div>
              <span className="read-more">Learn more <i className="fa-solid fa-chevron-down"></i></span>
            </div>
          </div>
        </div>
        <div className="container-fluid px-7 mt-5">
          <div className="team-row pt-5" id="about_3">
            <div className="section-header" data-aos="fade-up">
              <div className="heading">
                <h2 className="section-title">Executive Leadership</h2>
                <p className="section-subtitle">
                  Meet the Leaders Behind specialized by stc
                </p>
              </div>
            </div>
            <div className="row row-cards">
              <div className="col-lg-3 col-6" data-aos="fade-up">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team2.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Noura A. S. Al Akeel</h3>
                      <h4 className="team-position">Chief Strategy & Governance Officer</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Serving as the Chief Strategy and Governance Officer at specialized by stc, she brings over 18 years of experience in business, technology, and digital transformation. She has held regional and international leadership roles at prominent companies — most recently at stc and SAP — managing teams and operations across multiple geographies. Her contribution spans driving strategic initiatives, establishing governance frameworks, leading organizational transformation programs, and leveraging deep expertise in sales strategy and performance management to enhance revenue performance and organizational agility.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="100">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team3.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Waleed Al Marshad</h3>
                      <h4 className="team-position">Chief Executive Officer of Corporate Excellence</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Serving as the Chief of Business Excellence at specialized by stc, he brings over 18 years of experience across telecommunications, technology, and logistics. He has held leadership positions at Intigral by stc and Tahakom, contributing to corporate strategy development, performance culture enhancement, and employee experience transformation.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="200">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team4.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Al waleed Moaither</h3>
                      <h4 className="team-position">Chief Financial Officer</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Serving as the Chief Finance Officer of specialized by stc, he brings over 22 years of expertise in treasury and financial management. He has held key leadership positions at both SABIC and stc, where he oversaw major financing operations and played a strategic role in shaping investment initiatives and supporting digital transformation efforts.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="300">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team5.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Hesham Al Momen</h3>
                      <h4 className="team-position">Chief Technology Officer</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Serving as the Chief Technology Officer at specialized by stc, he brings over 20 years of experience in technology, telecommunications, and digital infrastructure. He has held senior leadership roles focused on developing advanced technology solutions, leading strategic digital initiatives, and forging partnerships across both government and private sectors.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="400">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team6.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Yasser Alnajem</h3>
                      <h4 className="team-position">Chief Internal Audit</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Serving as the Chief of Internal Audit at specialized by stc, he brings over 17 years of executive experience in internal audit, governance, risk management, and compliance. He has held leadership roles at prominent organizations including the Industrial Development Fund and stc, where he built robust control systems and led the transition toward a data-driven audit environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="team-row pt-5" id="about_4">
            <div className="section-header" data-aos="fade-up">
              <div className="heading">
                <h2 className="section-title pb-4">Board of Directors</h2>
              </div>
            </div>
            <div className="row row-directors">
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="100">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team9.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Olayan AlWetaid</h3>
                      <h4 className="team-position">Chairman</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      CEO of stc since March 28, 2021. Chairman of SAMENA Telecommunications Council and Board Member at Telefónica since February 2025. Over 20 years of experience in telecom and IT, previously held key executive positions within stc and its subsidiaries, including CEO of stc Bahrain and VP of Consumer Business Unit.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team7.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Nasser Al-Nasser</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Board Member at Bank Albilad since April 2022. Former CEO of stc (2018–2021) and COO (2015–2018). Held leadership roles at Mobily and CITC, and chaired stc Solutions, SAMENA, and GSMA board positions. Recognized as Best CEO in Telecom in 2019.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="200">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team8.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Haitham Al-Faraj</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Chief Technology Officer of stc since April 2022. Chairman of Sirar by stc, Vice Chairman of Solutions by stc, and board member of Tawal. Held senior technology leadership roles at stc and Mobily, with over 20 years of experience in telecom infrastructure and IT operations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="300">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team10.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Riyadh Muawad</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      The Chief Executive Officer of the Business Unit at stc since March 2019. He also serves as Chairman of the Board of stc Solutions and specialized by stc, and as Vice Chairman of the Board of Saudi Cloud Computing Company since 2022. He previously held leadership positions at Cisco and Viva Kuwait, bringing extensive experience in the telecommunications sector and digital transformation.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="400">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team11.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Ibrahim Al-Suwail</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      He has held several leadership positions at stc, including Vice President of Operators and Sales and Board Member at specialized by stc. He brings extensive experience in commercial operations and sales, and previously worked at the General Investment Authority and National Radio & Telecommunications.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="500">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team12.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Ameen Alshiddi</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Board Member at specialized by stc, bringing valuable expertise in strategic governance and business development to support the company's mission-critical communication objectives.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="600">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team13.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Emad Alaoudah</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Board Member at specialized by stc, contributing strategic insight and leadership experience to advance the company's mission-critical communication initiatives across key sectors.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay="700">
                <div className="team-card">
                  <div className="team-image">
                    <img src="/assets/img/team14.png" alt="team member" className="img-fluid" />
                  </div>
                  <div className="team-content">
                    <div className="team-info">
                      <h3 className="team-name">Mathad Alajmi</h3>
                      <h4 className="team-position">Board Member</h4>
                    </div>
                    <div className="team-action">
                      <span className="read-bio">Learn more <i className="fa-solid fa-chevron-down"></i></span>
                    </div>
                  </div>
                  <div className="team-description">
                    <p>
                      Board Member at specialized by stc, providing strategic governance and industry expertise to support the company's leadership in mission-critical communication solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="container-fluid px-7">
          <div className="box">
            <div className="vision-image" data-aos="zoom-in-up">
              <div className="content">
                <img src="/assets/img/about4.png" className="img-fluid" alt="vision-image" />
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6" data-aos="fade-left">
                <div className="vision-title">
                  <h2>
                    Every number is a step toward the future.
                  </h2>
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-right">
                <div className="vision-subtitle">
                  <p>
                    We deliver security, rapid response, and reliable networks that support vital sectors. Our numbers reflect our unwavering commitment to excellence.
                  </p>
                </div>
                <div className="vision-counter">
                  <div className="row">
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span>+</span>
                          <span data-counter="429">429</span>
                          <span>k</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>Successful hajj calls</h3>
                          <p>
                            During the Hajj season alone, over 429k calls were managed with high efficiency and network stability.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span>+</span>
                          <span data-counter="210">210</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>TETRA Network Operations Site</h3>
                          <p>
                            Covering the Kingdom to ensure secure communication anytime and anywhere.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span>+</span>
                          <span data-counter="500">500</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>specialized employee</h3>
                          <p>
                            designing, operating and supporting mission critical communication solutions with high professionalism.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span data-counter="2005">2005</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>Year of Establishment</h3>
                          <p>
                            Over 20 years of experience supporting government and vital entities.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span>+</span>
                          <span data-counter="91">91</span>
                          <span>k</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>Users</h3>
                          <p>
                            More than 91K users trust our services to ensure secure communications anytime and anywhere.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="vision-counter-item">
                        <div className="vision-counter-item-number">
                          <span data-counter="7">7</span>/<span data-counter="24">24</span>
                        </div>
                        <div className="vision-counter-item-title">
                          <h3>24/7 Support</h3>
                          <p>
                            We provide continuous support to ensure secure communications across the Kingdom, anytime and anywhere.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="vision-footer">
              <div className="row">
                <div className="col-lg-6" data-aos="fade-up">
                  <div className="vision-footer-title">
                    <img src="/assets/img/security.png" alt="security" />
                    <h3>Our Mission</h3>
                    <p>
                      We lead the future with secure, customized solutions that support mission-critical communications. Through an effective strategy and high efficiency, we strive to be the premier partner in emergency response and sensitive operations.
                    </p>
                  </div>
                </div>
                <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                  <div className="vision-footer-title">
                    <img src="/assets/img/eye.png" alt="eye" />
                    <h3>Our Vision</h3>
                    <p>
                      To be the trusted choice in mission-critical communication services by delivering innovative solutions that enhance our clients readiness and support their effective response in all situations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container-fluid px-7">
          <div className="title text-center mb-5" data-aos="fade-up">
            <h2>Our Core Values</h2>
          </div>
          <div className="content">
            <div className="values-row" data-aos="fade-up">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="values-image">
                    <img src="/assets/img/about1.png" alt="values" className="img-fluid" />
                  </div>
                  <div className="values-text">
                    <h3 className="values-title">Vitality</h3>
                    <p className="values-description">We continuously strive to adopt and enhance better methods within our core values, guided by a fresh, smart, and innovative vision.</p>
                  </div>
                </div>
                <div className="col-lg-6 d-flex justify-content-end">
                  <div className="values-words">
                    <div className="word-item">We are flexible</div>
                    <div className="word-item">Collaborative</div>
                    <div className="word-item">Innovative</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="values-row" data-aos="fade-up" data-aos-delay="200">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="values-image">
                    <img src="/assets/img/about2.png" alt="values" className="img-fluid" />
                  </div>
                  <div className="values-text">
                    <h3 className="values-title">Dedication.</h3>
                    <p className="values-description">We are committed to delivering the future in the most rewarding way for our customers and employees.</p>
                  </div>
                </div>
                <div className="col-lg-6 d-flex justify-content-end">
                  <div className="values-words">
                    <div className="word-item">Considerate</div>
                    <div className="word-item">Committed</div>
                    <div className="word-item">Innovative</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="values-row" data-aos="fade-up" data-aos-delay="400">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="values-image">
                    <img src="/assets/img/about3.png" alt="values" className="img-fluid" />
                  </div>
                  <div className="values-text">
                    <h3 className="values-title">Initiative</h3>
                    <p className="values-description">We are relentless in our pursuit of the best possible solutions for our clients.</p>
                  </div>
                </div>
                <div className="col-lg-6 d-flex justify-content-end">
                  <div className="values-words">
                    <div className="word-item">Innovative</div>
                    <div className="word-item">Curious</div>
                    <div className="word-item">Proactive</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <ClientLogos locale={locale} />

      {/* Blogs Section */}
      <BlogCarousel locale={locale} />

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
}