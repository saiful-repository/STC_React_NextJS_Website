'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Handle footer navigation collapsible functionality
    const footerNavCols = document.querySelectorAll('.footer-nav .col');
    
    if (footerNavCols.length > 0) {
      // Initialize: first column starts expanded, others collapsed
      footerNavCols.forEach((col, index) => {
        if (index === 0) {
          // First column starts expanded
          col.classList.add('expanded');
        } else {
          // Other columns start collapsed
          col.classList.remove('expanded');
        }
      });
      
      // Add click event listeners to h3 elements
      footerNavCols.forEach((col, index) => {
        const h3 = col.querySelector('h3');
        if (h3) {
          h3.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close all other columns
            footerNavCols.forEach((otherCol, otherIndex) => {
              if (otherIndex !== index) {
                otherCol.classList.remove('expanded');
              }
            });
            
            // Toggle current column
            col.classList.toggle('expanded');
          });
        }
      });
    }
  }, []);

  return (
    <footer>
      <div className="top-footer">
        <div className="container-fluid px-5">
          <div className="row">
            <div className="col-lg-9 first-col">
              <div className="footer-nav">
                <div className="row">
                  <div className={`col col-xs-12 ${isClient ? 'expanded' : ''}`}>
                    <h3>Pages</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}`}>Home</Link></li>
                      <li><Link href={`/${locale}/solutions`}>Our Solutions</Link></li>
                      <li><Link href={`/${locale}/industries`}>Industries</Link></li>
                      <li><a href="https://www.stc.com/content/stcgroupwebsite/sa/ar/who-we-are.html" target="_blank">STC Group website</a></li>
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>About Us</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}/about`}>About Specialized</Link></li>
                      <li><Link href={`/${locale}/careers`}>Careers</Link></li>
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>Our Solutions</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}/solutions/forun`}>Forun by stc</Link></li>
                      <li><Link href={`/${locale}/solutions/tetra`}>TETRA</Link></li>
                      <li><Link href={`/${locale}/solutions/event-management-platform`}>Event Management Platform</Link></li>
                      <li><Link href={`/${locale}/solutions/business-critical-network`}>Business Critical Network by STC</Link></li>
                      <li><Link href={`/${locale}/solutions/push-to-talk-over-satellite`}>Push-to-Talk over Satellite</Link></li>
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>Industries</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}/industries/public-sector`}>Public Sector</Link></li>
                      <li><Link href={`/${locale}/industries/oil-and-gas`}>Oil and Gas</Link></li>
                      <li><Link href={`/${locale}/industries/event-management`}>Event Management</Link></li>
                      <li><Link href={`/${locale}/industries/public-services`}>Public Services</Link></li>
                      <li><Link href={`/${locale}/industries/retail`}>Retail</Link></li>
                      <li><Link href={`/${locale}/industries/financial-and-banking-services`}>Financial and Banking Services.</Link></li>
                      <li><Link href={`/${locale}/industries/tourism`}>Tourism</Link></li>
                      <li><Link href={`/${locale}/industries/real-estate`}>Real Estate</Link></li>
                      <li><Link href={`/${locale}/industries/defense`}>Defense</Link></li>
                      <li><Link href={`/${locale}/industries/hajj`}>Hajj</Link></li>
                      <li><Link href={`/${locale}/industries/healthcare`}>Healthcare</Link></li>
                      <li><Link href={`/${locale}/industries/transportation-and-logistics`}>Transportation</Link></li>
                      <li><Link href={`/${locale}/industries/public-safety`}>Public Safety</Link></li>
                      <li><Link href={`/${locale}/industries/entertainment`}>Entertainment</Link></li>
                      <li><Link href={`/${locale}/industries/industrial`}>The industrial</Link></li>
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>Media Center</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}/blog`}>Blogs</Link></li>
                      <li><Link href={`/${locale}/news`}>News</Link></li>
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>Legal</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      <li><Link href={`/${locale}/terms-and-conditions`}>Terms and Conditions</Link></li>
                      <li><Link href={`/${locale}/privacy-policy`}>Privacy Policy</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 d-flex gap-5 last-col">
              <h2>Ready to take your next step?</h2>
              <div className="footer-social">
                <h3>Our Platforms</h3>
                <ul className="list-unstyled d-flex gap-4">
                  <li>
                    <a href="https://x.com/specialized_stc?s=11&t=JbkBJNQC0oT24DWywnAaFQ" target="_blank" className="icon">
                      <img src="/assets/img/x.png" alt="X" />
                      <span>X</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/company/specialized-by-stc/" target="_blank" className="icon">
                      <img src="/assets/img/linkedin.png" alt="linkedin" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/c/specialized_bystc" target="_blank" className="icon">
                      <img src="/assets/img/youtube.png" alt="youtube" />
                      <span>Youtube</span>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="contact-info">
                <h3>Contact Us</h3>
                <ul className="list-unstyled d-flex flex-column gap-2">
                  <li className="d-flex align-items-center gap-2">
                    <div className="icon icon-phone">
                      <img src="/assets/img/call.png" alt="phone" />
                    </div>
                    <a href="#">Unified number 909</a>
                  </li>
                  <li className="d-flex align-items-center gap-3">
                    <div className="icon icon-email">
                      <img src="/assets/img/email.png" alt="email" />
                    </div>
                    <a href="mailto:info@stcsc.sa">info@stcsc.sa</a>
                  </li>
                  <li className="d-flex align-items-center gap-3">
                    <div className="icon icon-location">
                      <img src="/assets/img/build.png" alt="location" />
                    </div>
                    <p>
                      King Abdulaziz Telecom Complex,<br />
                      stc Building No. 1
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom-footer">
        <div className="container-fluid px-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="copyright">
                <p>© All rights reserved to Specialized by stc 2025</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="logo-footer">
                <img src="/assets/img/Logo-light.png" className="img-fluid" alt="Logo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 