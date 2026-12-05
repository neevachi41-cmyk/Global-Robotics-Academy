import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const PrivacyPolicy = () => {
  return (
    <div className="page">
      <Navbar />
      <section className="hero" style={{ minHeight: 'auto', padding: 'clamp(40px, 8vw, 80px) 0' }}>
        <div className="wrap">
          <h1>Privacy Policy</h1>
          <p className="lede" style={{ marginTop: '20px', maxWidth: '800px' }}>
            Last updated: January 2026
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(40px, 8vw, 80px) 0' }}>
        <div className="wrap" style={{ maxWidth: '800px' }}>
          <h2 style={{ marginBottom: '20px' }}>Information We Collect</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            Global Robotics Academy collects information you provide directly to us, such as when you create an account, register for programs, contact us, or participate in competitions. This may include your name, email address, phone number, school information, and other relevant details.
          </p>

          <h2 style={{ marginBottom: '20px' }}>How We Use Your Information</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            We use the information we collect to provide, maintain, and improve our services, communicate with you about programs and competitions, process registrations and applications, and ensure the safety and security of our community.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Information Sharing</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            We do not sell your personal information. We may share information with third parties only when necessary to provide our services, comply with legal obligations, or protect our rights and the rights of our users.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Data Security</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is completely secure.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Your Rights</h2>
          <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            You have the right to access, update, or delete your personal information. You may also opt out of certain communications. To exercise these rights, please contact us at gra.stemsage@gmail.com.
          </p>

          <h2 style={{ marginBottom: '20px' }}>Contact Us</h2>
          <p style={{ lineHeight: '1.6' }}>
            If you have any questions about this Privacy Policy, please contact us at gra.stemsage@gmail.com or call +91 9922552891.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
