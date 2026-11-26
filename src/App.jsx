import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutPoster from './components/AboutPoster.jsx';
import Projects from './components/Projects.jsx';
import SoftSkills from './components/SoftSkills.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <AboutPoster />
        <Projects />
        <SoftSkills />
        <Contact />
      </main>
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </div>
  );
}
