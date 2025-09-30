import { useState, lazy, Suspense, useCallback, memo } from 'react'

// Lazy load a component for demonstration
const LazyComponent = lazy(() => import('./LazyComponent.jsx'))

// Memoized Sidebar component for performance
const Sidebar = memo(({ theme, toggleTheme, scrollToSection }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-header">
          <h3>Navigation</h3>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
                🏠 Home
              </a>
            </li>
            <li>
              <a href="#introduction" onClick={(e) => { e.preventDefault(); scrollToSection('introduction'); }}>
                📊 Why It Matters
              </a>
            </li>
            <li>
              <a href="#techniques" onClick={(e) => { e.preventDefault(); scrollToSection('techniques'); }}>
                🛠️ Techniques
              </a>
            </li>
            <li>
              <a href="#tools" onClick={(e) => { e.preventDefault(); scrollToSection('tools'); }}>
                🔧 Tools
              </a>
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
  )
})

// Memoized Footer component for performance
const Footer = memo(() => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="footer">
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
        </div>
      </section>

      <section id="tools">
        <div className="container">
          <h2>Essential Performance Monitoring Tools</h2>
          <p>Equip yourself with the right tools to measure, analyze, and continuously improve your website's performance.</p>

          <div className="tools-grid">
            <div className="tool-card">
              <div className="tool-icon">🏮</div>
              <h3>Lighthouse</h3>
              <p>Google's comprehensive auditing tool that evaluates performance, accessibility, SEO, and more. Integrated into Chrome DevTools.</p>
              <a href="https://developers.google.com/web/tools/lighthouse" target="_blank" rel="noopener noreferrer" className="tool-link">Learn More →</a>
            </div>

            <div className="tool-card">
              <div className="tool-icon">🧪</div>
              <h3>WebPageTest</h3>
              <p>Advanced performance testing with detailed waterfall charts, filmstrips, and multi-location testing capabilities.</p>
              <a href="https://www.webpagetest.org/" target="_blank" rel="noopener noreferrer" className="tool-link">Test Now →</a>
            </div>

            <div className="tool-card">
              <div className="tool-icon">🔧</div>
              <h3>Chrome DevTools</h3>
              <p>Built-in browser developer tools with performance profiling, network analysis, and real-time monitoring features.</p>
              <a href="https://developers.google.com/web/tools/chrome-devtools" target="_blank" rel="noopener noreferrer" className="tool-link">Explore →</a>
            </div>

            <div className="tool-card">
              <div className="tool-icon">📈</div>
              <h3>PageSpeed Insights</h3>
              <p>Google's free tool that analyzes your site's performance on mobile and desktop, providing actionable recommendations.</p>
              <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="tool-link">Analyze →</a>
            </div>
          </div>

          <div className="cta-section">
            <h3>Ready to Optimize Your Site?</h3>
            <p>Start with a free performance audit and see immediate improvements in your website's speed and user experience.</p>
            <button className="cta-primary" onClick={() => window.open('https://pagespeed.web.dev/', '_blank')}>
              Get Your Free Audit
            </button>
          </div>
        </div>
      </section>
      </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
