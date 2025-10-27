'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getTranslations } from '@/lib/translations';
import { useFooterContent } from '@/lib/hooks/useFooterContent';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const [isClient, setIsClient] = useState(false);
  const { footerData, loading, error } = useFooterContent(locale);
  const t = getTranslations(locale);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle footer navigation collapsible functionality after data is loaded
  useEffect(() => {
    if (!isClient || !footerData) return;
    
    // Small delay to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      const footerNavCols = document.querySelectorAll('.footer-nav .col');
      
      if (footerNavCols.length > 0) {
        // Initialize: ensure first column is expanded, others collapsed
        footerNavCols.forEach((col, index) => {
          if (index === 0) {
            // First column should be expanded
            col.classList.add('expanded');
          } else {
            // Other columns should be collapsed
            col.classList.remove('expanded');
          }
        });
        
        // Add click event listeners to h3 elements
        footerNavCols.forEach((col, index) => {
          const h3 = col.querySelector('h3');
          if (h3) {
            // Remove any existing listeners to prevent duplicates
            h3.removeEventListener('click', handleColumnClick);
            h3.addEventListener('click', handleColumnClick);
          }
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [isClient, footerData]);

  const handleColumnClick = (e: Event) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement;
    const col = target.closest('.col');
    const footerNavCols = document.querySelectorAll('.footer-nav .col');
    
    if (col && footerNavCols.length > 0) {
      const currentIndex = Array.from(footerNavCols).indexOf(col);
      
      // Close all other columns
      footerNavCols.forEach((otherCol, otherIndex) => {
        if (otherIndex !== currentIndex) {
          otherCol.classList.remove('expanded');
        }
      });
      
      // Toggle current column
      col.classList.toggle('expanded');
    }
  };

  // Show loading state if data is not available
  if (loading || !footerData) {
    return (
      <footer>
        <div className="top-footer">
          <div className="container-fluid px-5">
            <div className="row">
              <div className="col-12 text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">{t.loading}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Use API data
  const data = footerData;

  return (
    <footer>
      <div className="top-footer">
        <div className="container-fluid px-5">
          <div className="row">
            <div className="col-lg-9 first-col">
              <div className="footer-nav">
                <div className="row">
                  <div className="col col-xs-12 expanded">
                    <h3>{data.pages.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.pages.data.map((item, index) => (
                        <li key={index}>
                          {item.link.startsWith('http') ? (
                            <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}</a>
                          ) : (
                            <Link href={item.link}>{item.title}</Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>{data.aboutUs.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.aboutUs.data.map((item, index) => (
                        <li key={index}>
                          <Link href={item.link}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>{data.ourSolutions.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.ourSolutions.data.map((item, index) => (
                        <li key={index}>
                          <Link href={item.link}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>{data.industries.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.industries.data.map((item, index) => (
                        <li key={index}>
                          <Link href={item.link}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>{data.mediaCenter.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.mediaCenter.data.map((item, index) => (
                        <li key={index}>
                          <Link href={item.link}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-xs-12">
                    <h3>{data.legal.heading}</h3>
                    <ul className="list-unstyled d-flex gap-3">
                      {data.legal.data.map((item, index) => (
                        <li key={index}>
                          <Link href={item.link}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 d-flex gap-5 last-col">
              <h2>{data.contactInfo.title}</h2>
              <div className="footer-social">
                <h3>{data.contactInfo.ourPlatform.heading}</h3>
                <ul className="list-unstyled d-flex gap-4">
                  {data.contactInfo.ourPlatform.data.map((platform, index) => (
                    <li key={index}>
                      <a href={platform.link} target="_blank" rel="noopener noreferrer" className="icon">
                        <img src={platform.icon} alt={platform.title} />
                        <span>{platform.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="contact-info">
                <h3>{data.contactInfo.contactUs.heading}</h3>
                <ul className="list-unstyled d-flex flex-column gap-2">
                  {data.contactInfo.contactUs.data.map((contact, index) => (
                    <li key={index} className="d-flex align-items-center gap-2">
                      <div className="icon">
                        <img src={contact.icon} alt={contact.title} />
                      </div>
                      {contact.title.includes('@') ? (
                        <a href={`mailto:${contact.title}`}>{contact.title}</a>
                      ) : contact.title.includes('909') ? (
                        <a href="tel:909">{contact.title}</a>
                      ) : (
                        <p>{contact.title}</p>
                      )}
                    </li>
                  ))}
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
                <p>{data.copyRightText}</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="logo-footer">
                {data.lightLogo && (
                  <img src={data.lightLogo} className="img-fluid" alt="Logo" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 