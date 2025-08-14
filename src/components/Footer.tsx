'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useFooterContent } from '@/lib/hooks/useFooterContent';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const [isClient, setIsClient] = useState(false);
  const { footerData, loading, error } = useFooterContent(locale);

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

  // Show loading state or fallback to static content if data is not available
  if (loading && !footerData) {
    return (
      <footer>
        <div className="top-footer">
          <div className="container-fluid px-5">
            <div className="row">
              <div className="col-12 text-center">
                <p>Loading footer content...</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Use API data if available, otherwise fallback to static content
  const data = footerData || {
    pages: {
      heading: "Pages",
      data: [
        { title: "Home", link: `/${locale}` },
        { title: "Our Solutions", link: `/${locale}/solutions` },
        { title: "Industries", link: `/${locale}/industries` },
        { title: "STC Group website", link: "https://www.stc.com/content/stcgroupwebsite/sa/ar/who-we-are.html" }
      ]
    },
    aboutUs: {
      heading: "About Us",
      data: [
        { title: "About Specialized", link: `/${locale}/about` },
        { title: "Careers", link: `/${locale}/careers` }
      ]
    },
    ourSolutions: {
      heading: "Our Solutions",
      data: [
        { title: "Forun by stc", link: `/${locale}/solutions/forun` },
        { title: "TETRA", link: `/${locale}/solutions/tetra` },
        { title: "Event Management Platform", link: `/${locale}/solutions/event-management-platform` },
        { title: "Business Critical Network by STC", link: `/${locale}/solutions/business-critical-network` },
        { title: "Push-to-Talk over Satellite", link: `/${locale}/solutions/push-to-talk-over-satellite` }
      ]
    },
    industries: {
      heading: "Industries",
      data: [
        { title: "Public Sector", link: `/${locale}/industries/public-sector` },
        { title: "Oil and Gas", link: `/${locale}/industries/oil-and-gas` },
        { title: "Event Management", link: `/${locale}/industries/event-management` },
        { title: "Public Services", link: `/${locale}/industries/public-services` },
        { title: "Retail", link: `/${locale}/industries/retail` },
        { title: "Financial and Banking Services", link: `/${locale}/industries/financial-and-banking-services` },
        { title: "Tourism", link: `/${locale}/industries/tourism` },
        { title: "Real Estate", link: `/${locale}/industries/real-estate` },
        { title: "Defense", link: `/${locale}/industries/defense` },
        { title: "Hajj", link: `/${locale}/industries/hajj` },
        { title: "Healthcare", link: `/${locale}/industries/healthcare` },
        { title: "Transportation", link: `/${locale}/industries/transportation-and-logistics` },
        { title: "Public Safety", link: `/${locale}/industries/public-safety` },
        { title: "Entertainment", link: `/${locale}/industries/entertainment` },
        { title: "The industrial", link: `/${locale}/industries/industrial` }
      ]
    },
    mediaCenter: {
      heading: "Media Center",
      data: [
        { title: "Blogs", link: `/${locale}/blogs` },
        { title: "News", link: `/${locale}/news` }
      ]
    },
    legal: {
      heading: "Legal",
      data: [
        { title: "Terms and Conditions", link: `/${locale}/terms-and-conditions` },
        { title: "Privacy Policy", link: `/${locale}/privacy-policy` }
      ]
    },
    contactInfo: {
      title: "Ready to take your next step?",
      ourPlatform: {
        heading: "Our Platforms",
        data: [
          { title: "X", icon: "/assets/img/x.png", link: "https://x.com/specialized_stc?s=11&t=JbkBJNQC0oT24DWywnAaFQ" },
          { title: "LinkedIn", icon: "/assets/img/linkedin.png", link: "https://www.linkedin.com/company/specialized-by-stc/" },
          { title: "Youtube", icon: "/assets/img/youtube.png", link: "https://www.youtube.com/c/specialized_bystc" }
        ]
      },
      contactUs: {
        heading: "Contact Us",
        data: [
          { title: "Unified number 909", icon: "/assets/img/call.png" },
          { title: "info@stcsc.sa", icon: "/assets/img/email.png" },
          { title: "King Abdulaziz Telecom Complex, stc Building No. 1", icon: "/assets/img/build.png" }
        ]
      }
    }
  };

  return (
    <footer>
      <div className="top-footer">
        <div className="container-fluid px-5">
          <div className="row">
            <div className="col-lg-9 first-col">
              <div className="footer-nav">
                <div className="row">
                  <div className={`col col-xs-12 ${isClient ? 'expanded' : ''}`}>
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
                        <a href="#">{contact.title}</a>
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