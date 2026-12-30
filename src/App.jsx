import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import StackSection from './components/StackSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0E0F12] text-slate-200">
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection />
          <StackSection />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
