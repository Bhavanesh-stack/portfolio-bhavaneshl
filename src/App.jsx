import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutPoster from './components/AboutPoster.jsx';
import Projects from './components/Projects.jsx';
import SoftSkills from './components/SoftSkills.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bl-theme') || 'dark';
  });
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bl-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-layout">
      {/* Visual grain layer */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Navigation */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main>
        <Hero />
        <AboutPoster />
        <Projects />
        <SoftSkills />
        <Contact />
      </main>

      {/* Back to top button */}
      <button 
        className={`back-to-top-btn ${showTopBtn ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
      >
        ↑
      </button>
    </div>
  );
}
