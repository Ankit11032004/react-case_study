import React from 'react';
import './Header.css';

const Header = ({ toggleSidebar }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="header-brand">
          <div className="logo">⚡</div>
          <div className="brand-text">
            <h1>PerformancePro</h1>
            <p>Accelerate Your Web Experience</p>
          </div>
        </div>
        <nav className="header-nav">
          <ul>
            <li><button onClick={() => scrollToSection('hero')}>Home</button></li>
            <li><button onClick={() => scrollToSection('introduction')}>Why It Matters</button></li>
            <li><button onClick={() => scrollToSection('techniques')}>Techniques</button></li>
            <li><button onClick={() => scrollToSection('tools')}>Tools</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
