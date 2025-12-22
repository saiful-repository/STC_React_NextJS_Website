'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getLocaleFromPath, isArabic, getDirection, getLanguageSwitchUrl } from '@/lib/utils';
import { getTranslations } from '@/lib/translations';
import { useDropdown } from '@/lib/hooks/useDropdown';
import { useHeaderContent } from '@/lib/hooks/useHeaderContent';
import { usePreviewMode } from '@/lib/hooks/usePreviewMode';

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
  const [hoveredMenuItem, setHoveredMenuItem] = useState<number>(0);
  const [hoveredIndustryItem, setHoveredIndustryItem] = useState<number>(0);
  const [hoveredAboutItem, setHoveredAboutItem] = useState<number>(0);
  const [hoveredMediaItem, setHoveredMediaItem] = useState<number>(0);
  const pathname = usePathname();
  const isRTL = isArabic(locale);
  const { handleMenuItemHover, handleDropdownMouseLeave, setDropdownRef } = useDropdown();
  const t = getTranslations(locale);
  
  // Fetch header content from API
  const { data: headerData, loading: headerLoading, error: headerError } = useHeaderContent(locale);
  
  // Preview mode state
  const { isPreviewMode, closePreview } = usePreviewMode();

  // Helper function to get the appropriate logo based on theme
  const getLogoByTheme = () => {
    if (theme === 'light-theme') {
      // For light theme, use darkLogo from API or fallback to static dark logo
      return headerData?.darkLogo || "/assets/img/logo-dark.png";
    } else {
      // For dark theme, use lightLogo from API or fallback to static light logo
      return headerData?.lightLogo || "/assets/img/logo-light.png";
    }
  };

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

    // Handle clicking outside of dropdowns to close them
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.dropdown')) {
        setActiveDropdown(null);
        setHoveredMenuItem(0);
        setHoveredIndustryItem(0);
        setHoveredAboutItem(0);
        setHoveredMediaItem(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
      // Reset body overflow on unmount to prevent it from staying hidden
      document.body.style.overflow = '';
    };
  }, []);

  // Ensure body overflow is reset when mobile menu closes
  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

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
      // Reset footer collapse state when menu closes
      setIsFooterCollapsed(false);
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

  // Function to close all dropdowns when a child link is clicked
  const closeAllDropdowns = () => {
    setActiveDropdown(null);
    setHoveredMenuItem(0);
    setHoveredIndustryItem(0);
    setHoveredAboutItem(0);
    setHoveredMediaItem(0);
    
    // Add a temporary class to force hide dropdowns via CSS
    document.body.classList.add('force-hide-dropdowns');
    
    // Remove the class after a short delay to allow navigation
    setTimeout(() => {
      document.body.classList.remove('force-hide-dropdowns');
    }, 100);
  };

  // Enhanced function to handle link clicks and close dropdowns
  const handleLinkClick = (e: React.MouseEvent, callback?: () => void) => {
    // Close all dropdowns immediately
    closeAllDropdowns();
    
    // If there's a callback, execute it
    if (callback) {
      callback();
    }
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
                <img className="img-fluid" src={getLogoByTheme()} alt="logo" />
              </Link>
              
              <div className="navigation-container">
                <div className="navigation-links">
                  <Link 
                    href={headerData?.homeMenu?.menuLink || `/${locale}`} 
                    className={`nav-link ${isActive('') ? 'active' : ''}`}
                  >
                    <span className="text-wrapper">{headerData?.homeMenu?.menuText || 'Home'}</span>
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
      {isPreviewMode && (
        <div className="preview-mode-bar">
          <div className="container-fluid">
            <div className="d-flex justify-content-end align-items-center">
              <button 
                onClick={closePreview}
                className="close-preview-button"
              >
                <span>{isRTL ? 'إغلاق المعاينة' : 'Close Preview'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="container-fluid px-7">
        <div className="row">
          <div className="col-8 right-side align-items-center d-flex gap-4">
            <Link href={`/${locale}`} className="logo-container text-center">
              <img 
                className="img-fluid" 
                src={getLogoByTheme()} 
                alt="logo" 
              />
            </Link>
            
            <div className="navigation-container">
              <div className="navigation-links">
                <Link 
                  href={headerData?.homeMenu?.menuLink || `/${locale}`} 
                  className={`nav-link ${isActive('') ? 'active' : ''}`}
                >
                  <span className="text-wrapper">{headerData?.homeMenu?.menuText || 'Home'}</span>
                </Link>
                
                <div className="dropdown" onMouseEnter={() => setActiveDropdown('about')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={headerData?.aboutUsMenu?.menuLink || `/${locale}/about`}
                    className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e)}
                  >
                    <div className="text-wrapper">{headerData?.aboutUsMenu?.menuText || 'About Us'}</div>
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
                          <div className="text-wrapper-2">{headerData?.aboutUsMenu?.dropdownMenu?.heading || 'About Us'}</div>
                        </div>
                        <div className="menu-list-container">
                          <div 
                            className={`menu-item ${hoveredAboutItem === 0 ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredAboutItem(0)}
                          >
                            <Link 
                              href={headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuLink || `/${locale}/about`} 
                              className="content" 
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <div className="text-wrapper-2">{headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuText || 'About specialized by stc'}</div>
                            </Link>
                            <div className="child-links">
                              <Link 
                                href={headerData?.aboutUsMenu?.dropdownMenu?.executiveLeadershipMenuLink || `/${locale}/about#about_3`}
                                onClick={(e) => handleLinkClick(e)}
                              >
                                {headerData?.aboutUsMenu?.dropdownMenu?.executiveLeadershipMenuText || 'Executive Leadership'}
                              </Link>
                              <Link 
                                href={headerData?.aboutUsMenu?.dropdownMenu?.boardOfDirectorMenuLink || `/${locale}/about#about_4`}
                                onClick={(e) => handleLinkClick(e)}
                              >
                                {headerData?.aboutUsMenu?.dropdownMenu?.boardOfDirectorMenuText || 'Board of Directors'}
                              </Link>
                            </div>
                          </div>
                          <div 
                            className={`menu-item ${hoveredAboutItem === 1 ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredAboutItem(1)}
                          >
                            <Link 
                              href={headerData?.aboutUsMenu?.dropdownMenu?.careerMenuLink || `/${locale}/careers`} 
                              className="content-2"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <div className="text-wrapper-3">{headerData?.aboutUsMenu?.dropdownMenu?.careerMenuText || 'Careers'}</div>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className={`menu-list ${hoveredAboutItem === 0 ? 'active' : ''}`}>
                          <img src={headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuInfo?.image || "/assets/img/dropdown/dropdown-about1.png"} alt="about-us" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              {headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuInfo?.title || 'Leadership in communications. Specialization in solutions.'}
                            </p>
                            <Link 
                              href={headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuInfo?.contactUsLink || `/${locale}/contact`} 
                              className="btn-default-red"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <span>{headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuInfo?.contactUsText || 'Contact us'}</span>
                            </Link>
                          </div>
                        </div>
                        <div className={`menu-list ${hoveredAboutItem === 1 ? 'active' : ''}`}>
                          <img src={headerData?.aboutUsMenu?.dropdownMenu?.careerMenuInfo?.image || "/assets/img/dropdown/dropdown-about2.png"} alt="about-us" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              {headerData?.aboutUsMenu?.dropdownMenu?.careerMenuInfo?.title || 'Your future starts here.'}
                            </p>
                            <Link 
                              href={headerData?.aboutUsMenu?.dropdownMenu?.careerMenuInfo?.contactUsLink || `/${locale}/contact`} 
                              className="btn-default-red"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <span>{headerData?.aboutUsMenu?.dropdownMenu?.careerMenuInfo?.contactUsText || 'Contact us'}</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('solutions')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={headerData?.solutionMenu?.menuLink || `/${locale}/solutions`}
                    className={`nav-link ${isActive('/solutions') ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e)}
                  >
                    <div className="text-wrapper">{headerData?.solutionMenu?.menuText || 'Our Solutions'}</div>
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
                          <div className="text-wrapper-2">{headerData?.solutionMenu?.dropdownMenu?.heading || 'Our Solutions'}</div>
                        </div>
                        <div className="menu-list-container">
                          {headerData?.solutionMenu?.dropdownMenu?.data?.map((solution, index) => (
                            <div 
                              key={index} 
                              className={`menu-item ${index === hoveredMenuItem ? 'active' : ''}`}
                              onMouseEnter={() => setHoveredMenuItem(index)}
                            >
                              <Link 
                                href={solution.readMoreLink || `/${locale}/solutions/${solution.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`} 
                                className={index % 2 === 0 ? 'content-2' : 'content'} 
                                onClick={(e) => handleLinkClick(e)}
                              >
                                <div className="text-wrapper-3">{solution.title}</div>
                                <p className="p">
                                  {solution.introduction}
                                </p>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        {headerData?.solutionMenu?.dropdownMenu?.data?.map((solution, index) => (
                          <div key={index} className={`menu-list ${index === hoveredMenuItem ? 'active' : ''}`}>
                            <img src={solution.image || "/assets/img/dropdown/dropdown-soluiton4.png"} alt="solutions" className="w-100" />
                            <div className="frame">
                              <p className="a-podcast-for-makers">
                                {solution.subTitle}
                              </p>
                              <Link 
                                href={solution.contactUsLink || `/${locale}/contact`} 
                                className="btn-default-red"
                                onClick={(e) => handleLinkClick(e)}
                              >
                                <span>{solution.contactUsText || 'Contact us'}</span>
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('industries')} onMouseLeave={() => setActiveDropdown(null)}>
                  <Link 
                    href={headerData?.industryMenu?.menuLink || `/${locale}/industries`}
                    className={`nav-link ${isActive('/industries') ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e)}
                  >
                    <div className="text-wrapper">{headerData?.industryMenu?.menuText || 'Industries'}</div>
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
                          <div className="text-wrapper-2">{headerData?.industryMenu?.dropdownMenu?.heading || 'Industries'}</div>
                        </div>
                        <div className="menu-list-container">
                          {headerData?.industryMenu?.dropdownMenu?.data?.map((industry, index) => (
                            <div 
                              key={index} 
                              className={`menu-item ${index === hoveredIndustryItem ? 'active' : ''}`}
                              onMouseEnter={() => setHoveredIndustryItem(index)}
                            >
                              <Link 
                                href={industry.readMoreLink || `/${locale}/industries/${industry.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`} 
                                className={index % 2 === 0 ? 'content' : 'content-2'}
                                onClick={(e) => handleLinkClick(e)}
                              >
                                <div className="text-wrapper-3">{industry.title}</div>
                                <p className="p">{industry.introduction}</p>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        {headerData?.industryMenu?.dropdownMenu?.data?.map((industry, index) => (
                          <div key={index} className={`menu-list ${index === hoveredIndustryItem ? 'active' : ''}`}>
                            <img src={industry.image || "/assets/img/dropdown/dropdown-Industries1.png"} alt="industries" className="w-100" />
                            <div className="frame">
                              <p className="a-podcast-for-makers">
                                {industry.subTitle}
                              </p>
                              <Link 
                                href={industry.contactUsLink || `/${locale}/contact`} 
                                className="btn-default-red"
                                onClick={(e) => handleLinkClick(e)}
                              >
                                <span>{industry.contactUsText || 'Contact us'}</span>
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dropdown" onMouseEnter={() => setActiveDropdown('media')} onMouseLeave={() => setActiveDropdown(null)}>
                  <a 
                    href="#" 
                    className={`nav-link ${isActive('/news') || isActive('/blogs') ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      closeAllDropdowns();
                    }}
                  >
                    <div className="text-wrapper">{headerData?.mediaCenterMenu?.menuText || 'Media Center'}</div>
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
                          <div className="text-wrapper-2">{headerData?.mediaCenterMenu?.dropdownMenu?.heading || 'Media Center'}</div>
                        </div>
                        <div className="menu-list-container">
                          <div 
                            className={`menu-item ${hoveredMediaItem === 0 ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredMediaItem(0)}
                          >
                            <Link 
                              href={headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.exploreText || `/${locale}/news`} 
                              className="content"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <div className="text-wrapper-3">{headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.title || 'News'}</div>
                              <p className="p">{headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.introduction || 'Stay updated with the latest developments.'}</p>
                            </Link>
                          </div>
                          <div 
                            className={`menu-item ${hoveredMediaItem === 1 ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredMediaItem(1)}
                          >
                            <Link 
                              href={headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.exploreText || `/${locale}/blogs`} 
                              className="content-2"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <div className="text-wrapper-3">{headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.title || 'Blogs'}</div>
                              <p className="p">
                                {headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.introduction || 'Discover the latest innovations from our work, empowering you to make more effective decisions.'}
                              </p>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="menu-list-container-image">
                        <div className={`menu-list ${hoveredMediaItem === 0 ? 'active' : ''}`}>
                          <img src={headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.image || "/assets/img/dropdown/dropdown-media1.png"} alt="media" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              {headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.subTitle || 'Our latest news. Moment by moment.'}
                            </p>
                            <Link 
                              href={headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.exploreText || `/${locale}/news`} 
                              className="btn-default-red"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <span>{headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.exploreLink || 'Explore Now'}</span>
                            </Link>
                          </div>
                        </div>
                        <div className={`menu-list ${hoveredMediaItem === 1 ? 'active' : ''}`}>
                          <img src={headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.image || "/assets/img/dropdown/dropdown-media2.png"} alt="media" className="w-100" />
                          <div className="frame">
                            <p className="a-podcast-for-makers">
                              {headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.subTitle || 'Specialized ideas. Advanced insights.'}
                            </p>
                            <Link 
                              href={headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.exploreText || `/${locale}/blogs`} 
                              className="btn-default-red"
                              onClick={(e) => handleLinkClick(e)}
                            >
                              <span>{headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.exploreLink || 'Explore Now'}</span>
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
            <Link href={headerData?.contactUsLink || `/${locale}/contact`} className="btn-default-red">
              <span>{headerData?.contactUsText || 'Contact Us'}</span>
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
              <img src={getLogoByTheme()} alt="logo" />
            </div>
          <button className="close-menu" onClick={toggleMobileMenu}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="mobile-menu-content">
          <div className="mobile-nav-links">
            <Link href={headerData?.homeMenu?.menuLink || `/${locale}`} className="mobile-nav-link" onClick={toggleMobileMenu}>
              {headerData?.homeMenu?.menuText || 'Home'}
            </Link>
            
            {/* About us Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['about'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('about')}>
                <span>{headerData?.aboutUsMenu?.menuText || 'About us'}</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuLink || `/${locale}/about`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>{headerData?.aboutUsMenu?.dropdownMenu?.aboutMenuText || 'About Us'}</h4>
                </Link>
                <div className="child-links">
                  <Link href={headerData?.aboutUsMenu?.dropdownMenu?.executiveLeadershipMenuLink || `/${locale}/about#about_3`} onClick={toggleMobileMenu}>
                    {headerData?.aboutUsMenu?.dropdownMenu?.executiveLeadershipMenuText || 'Executive Leadership'}
                  </Link>
                  <Link href={headerData?.aboutUsMenu?.dropdownMenu?.boardOfDirectorMenuLink || `/${locale}/about#about_4`} onClick={toggleMobileMenu}>
                    {headerData?.aboutUsMenu?.dropdownMenu?.boardOfDirectorMenuText || 'Board of Directors'}
                  </Link>
                </div>
                <Link href={headerData?.aboutUsMenu?.dropdownMenu?.careerMenuLink || `/${locale}/careers`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>{headerData?.aboutUsMenu?.dropdownMenu?.careerMenuText || 'Careers'}</h4>
                </Link>
              </div>
            </div>

            {/* Our Solutions Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['solutions'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('solutions')}>
                <span>{headerData?.solutionMenu?.menuText || 'Our Solutions'}</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={headerData?.solutionMenu?.menuLink || `/${locale}/solutions`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h3>{headerData?.solutionMenu?.dropdownMenu?.heading || 'Our Solutions'}</h3>
                </Link>
                {headerData?.solutionMenu?.dropdownMenu?.data?.map((solution, index) => (
                  <Link 
                    key={index}
                    href={solution.readMoreLink || `/${locale}/solutions/${solution.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`} 
                    className="mobile-dropdown-item" 
                    onClick={toggleMobileMenu}
                  >
                    <h4>{solution.title}</h4>
                    <p>{solution.introduction}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Industries Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['industries'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('industries')}>
                <span>{headerData?.industryMenu?.menuText || 'Industries'}</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={headerData?.industryMenu?.menuLink || `/${locale}/industries`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h3>{headerData?.industryMenu?.dropdownMenu?.heading || 'Industries'}</h3>
                </Link>
                {headerData?.industryMenu?.dropdownMenu?.data?.map((industry, index) => (
                  <Link 
                    key={index}
                    href={industry.readMoreLink || `/${locale}/industries/${industry.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`} 
                    className="mobile-dropdown-item" 
                    onClick={toggleMobileMenu}
                  >
                    <h4>{industry.title}</h4>
                    <p>{industry.introduction}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Media Center Dropdown */}
            <div className={`mobile-dropdown ${mobileDropdowns['media'] ? 'active' : ''}`}>
              <div className="mobile-dropdown-header" onClick={() => toggleMobileDropdown('media')}>
                <span>{headerData?.mediaCenterMenu?.menuText || 'Media Center'}</span>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="mobile-dropdown-content">
                <Link href={headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.exploreText || `/${locale}/news`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>{headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.title || 'News'}</h4>
                  <p>{headerData?.mediaCenterMenu?.dropdownMenu?.newsMenu?.introduction || 'Stay updated with the latest developments.'}</p>
                </Link>
                <Link href={headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.exploreText || `/${locale}/blog`} className="mobile-dropdown-item" onClick={toggleMobileMenu}>
                  <h4>{headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.title || 'Blogs'}</h4>
                  <p>{headerData?.mediaCenterMenu?.dropdownMenu?.blogMenu?.introduction || 'Discover the latest innovations from our work, empowering you to make more effective decisions.'}</p>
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
                <p className="theme-text">{theme === 'light-theme' ? t.lightTheme : t.darkTheme}</p>
                <div className="theme-switch">
                  <img src="/assets/img/dropdown/theme-light.png" alt="theme" width="50" className="theme-dark" onClick={toggleTheme} style={{ cursor: 'pointer' }} />
                  <img src="/assets/img/dropdown/theme-dark.png" alt="theme" width="50" className="theme-light" onClick={toggleTheme} style={{ cursor: 'pointer' }} />
                </div>
              </div>
              <div className="left-side d-flex align-items-center gap-2">
                <p className="language-text">{t.language}</p>
                <Link href={getLanguageSwitchUrl(pathname, isRTL ? 'en' : 'ar')} className="language-text-wrapper" onClick={toggleMobileMenu}>
                  {isRTL ? 'English' : 'عربي'}
                  <i className="fa-solid fa-globe"></i>
                </Link>
              </div>
              <div className="text-center mt-2">
                <Link href={headerData?.contactUsLink || `/${locale}/contact`} className="btn-default-red" onClick={toggleMobileMenu}>
                  <span>{headerData?.contactUsText || 'Contact Us'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
} 