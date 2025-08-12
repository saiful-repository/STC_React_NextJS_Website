'use client';

import React from 'react';

interface PrivacyPolicyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function PrivacyPolicyPage({ params }: PrivacyPolicyPageProps) {
  const { locale } = React.use(params);

  return (
    <>
      {/* Banner Section */}
      <section className="inner-banner-section">
        <div className="banner-container">
          <div className="banner-image">
            <img src="/assets/img/privacy-banner.png" alt="Privacy Policy" />
          </div>
          <div className="banner-overlay">
            <div className="banner-body">
              <h1 className="banner-title">Privacy Policy</h1>
              <p className="banner-subtitle">How we protect your information</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="terms-section-content">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-lg-12">
              <h2>Privacy Policy</h2>
              <p>Last updated: August 2024</p>

              <h3>1. Information We Collect</h3>
              <p>We collect information you provide directly to us, such as when you create an account, contact us, or subscribe to our services.</p>

              <h3>2. How We Use Your Information</h3>
              <p>We use the information we collect to provide, maintain, and improve our services, communicate with you, and develop new features.</p>

              <h3>3. Information Sharing</h3>
              <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.</p>

              <h3>4. Data Security</h3>
              <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

              <h3>5. Your Rights</h3>
              <p>You have the right to access, correct, or delete your personal information. You may also opt out of certain communications from us.</p>

              <h3>6. Cookies and Tracking</h3>
              <p>We use cookies and similar technologies to enhance your experience on our website and to analyze how our services are used.</p>

              <h3>7. Third-Party Services</h3>
              <p>Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties.</p>

              <h3>8. Children's Privacy</h3>
              <p>Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13.</p>

              <h3>9. International Transfers</h3>
              <p>Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place.</p>

              <h3>10. Changes to This Policy</h3>
              <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>

              <h3>11. Contact Us</h3>
              <p>If you have any questions about this privacy policy, please contact us at privacy@stc.com.sa.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 