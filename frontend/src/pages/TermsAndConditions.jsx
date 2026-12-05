import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const TermsAndConditions = () => {
  return (
    <div className="page">
      <Navbar />
      <section className="hero" style={{ minHeight: 'auto', padding: 'clamp(40px, 8vw, 80px) 0' }}>
        <div className="wrap">
          <h1>Terms and Conditions</h1>
          <p className="lede" style={{ marginTop: '20px', maxWidth: '800px' }}>
            Last updated: January 2026
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(40px, 8vw, 80px) 0' }}>
        <div className="wrap" style={{ maxWidth: '800px' }}>
          <h2 style={{ marginBottom: '20px' }}>Acceptance of Terms</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            By accessing or using Global Robotics Academy services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Services</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            Global Robotics Academy provides robotics training, competition preparation, team development, and related educational services. We reserve the right to modify, suspend, or discontinue any service at any time without prior notice.
          </p>

          <h2 style={{ marginBottom: '20px' }}>User Responsibilities</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account. You agree to use our services only for lawful purposes and in accordance with these Terms.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Registration and Payment</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            Registration for programs and competitions may require payment of fees. All fees are non-refundable unless otherwise specified. We reserve the right to change our fees at any time with prior notice.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Intellectual Property</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            All content, materials, and intellectual property on our platform are owned by Global Robotics Academy or our licensors. You may not reproduce, distribute, or create derivative works without our express written permission.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Code of Conduct</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            All participants, students, and team members are expected to maintain professional conduct, respect others, and adhere to competition rules and academy guidelines. Violations may result in disciplinary action or termination of services.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Limitation of Liability</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            Global Robotics Academy shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Changes to Terms</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            We reserve the right to modify these Terms at any time. Continued use of our services after changes constitutes acceptance of the updated Terms.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Contact Us</h2>
          <p style={{ lineHeight: '1.6' }}>
            If you have any questions about these Terms and Conditions, please contact us at gra.stemsage@gmail.com or call +91 9922552891.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsAndConditions;
