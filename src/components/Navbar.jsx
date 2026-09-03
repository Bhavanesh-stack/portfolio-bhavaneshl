import React, { useState, useEffect } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const [isStuck, setIsStuck] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 50);

      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`nav-header ${isStuck ? 'stuck' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" onClick={(e) => scrollToSection(e, 'hero')} className="nav-logo" aria-label="Bhavanesh L — Top">
          <img src="/logo.svg" alt="BL Logo" className="nav-logo-icon" />
          <span className="nav-logo-text">Bhavanesh L.</span>
        </a>

        <nav aria-label="Main Navigation">
          <ul className="nav-links-desktop">
            <li>
              <a
                href="#about"
                onClick={(e) => scrollToSection(e, 'about')}
                className={`nav-item-link ${activeSection === 'about' ? 'active' : ''}`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={(e) => scrollToSection(e, 'skills')}
                className={`nav-item-link ${activeSection === 'skills' ? 'active' : ''}`}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className={`nav-item-link ${activeSection === 'projects' ? 'active' : ''}`}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#education"
                onClick={(e) => scrollToSection(e, 'education')}
                className={`nav-item-link ${activeSection === 'education' ? 'active' : ''}`}
              >
                Education
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className={`nav-item-link ${activeSection === 'contact' ? 'active' : ''}`}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              // Sun icon
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
                <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
                <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              // Moon icon
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            className={`nav-hamburger ${isMobileOpen ? 'open' : ''}`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileOpen}
          >
            <span className="hbg-bar"></span>
            <span className="hbg-bar"></span>
            <span className="hbg-bar"></span>
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="mobile-menu-drawer">
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="mobile-nav-link">About</a>
          <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} className="mobile-nav-link">Skills</a>
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="mobile-nav-link">Projects</a>
          <a href="#education" onClick={(e) => scrollToSection(e, 'education')} className="mobile-nav-link">Education</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="mobile-nav-link">Contact</a>
        </div>
      )}
    </header>
  );
}
