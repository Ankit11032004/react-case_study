import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    // Close sidebar on mobile after navigation
    if (window.innerWidth <= 768) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && window.innerWidth <= 768 && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <h3>Navigation</h3>
            <button className="sidebar-close" onClick={toggleSidebar}>
              ✕
            </button>
          </div>

          <nav className="sidebar-nav">
            <ul>
              <li>
                <button onClick={() => scrollToSection('hero')}>
                  🏠 Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('introduction')}>
                  📊 Why It Matters
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('techniques')}>
                  🛠️ Techniques
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('tools')}>
                  🔧 Tools
                </button>
              </li>
            </ul>
          </nav>

          <div className="sidebar-section">
            <h4>Quick Stats</h4>
            <div className="sidebar-stats">
              <div className="stat-item">
                <span className="stat-number">53%</span>
                <span className="stat-label">Users abandon slow sites</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2.5x</span>
                <span className="stat-label">Higher conversions</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20%</span>
                <span className="stat-label">SEO improvement</span>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h4>Resources</h4>
            <ul className="sidebar-links">
              <li>
                <a href="https://web.dev/performance/" target="_blank" rel="noopener noreferrer">
                  Web.dev Performance
                </a>
              </li>
              <li>
                <a href="https://developers.google.com/web/fundamentals/performance/" target="_blank" rel="noopener noreferrer">
                  Google Fundamentals
                </a>
              </li>
              <li>
                <a href="https://www.smashingmagazine.com/2019/01/front-end-performance-checklist-2019-pdf-pages/" target="_blank" rel="noopener noreferrer">
                  Performance Checklist
                </a>
              </li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h4>Get Started</h4>
            <p>Ready to optimize your website? Start with a free performance audit.</p>
            <button
              className="sidebar-cta"
              onClick={() => window.open('https://pagespeed.web.dev/', '_blank')}
            >
              Free Audit →
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
