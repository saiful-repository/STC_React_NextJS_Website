'use client';

import React from 'react';

interface TermsAndConditionsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function TermsAndConditionsPage({ params }: TermsAndConditionsPageProps) {
  const { locale } = React.use(params);

  return (
    <>
      {/* Banner Section */}
      <section className="inner-banner-section">
        <div className="banner-container">
          <div className="banner-image">
            <img src="/assets/img/terms-banner.png" alt="Terms and Conditions" />
          </div>
          <div className="banner-overlay">
            <div className="banner-body">
              <h1 className="banner-title">Terms and Conditions</h1>
              <p className="banner-subtitle">Our terms of service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="terms-section-content">
        <div className="container-fluid px-7">
          <div className="row">
            <div className="col-lg-12">
              <h2>Terms and Conditions</h2>
              <p>Last updated: August 2024</p>

              <h3>1. Acceptance of Terms</h3>
              <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>

              <h3>2. Use License</h3>
              <p>Permission is granted to temporarily download one copy of the materials on STC Specialized's website for personal, non-commercial transitory viewing only.</p>

              <h3>3. Disclaimer</h3>
              <p>The materials on STC Specialized's website are provided on an 'as is' basis. STC Specialized makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

              <h3>4. Limitations</h3>
              <p>In no event shall STC Specialized or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on STC Specialized's website.</p>

              <h3>5. Accuracy of Materials</h3>
              <p>The materials appearing on STC Specialized's website could include technical, typographical, or photographic errors. STC Specialized does not warrant that any of the materials on its website are accurate, complete or current.</p>

              <h3>6. Links</h3>
              <p>STC Specialized has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by STC Specialized of the site.</p>

              <h3>7. Modifications</h3>
              <p>STC Specialized may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms and Conditions of Use.</p>

              <h3>8. Governing Law</h3>
              <p>These terms and conditions are governed by and construed in accordance with the laws of Saudi Arabia and you irrevocably submit to the exclusive jurisdiction of the courts in that location.</p>

              <h3>9. Contact Information</h3>
              <p>If you have any questions about these Terms and Conditions, please contact us at legal@stc.com.sa.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 