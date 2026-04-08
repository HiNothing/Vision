import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="footer-logo">Simple Vision</span>
          <span className="footer-tagline">Designing the Future of Everyday Objects</span>
        </div>
        
        <div className="footer-links">
          <a href="#">Instagram</a>
          <span className="footer-divider" aria-hidden="true"></span>
          <a href="#">Behance</a>
          <span className="footer-divider" aria-hidden="true"></span>
          <a href="mailto:hello@simplevision.com">hello@simplevision.com</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
