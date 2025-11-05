'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import AOSInitializer from '@/components/AOSInitializer';
import ClientLogos from '@/components/ClientLogos';
import ContactForm from '@/components/ContactForm';
import BlogCarousel from '@/components/BlogCarousel';
import SEOHead from '@/components/SEOHead';
import { useAboutContent } from '@/lib/hooks/useAboutContent';
import { sanitizeHTML } from '@/lib/sanitize';

interface AboutPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function AboutPage({ params }: AboutPageProps) {
  const { locale } = React.use(params);
  const { data: aboutData, loading, error } = useAboutContent(locale);
  const t = getTranslations(locale);
  const [expandedCards, setExpandedCards] = React.useState<{ [key: string]: boolean }>({});

  const toggleCard = (cardId: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  useEffect(() => {
    // Handle anchor navigation from other pages
    const handleAnchorNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Wait for the page to fully render before scrolling
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 500); // Increased delay to ensure page is fully rendered
      }
    };

    // Handle anchor navigation on initial load
    handleAnchorNavigation();

    // Also handle it when the hash changes (for SPA navigation)
    const handleHashChange = () => {
      handleAnchorNavigation();
    };

    window.addEventListener('hashchange', handleHashChange);

    // Read More Functionality for Leader Description
    const handleReadMoreClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const description = button.previousElementSibling as HTMLElement;
      const isExpanded = description?.classList.contains('expanded');
      
      if (isExpanded) {
        description?.classList.remove('expanded');
        button.classList.remove('active');
        button.innerHTML = `${t.learnMore} <i class="fa-solid fa-chevron-down"></i>`;
      } else {
        description?.classList.add('expanded');
        button.classList.add('active');
        button.innerHTML = `${t.showLess} <i class="fa-solid fa-chevron-up"></i>`;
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
        button.innerHTML = `${t.learnMore} <i class="fa-solid fa-chevron-down"></i>`;
      } else {
        description?.classList.add('expanded');
        button.classList.add('active');
        button.innerHTML = `${t.showLess} <i class="fa-solid fa-chevron-up"></i>`;
      }
    };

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
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          const target = parseInt(element.getAttribute('data-counter') || '0');
          // console.log('Counter triggered for target:', target, 'element:', element);
          if (target > 0) {
            animateCounter(element, target);
            counterObserver.unobserve(element);
          }
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    // Add event listeners with a delay to ensure DOM is ready
    const setupEventListeners = () => {
      const readMoreButtons = document.querySelectorAll('.read-more');
      const readBioButtons = document.querySelectorAll('.read-bio');
      
      // console.log('Setting up event listeners - Found read-more buttons:', readMoreButtons.length);
      // console.log('Setting up event listeners - Found read-bio buttons:', readBioButtons.length);
      
      readMoreButtons.forEach(button => {
        button.removeEventListener('click', handleReadMoreClick);
        button.addEventListener('click', handleReadMoreClick);
      });

      readBioButtons.forEach(button => {
        button.removeEventListener('click', handleReadBioClick);
        button.addEventListener('click', handleReadBioClick);
      });

      // Observe counter elements after DOM is ready
      const counterElements = document.querySelectorAll('[data-counter]');
      // console.log('Found counter elements:', counterElements.length);
      counterElements.forEach(element => {
        const target = element.getAttribute('data-counter');
        // console.log('Counter target:', target);
        counterObserver.observe(element);
      });
    };

    // Setup event listeners with delay
    setTimeout(setupEventListeners, 200);

    // Cleanup event listeners and observers
    return () => {
      const readMoreButtons = document.querySelectorAll('.read-more');
      const readBioButtons = document.querySelectorAll('.read-bio');
      
      readMoreButtons.forEach(button => {
        button.removeEventListener('click', handleReadMoreClick);
      });
      readBioButtons.forEach(button => {
        button.removeEventListener('click', handleReadBioClick);
      });
      
      window.removeEventListener('hashchange', handleHashChange);
      counterObserver.disconnect();
    };
  }, [aboutData]);

  // Additional useEffect to handle anchor navigation after data is loaded
  useEffect(() => {
    if (aboutData && !loading) {
      const hash = window.location.hash;
      if (hash) {
        // Wait a bit more to ensure all content is rendered
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 1000); // Longer delay to ensure everything is rendered
      }
    }
  }, [aboutData, loading]);

  // Setup event listeners after data is loaded
  useEffect(() => {
    if (aboutData && !loading) {
      // Wait for DOM to be fully rendered
      setTimeout(() => {
        const readMoreButtons = document.querySelectorAll('.read-more');
        const readBioButtons = document.querySelectorAll('.read-bio');
        
          // console.log('Data loaded - Found read-more buttons:', readMoreButtons.length);
          // console.log('Data loaded - Found read-bio buttons:', readBioButtons.length);
        
        // Read More Functionality for Leader Description
        const handleReadMoreClick = (event: Event) => {
          const button = event.currentTarget as HTMLElement;
          const description = button.previousElementSibling as HTMLElement;
          const isExpanded = description?.classList.contains('expanded');
          
          if (isExpanded) {
            description?.classList.remove('expanded');
            button.classList.remove('active');
            button.innerHTML = `${t.learnMore} <i class="fa-solid fa-chevron-down"></i>`;
          } else {
            description?.classList.add('expanded');
            button.classList.add('active');
            button.innerHTML = `${t.showLess} <i class="fa-solid fa-chevron-up"></i>`;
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
            button.innerHTML = `${t.learnMore} <i class="fa-solid fa-chevron-down"></i>`;
          } else {
            description?.classList.add('expanded');
            button.classList.add('active');
            button.innerHTML = `${t.showLess} <i class="fa-solid fa-chevron-up"></i>`;
          }
        };

        readMoreButtons.forEach((button, index) => {
          // console.log(`Setting up read-more button ${index}:`, button);
          button.removeEventListener('click', handleReadMoreClick);
          button.addEventListener('click', handleReadMoreClick);
        });

        readBioButtons.forEach((button, index) => {
          // console.log(`Setting up read-bio button ${index}:`, button);
          button.removeEventListener('click', handleReadBioClick);
          button.addEventListener('click', handleReadBioClick);
        });
      }, 500); // Wait 500ms after data is loaded
    }
  }, [aboutData, loading, t.learnMore, t.showLess]);

  // Show loading state
  if (loading) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">{t.loadingAboutContent}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error || !aboutData) {
    return (
      <div className="container-fluid px-7 py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <div className="alert alert-danger" role="alert">
              <h4>{t.errorLoadingAboutContent}</h4>
              <p>{error || t.failedToLoadAboutContent}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {aboutData?.seoInfo && (
        <SEOHead 
          seoInfo={aboutData.seoInfo} 
          locale={locale}
          canonicalUrl={`/${locale}/about`}
        />
      )}
      <AOSInitializer />
      
      {/* About Section */}
      <section className="about-section m-0" id="about_1">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
              <div className="about-image">
                <img src={aboutData.image} className="img-fluid" alt="about-banner" />
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="400">
              <div className="about-content">
                <h1 className="about-title">
                  {aboutData.title}
                </h1>
                <div 
                  className="about-description"
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.description) }}
                />
                <Link href={aboutData.contactUsLink} className="btn-default-red">
                  <span>{aboutData.contactUsText}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="our-team-section" id="about_2">
        <div className="leader-content" data-aos="fade-up">
          <div className="title">{aboutData.leadership.heading}</div>
          <div className="box d-flex gap-2">
            <div className="leader-image">
              <img src={aboutData.leadership.image} alt="leader" />
            </div>
            <div className="leader-text">
              <h3 className="leader-title">
                {aboutData.leadership.name}
              </h3>
              <h4 className="leader-subtitle">{aboutData.leadership.designation}</h4>
              <div className="leader-description">
                <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.leadership.description) }} />
              </div>
              <span className="read-more">{t.learnMore} <i className="fa-solid fa-chevron-down"></i></span>
            </div>
          </div>
        </div>
        <div className="container-fluid px-7 mt-5">
          <div className="team-row pt-5" id="about_3">
            <div className="section-header" data-aos="fade-up">
              <div className="heading" dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.executeLeadership.heading) }} />
            </div>
            <div className="row row-cards">
              {aboutData.executeLeadership.data.map((member, index) => {
                const cardId = `executive-${index}`;
                const isExpanded = expandedCards[cardId] || false;
                
                return (
                  <div key={index} className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay={index * 100}>
                    <div className="team-card">
                      <div className="team-image">
                        <img src={member.image} alt="team member" className="img-fluid" />
                      </div>
                      <div className="team-content">
                        <div className="team-info">
                          <h3 className="team-name">{member.name}</h3>
                          <h4 className="team-position">{member.designation}</h4>
                        </div>
                        <div className="team-action">
                          <span 
                            className={`read-bio ${isExpanded ? 'active' : ''}`}
                            onClick={() => toggleCard(cardId)}
                            style={{ cursor: 'pointer' }}
                          >
                            {isExpanded ? t.showLess : t.learnMore} 
                            <i className={`fa-solid fa-chevron-${isExpanded ? 'up' : 'down'}`}></i>
                          </span>
                        </div>
                      </div>
                      <div className={`team-description ${isExpanded ? 'expanded' : ''}`}>
                        <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(member.description) }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="team-row pt-5" id="about_4">
            <div className="section-header" data-aos="fade-up">
              <div className="heading">
                <h2 className="section-title pb-4">{aboutData.boardOfDirector.heading}</h2>
              </div>
            </div>
            <div className="row row-directors">
              {aboutData.boardOfDirector.data.map((member, index) => {
                const cardId = `board-${index}`;
                const isExpanded = expandedCards[cardId] || false;
                
                return (
                  <div key={index} className="col-lg-3 col-6" data-aos="fade-up" data-aos-delay={index * 100}>
                    <div className="team-card">
                      <div className="team-image">
                        <img src={member.image} alt="team member" className="img-fluid" />
                      </div>
                      <div className="team-content">
                        <div className="team-info">
                          <h3 className="team-name">{member.name}</h3>
                          <h4 className="team-position">{member.designation}</h4>
                        </div>
                        <div className="team-action">
                          <span 
                            className={`read-bio ${isExpanded ? 'active' : ''}`}
                            onClick={() => toggleCard(cardId)}
                            style={{ cursor: 'pointer' }}
                          >
                            {isExpanded ? t.showLess : t.learnMore} 
                            <i className={`fa-solid fa-chevron-${isExpanded ? 'up' : 'down'}`}></i>
                          </span>
                        </div>
                      </div>
                      <div className={`team-description ${isExpanded ? 'expanded' : ''}`}>
                        <p>
                          Board Member at specialized by stc, providing strategic governance and industry expertise to support the company's leadership in mission-critical communication solutions.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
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
                <img src={aboutData.statistics.image} className="img-fluid" alt="vision-image" />
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6" data-aos="fade-left">
                <div className="vision-title">
                  <h2>
                    {aboutData.statistics.title}
                  </h2>
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-right">
                <div className="vision-subtitle">
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.statistics.description) }} />
                </div>
                <div className="vision-counter">
                  <div className="row">
                    {aboutData.statistics.data.map((stat, index) => (
                      <div key={index} className="col-6">
                        <div className="vision-counter-item">
                          <div className="vision-counter-item-number">
                            {(() => {
                              // Handle different number formats
                              if (stat.number.includes('/')) {
                                // For "7 / 24" format - animate first number only
                                const parts = stat.number.split('/');
                                return (
                                  <>
                                    <span data-counter={parts[0].trim()}>{parts[0].trim()}</span>
                                    <span>/</span>
                                    <span>{parts[1].trim()}</span>
                                  </>
                                );
                              } else {
                                // For other formats like "+429", "+210", "2005", "+ 91 k"
                                const cleanNumber = stat.number.replace(/[^0-9]/g, '');
                                return (
                                  <>
                                    {stat.number.includes('+') && <span>+</span>}
                                    <span data-counter={cleanNumber}>{cleanNumber}</span>
                                    {stat.sybmol && <span>{stat.sybmol}</span>}
                                  </>
                                );
                              }
                            })()}
                          </div>
                          <div className="vision-counter-item-title">
                            <h3>{stat.title}</h3>
                            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(stat.description) }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="vision-footer">
              <div className="row">
                <div className="col-lg-6" data-aos="fade-up">
                  <div className="vision-footer-title">
                    <img src={aboutData.ourMission.image} alt="security" />
                    <h3>{aboutData.ourMission.title}</h3>
                    <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.ourMission.description) }} />
                  </div>
                </div>
                <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                  <div className="vision-footer-title">
                    <img src={aboutData.ourVision.image} alt="eye" />
                    <h3>{aboutData.ourVision.title}</h3>
                    <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(aboutData.ourVision.description) }} />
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
            <h2>{aboutData.ourCoreValues.heading}</h2>
          </div>
          <div className="content">
            {aboutData.ourCoreValues.data.map((value, index) => (
              <div key={index} className="values-row" data-aos="fade-up" data-aos-delay={index * 200}>
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="values-image">
                      <img src={value.image} alt="values" className="img-fluid" />
                    </div>
                    <div className="values-text">
                      <h3 className="values-title">{value.title}</h3>
                      <div className="values-description" dangerouslySetInnerHTML={{ __html: sanitizeHTML(value.description) }} />
                    </div>
                  </div>
                  <div className="col-lg-6 d-flex justify-content-end">
                    <div className="values-words" dangerouslySetInnerHTML={{ __html: sanitizeHTML(value.features) }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <ClientLogos locale={locale} />

      <div className="post-about">
        {/* Blogs Section */}
        <BlogCarousel locale={locale} />
      </div>

      {/* Contact Form */}
      <ContactForm locale={locale} />
    </>
  );
}