import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">⚡</div>
          <h3>PerformancePro</h3>
          <p>Empowering faster, better web experiences</p>
        </div>

        <div className="footer-message">
          <p>Performance optimization is an ongoing journey. Stay updated with the latest techniques and tools to keep your website ahead of the curve.</p>
        </div>

        <div className="footer-links">
          <h4>Essential Tools</h4>
          <ul>
            <li><a href="https://developers.google.com/web/tools/lighthouse" target="_blank" rel="noopener noreferrer">Lighthouse</a></li>
            <li><a href="https://www.webpagetest.org/" target="_blank" rel="noopener noreferrer">WebPageTest</a></li>
            <li><a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">PageSpeed Insights</a></li>
            <li><a href="https://developers.google.com/web/tools/chrome-devtools" target="_blank" rel="noopener noreferrer">Chrome DevTools</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href="#" className="social-link">🐦 Twitter</a>
            <a href="#" className="social-link">💼 LinkedIn</a>
            <a href="#" className="social-link">📧 Newsletter</a>
          </div>
        </div>

        <div className="footer-copyright">
          <p>&copy; 2024 PerformancePro. Built with React & ❤️ for web performance.</p>
          <p>Empowering developers worldwide to create lightning-fast websites.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
