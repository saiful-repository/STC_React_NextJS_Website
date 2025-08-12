'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getLocaleFromPath, isArabic, getDirection, getLanguageSwitchUrl } from '@/lib/utils';
import { useDropdown } from '@/lib/hooks/useDropdown';

interface HeaderProps {
  locale: string;
}

export default function Header({ locale }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [theme, setTheme] = useState('dark-theme');
  const [mobileDropdowns, setMobileDropdowns] = useState<{ [key: string]: boolean }>({});
  const [isFooterCollapsed, setIsFooterCollapsed] = useState(false);
  const pathname = usePathname();
  const isRTL = isArabic(locale);
  const { handleMenuItemHover, handleDropdownMouseLeave, setDropdownRef } = useDropdown();

  useEffect(() => {
    setMounted(true);
    
    // Initialize theme from localStorage only on client
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    setTheme(savedTheme);
    
    // Set body className after a small delay to ensure hydration is complete
    setTimeout(() => {
      document.body.className = savedTheme;
    }, 100);

    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme toggle functionality
  const toggleTheme = () => {
    const newTheme = theme === 'dark-theme' ? 'light-theme' : 'dark-theme';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Set body className after a small delay to ensure hydration is complete
    setTimeout(() => {
      document.body.className = newTheme;
    }, 100);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Mobile dropdown functionality
  const toggleMobileDropdown = (dropdownKey: string) => {
    setMobileDropdowns(prev => {
      const newState = { ...prev };
      
      // Close all other dropdowns
      Object.keys(newState).forEach(key => {
        if (key !== dropdownKey) {
          newState[key] = false;
        }
      });
      
      // Toggle current dropdown
      newState[dropdownKey] = !newState[dropdownKey];
      
      return newState;
    });
  };

  // Mobile footer collapse functionality
  const toggleFooterCollapse = () => {
    setIsFooterCollapsed(!isFooterCollapsed);
  };

  const isActive = (path: string) => {
    return pathname === `/${locale}${path}`;
  };

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <header>
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-8 right-side align-items-center d-flex gap-4">
              <Link href={`/${locale}`} className="logo-container text-center">
                <img className="img-fluid" src="/assets/img/Logo-light.png" alt="logo" />
              </Link>
              
              <div className="navigation-container">
                <div className="navigation-links">
                  <Link 
                    href={`/${locale}`} 
                    className={`nav-link ${isActive('') ? 'active' : ''}`}
                  >
                    <span className="text-wrapper">Home</span>
                  </Link>
                  
                  <div className="dropdown">
                    <a 
                      href={`/${locale}/about`}
                      className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div className="text-wrapper">About Us</div>
                      <div className="expand-down-wrapper">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </a>
                    <div className="dropdown-menu about-dropdown">
                      {/* Dropdown content will be rendered on client */}
                    </div>
                  </div>

                  <div className="dropdown">
                    <a 
                      href={`/${locale}/solutions`}
                      className={`nav-link ${isActive('/solutions') ? 'active' : ''}`}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div className="text-wrapper">Our Solutions</div>
                      <div className="expand-down-wrapper">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </a>
                    <div className="dropdown-menu solutions-dropdown">
                      {/* Dropdown content will be rendered on client */}
                    </div>
                  </div>

                  <div className="dropdown">
                    <a 
                      href={`/${locale}/industries`}
                      className={`nav-link ${isActive('/industries') ? 'active' : ''}`}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div className="text-wrapper">Industries</div>
                      <div className="expand-down-wrapper">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </a>
                    <div className="dropdown-menu large-dropdown">
                      {/* Dropdown content will be rendered on client */}
                    </div>
                  </div>

                  <div className="dropdown">
                    <a 
                      href="#" 
                      className={`nav-link ${isActive('/news') || isActive('/blog') ? 'active' : ''}`}
                    >
                      <div className="text-wrapper">Media Center</div>
                      <div className="expand-down-wrapper">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </a>
                    <div className="dropdown-menu media-dropdown">
                      {/* Dropdown content will be rendered on client */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mobile-menu-btn d-none">
                <button className="hamburger-btn">
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
              </div>
            </div>

            <div className="col-4 d-flex justify-content-end align-items-center left-side gap-4">
              <div className="theme-switch">
                <a href="#">
                  <img src="/assets/img/dropdown/theme-dark.png" alt="theme" className="img-fluid theme-dark" />
                </a>
                <a href="#">
                  <img src="/assets/img/dropdown/theme-light.png" alt="theme" className="img-fluid theme-light" />
                </a>
              </div>
              <Link href={`/${locale}/contact`} className="btn-default-red">
                <span>Contact Us</span>
              </Link>
              <Link href={getLanguageSwitchUrl(pathname, isRTL ? 'en' : 'ar')} className="link-default">
                <span>{isRTL ? 'English' : 'عربي'}</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`${isSticky ? 'sticky' : ''}`}>
      <div className="container-fluid px-7">
        <div className="row">
          <div className="col-8 right-side align-items-center d-flex gap-4">
            <Link href={`/${locale}`} className="logo-container text-center">
              <img className="img-fluid" src="/assets/img/Logo-light.png" alt="logo" />
            </Link>
            
            <div className="navigation-container">
              <div className="navigation-links">
                <Link 
                  href={`/${locale}`} 
                  className={`nav-link ${isActive('') ? 'active' : ''}`}
                >
                  <span className="text-wrapper">Home</span>
                </Link>
                
                <div className="dropdown" onMouseEnter={() => setActiveDropdown('about')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={`/${locale}/about`}
                    className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                  >
                    <div className="text-wrapper">About Us</div>
                    <div className="expand-down-wrapper">
                      <i className="fas fa-chevron-down"></i>
                    </div>
                  </Link>
                  <div className={`dropdown-menu about-dropdown ${activeDropdown === 'about' ? 'show' : ''}`}>
                    <div className="screen">
                      <div className="div">
                        <div className="frame-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M15 0H0V15H15V0Z" fill="#FF385E"/>
                          </svg>
                          <div className="text-wrapper-2">About Us</div>
                        </div>
                        <div className="menu-list-container">
                          <div className="menu-item active">
                            <Link href={`/${locale}/about`} className="content">
                              <div className="text-wrapper-2">About specialized by stc</div>
                            </Link>
                            <div className="child-links">
                              <Link href={`/${locale}/about#about_3`}>Executive Leadership</Link>
                              <Link href={`/${locale}/about#about_4`}>Board of Directors</Link>
                            </div>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/careers`} className="content-2">
                              <div className="text-wrapper-3">Careers</div>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className="menu-list active">
                          <img src="/assets/img/dropdown/dropdown-about1.png" alt="about-us" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              Leadership in communications. <br />
                              Specialization in solutions.
                            </p>
                            <Link href={`/${locale}/contact`} className="btn-default-red">
                              <span>Contact us</span>
                            </Link>
                          </div>
                        </div>
                        <div className="menu-list">
                          <img src="/assets/img/dropdown/dropdown-about2.png" alt="about-us" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              Your future starts here.
                            </p>
                            <Link href={`/${locale}/contact`} className="btn-default-red">
                              <span>Contact us</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('solutions')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={`/${locale}/solutions`}
                    className={`nav-link ${isActive('/solutions') ? 'active' : ''}`}
                  >
                    <div className="text-wrapper">Our Solutions</div>
                    <div className="expand-down-wrapper">
                      <i className="fas fa-chevron-down"></i>
                    </div>
                  </Link>
                  <div className={`dropdown-menu solutions-dropdown ${activeDropdown === 'solutions' ? 'show' : ''}`}>
                    <div className="screen">
                      <div className="div">
                        <div className="frame-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M15 0H0V15H15V0Z" fill="#FF385E"/>
                          </svg>
                          <div className="text-wrapper-2">Our Solutions</div>
                        </div>
                        <div className="menu-list-container">
                          <div className="menu-item active">
                            <Link href={`/${locale}/solutions/business-critical-network`} className="content-2">
                              <div className="text-wrapper-3">Business Critical Network by STC</div>
                              <p className="p">
                                A specialized network that supports wide and instant communications across various vital sectors.
                              </p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/solutions/forun`} className="content">
                              <div className="text-wrapper-3">Forun by stc</div>
                              <p className="p">
                                Real-time communication solutions designed to provide instant response and enhance coordination and efficiency around the clock.
                              </p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/solutions/event-management-platform`} className="content-2">
                              <div className="text-wrapper-3">Event Management Platform</div>
                              <p className="p">
                                An integrated digital platform for event management, helping with organization and precise response at every stage.
                              </p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/solutions/tetra`} className="content-2">
                              <div className="text-wrapper-3">TETRA</div>
                              <p className="p">
                                A wireless, instant, encrypted communication system designed for sensitive situations.
                              </p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/solutions/push-to-talk-over-satellite`} className="content-2">
                              <div className="text-wrapper-3">Push-to-Talk over Satellite</div>
                              <p className="p">
                                PTT over Satellite enables instant and secure communication without the need for a ground network
                              </p>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className="menu-list active">
                          <img src="/assets/img/dropdown/dropdown-soluiton4.png" alt="solutions" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              The dividing line between ordinary and critical.
                            </p>
                            <Link href={`/${locale}/contact`} className="btn-default-red">
                              <span>Contact us</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('industries')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={`/${locale}/industries`}
                    className={`nav-link ${isActive('/industries') ? 'active' : ''}`}
                  >
                    <div className="text-wrapper">Industries</div>
                    <div className="expand-down-wrapper">
                      <i className="fas fa-chevron-down"></i>
                    </div>
                  </Link>
                  <div className={`dropdown-menu large-dropdown ${activeDropdown === 'industries' ? 'show' : ''}`}>
                    <div className="screen">
                      <div className="div">
                        <div className="frame-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M15 0H0V15H15V0Z" fill="#FF385E"/>
                          </svg>
                          <div className="text-wrapper-2">Industries</div>
                        </div>
                        <div className="menu-list-container">
                          <div className="menu-item active">
                            <Link href={`/${locale}/industries/entertainment`} className="content">
                              <div className="text-wrapper-3">Entertainment</div>
                              <p className="p">Technical support that meets the needs of events and entertainment venues.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/industries/hajj`} className="content-2">
                              <div className="text-wrapper-3">Hajj</div>
                              <p className="p">Advanced solutions for crowd management and ensuring quick coordination during Hajj seasons.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/industries/financial-and-banking-services`} className="content">
                              <div className="text-wrapper-3">Financial and Banking Services</div>
                              <p className="p">Secure communications that support business continuity and data protection.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/industries/healthcare`} className="content">
                              <div className="text-wrapper-3">Healthcare</div>
                              <p className="p">We enable coordination between medical teams and healthcare centers.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/industries/defense`} className="content">
                              <div className="text-wrapper-3">Defense</div>
                              <p className="p">Secure communication solutions for defense and security operations.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/industries/oil-and-gas`} className="content">
                              <div className="text-wrapper-3">Oil and Gas</div>
                              <p className="p">Secure and stable connectivity in industrial and remote locations.</p>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className="menu-list active">
                          <img src="/assets/img/dropdown/dropdown-Industries1.png" alt="industries" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              Enjoyment without chaos.<br />
                              Real-time organization.
                            </p>
                            <Link href={`/${locale}/contact`} className="btn-default-red">
                              <span>Contact us</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('media')} onMouseLeave={() => setActiveDropdown(null)}>
                  <a 
                    href="#" 
                    className={`nav-link ${isActive('/news') || isActive('/blog') ? 'active' : ''}`}
                    onClick={(e) => e.preventDefault()}
                  >
                    <div className="text-wrapper">Media Center</div>
                    <div className="expand-down-wrapper">
                      <i className="fas fa-chevron-down"></i>
                    </div>
                  </a>
                  <div className={`dropdown-menu media-dropdown ${activeDropdown === 'media' ? 'show' : ''}`}>
                    <div className="screen">
                      <div className="div">
                        <div className="frame-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M15 0H0V15H15V0Z" fill="#FF385E"/>
                          </svg>
                          <div className="text-wrapper-2">Media Center</div>
                        </div>
                        <div className="menu-list-container">
                          <div className="menu-item active">
                            <Link href={`/${locale}/news`} className="content">
                              <div className="text-wrapper-3">News</div>
                              <p className="p">Stay updated with the latest developments.</p>
                            </Link>
                          </div>
                          <div className="menu-item">
                            <Link href={`/${locale}/blog`} className="content-2">
                              <div className="text-wrapper-3">Blogs</div>
                              <p className="p">
                                Discover the latest innovations from our work, empowering you to make more effective decisions.
                              </p>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className="menu-list active">
                          <img src="/assets/img/dropdown/dropdown-media1.png" alt="media" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              Our latest news.<br />
                              Moment by moment.
                            </p>
                            <Link href={`/${locale}/news`} className="btn-default-red">
                              <span>Explore Now</span>
                            </Link>
                          </div>
                        </div>
                        <div className="menu-list">
                          <img src="/assets/img/dropdown/dropdown-media2.png" alt="media" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              Specialized ideas.<br />
                              Advanced insights.
                            </p>
                            <Link href={`/${locale}/blog`} className="btn-default-red">
                              <span>Explore Now</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mobile-menu-btn d-none">
              <button className="hamburger-btn" onClick={toggleMobileMenu}>
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>

          <div className="col-4 d-flex justify-content-end align-items-center left-side gap-4">
            <div className="theme-switch">
              <a href="#" onClick={toggleTheme}>
                <img src="/assets/img/dropdown/theme-dark.png" alt="theme" className="img-fluid theme-dark" />
              </a>
              <a href="#" onClick={toggleTheme}>
                <img src="/assets/img/dropdown/theme-light.png" alt="theme" className="img-fluid theme-light" />
              </a>
            </div>
            <Link href={`/${locale}/contact`} className="btn-default-red">
              <span>Contact Us</span>
            </Link>
            <Link href={getLanguageSwitchUrl(pathname, isRTL ? 'en' : 'ar')} className="link-default">
              <span>{isRTL ? 'English' : 'عربي'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <div className="logo-container">
            <img src="/assets/img/Logo-light.png" alt="logo" />
          </div>
          <button className="close-menu" onClick={toggleMobileMenu}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="mobile-menu-content">
          <div className="mobile-nav-links">
            <Link href={`/${locale}`} className="mobile-nav-link" onClick={toggleMobileMenu}>
              Home
            </Link>
            
            {/* About us Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['about'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('about')}>
                <span>About us</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={`/${locale}/about`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>About Us</h4>
                  <p>We work on empowering sectors with advanced communication solutions tailored to critical missions.</p>
                </Link>
                <div className="child-links">
                  <Link href={`/${locale}/about#about_2`} onClick={toggleMobileMenu}>Message from the CEO</Link>
                  <Link href={`/${locale}/about#about_3`} onClick={toggleMobileMenu}>Executive Leadership</Link>
                  <Link href={`/${locale}/about#about_4`} onClick={toggleMobileMenu}>Board of Directors</Link>
                  <Link href={`/${locale}/about#about_5`} onClick={toggleMobileMenu}>Our Vision and Mission</Link>
                  <Link href={`/${locale}/about#about_6`} onClick={toggleMobileMenu}>Our Numbers</Link>
                  <Link href={`/${locale}/about#about_8`} onClick={toggleMobileMenu}>Our Values</Link>
                  <Link href={`/${locale}/about#about_7`} onClick={toggleMobileMenu}>Our Clients and Partners</Link>
                </div>
                <Link href={`/${locale}/careers`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Careers</h4>
                  <p>Explore our job opportunities and contribute to creating advanced solutions.</p>
                </Link>
              </div>
            </div>

            {/* Our Solutions Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['solutions'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('solutions')}>
                <span>Our Solutions</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={`/${locale}/solutions`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h3>Our Solutions</h3>
                </Link>
                <Link href={`/${locale}/solutions/forun`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Forun by stc</h4>
                  <p>Real-time communication solutions designed to provide instant response and enhance coordination and efficiency around the clock.</p>
                </Link>
                <Link href={`/${locale}/solutions/tetra`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>TETRA</h4>
                  <p>A wireless, instant, encrypted communication system designed for sensitive situations.</p>
                </Link>
                <Link href={`/${locale}/solutions/event-management-platform`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Event Management Platform</h4>
                  <p>An integrated digital platform for event management, helping with organization and precise response at every stage.</p>
                </Link>
                <Link href={`/${locale}/solutions/business-critical-network`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Business Critical Network by STC</h4>
                  <p>A specialized network that supports wide and instant communications across various vital sectors.</p>
                </Link>
                <Link href={`/${locale}/solutions/push-to-talk-over-satellite`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Push-to-Talk over Satellite</h4>
                  <p>PTT over Satellite enables instant and secure communication without the need for a ground network</p>
                </Link>
              </div>
            </div>

            {/* Industries Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['industries'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('industries')}>
                <span>Industries</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={`/${locale}/industries`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h3>Industries</h3>
                </Link>
                <Link href={`/${locale}/industries/entertainment`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Entertainment</h4>
                  <p>Technical support that meets the needs of events and entertainment venues.</p>
                </Link>
                <Link href={`/${locale}/industries/hajj`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Hajj</h4>
                  <p>Advanced solutions for crowd management and ensuring quick coordination during Hajj seasons.</p>
                </Link>
                <Link href={`/${locale}/industries/financial-and-banking-services`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Financial and Banking Services.</h4>
                  <p>Secure communications that support business continuity and data protection.</p>
                </Link>
                <Link href={`/${locale}/industries/public-services`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Public Services ( Such as electricity and water. )</h4>
                  <p>We connect the operations and maintenance teams through a reliable and encrypted network.</p>
                </Link>
                <Link href={`/${locale}/industries/healthcare`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Healthcare</h4>
                  <p>We enable coordination between medical teams and healthcare centers.</p>
                </Link>
                <Link href={`/${locale}/industries/tourism`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Tourism</h4>
                  <p>We facilitate communication between operations teams and tourist sites.</p>
                </Link>
                <Link href={`/${locale}/industries/public-safety`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Public Safety</h4>
                  <p>We enhance the speed of coordination and response in emergencies.</p>
                </Link>
                <Link href={`/${locale}/industries/real-estate`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Real Estate</h4>
                  <p>Field communication that simplifies the management of real estate projects and sites.</p>
                </Link>
                <Link href={`/${locale}/industries/defense`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Defense</h4>
                  <p>Explore our job opportunities and contribute to creating advanced solutions with real impact.</p>
                </Link>
                <Link href={`/${locale}/industries/event-management`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Event Management</h4>
                  <p>Comprehensive event management, from planning to execution.</p>
                </Link>
                <Link href={`/${locale}/industries/public-sector`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Public Sector</h4>
                  <p>Communication solutions that support digital transformation and streamline services.</p>
                </Link>
                <Link href={`/${locale}/industries/transportation-and-logistics`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Transportation</h4>
                  <p>Direct communication between field teams and control centers.</p>
                </Link>
                <Link href={`/${locale}/industries/oil-and-gas`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Oil and Gas</h4>
                  <p>Secure and stable connectivity in industrial and remote locations.</p>
                </Link>
                <Link href={`/${locale}/industries/retail`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Retail</h4>
                  <p>Instant connectivity that ensures store security and operational continuity.</p>
                </Link>
                <Link href={`/${locale}/industries/industrial`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Industrial</h4>
                  <p>Instant communication that ensures the security of industrial facilities and the continuity of operations at all times.</p>
                </Link>
              </div>
            </div>

            {/* Media Center Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['media'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('media')}>
                <span>Media Center</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={`/${locale}/news`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>News</h4>
                  <p>Stay updated with the latest developments.</p>
                </Link>
                <Link href={`/${locale}/blog`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>Blogs</h4>
                  <p>Discover the latest innovations from our work, empowering you to make more effective decisions.</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="mobile-footer">
            <div className="collapse-btn" onClick={toggleFooterCollapse}>
              <i className="fa-solid fa-angle-double-up" style={{ transform: isFooterCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}></i>
            </div>
            <div className={`footer-content ${isFooterCollapsed ? 'collapsed' : ''}`}>
              <div className="right-side d-flex align-items-center gap-2">
                <p className="theme-text">Light Mode</p>
                <div className="theme-switch">
                  <img src="/assets/img/dropdown/theme-light.png" alt="theme" width="50" className="theme-dark" />
                  <img src="/assets/img/dropdown/theme-dark.png" alt="theme" width="50" className="theme-light" />
                </div>
              </div>
              <div className="left-side d-flex align-items-center gap-2">
                <p className="language-text">Language</p>
                <Link href={getLanguageSwitchUrl(pathname, isRTL ? 'en' : 'ar')} className="language-text-wrapper">
                  {isRTL ? 'English' : 'عربي'}
                  <i className="fa-solid fa-globe"></i>
                </Link>
              </div>
              <div className="text-center mt-2">
                <Link href={`/${locale}/contact`} className="btn-default-red" onClick={toggleMobileMenu}>
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
} 