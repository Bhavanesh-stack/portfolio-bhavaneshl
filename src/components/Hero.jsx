import React, { useEffect, useRef, useState } from 'react';
import heroBg from '../assets/hero-bg.jpg';
import ScrambledText from './ScrambledText';

export default function Hero() {
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Software Developer & Full-Stack Builder',
    'AI & Computer Vision Integrator',
    'Android Mobile Application Developer',
    'Systems & Creative Technologist'
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${cx * 35}px, ${cy * 25}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${cx * -30}px, ${cy * -20}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Dynamic Typewriter Effect for Hero Subtitle
  useEffect(() => {
    const currentFullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 25 : 55;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentFullText.length) {
          setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
        } else {
          const pauseTimer = setTimeout(() => setIsDeleting(true), 2400);
          return () => clearTimeout(pauseTimer);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentFullText.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  const techStack = [
    'React', 'Node.js', 'Python', 'OpenCV', 'MediaPipe', 'Java', 'Android',
    'MongoDB', 'SQL', 'Hugging Face', 'REST APIs', 'Git', 'Linux', 'Figma'
  ];

  return (
    <section className="hero-section" id="hero" aria-label="Introduction">
      {/* Black & White Cinematic Landscape Background with Ambient Drift */}
      <div className="hero-bg-wrapper" aria-hidden="true">
        <img src={heroBg} alt="" className="hero-bg-image animated-drift" />
        <div className="hero-bg-vignette" />
      </div>

      {/* Ambient Floating Particle Dust */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      {/* Background Mesh Parallax Blobs */}
      <div className="hero-mesh" aria-hidden="true">
        <div ref={blob1Ref} className="hero-blob hero-blob-1" />
        <div ref={blob2Ref} className="hero-blob hero-blob-2" />
      </div>

      {/* Rotating Celestial Orbital Geometry */}
      <div className="hero-deco-svg animated-orbit" aria-hidden="true">
        <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="250" cy="250" rx="195" ry="172" stroke="currentColor" strokeWidth="0.5" opacity="0.18" transform="rotate(-18 250 250)" />
          <ellipse cx="250" cy="250" rx="138" ry="118" stroke="currentColor" strokeWidth="0.4" opacity="0.22" transform="rotate(28 250 250)" />
          <ellipse cx="250" cy="250" rx="78" ry="65" stroke="currentColor" strokeWidth="0.35" opacity="0.28" transform="rotate(8 250 250)" />
          <circle cx="441" cy="218" r="4.5" fill="currentColor" opacity="0.5" className="orbital-node pulse-1" />
          <line x1="441" y1="178" x2="441" y2="218" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
          <line x1="441" y1="218" x2="478" y2="218" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
          <circle cx="122" cy="115" r="4" fill="currentColor" opacity="0.45" className="orbital-node pulse-2" />
          <line x1="86" y1="115" x2="122" y2="115" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
          <circle cx="310" cy="412" r="3.5" fill="currentColor" opacity="0.4" className="orbital-node pulse-3" />
          <line x1="310" y1="412" x2="310" y2="448" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
          <circle cx="375" cy="82" r="2" fill="currentColor" opacity="0.25" />
          <circle cx="72" cy="295" r="2.5" fill="currentColor" opacity="0.22" />
          <circle cx="435" cy="368" r="2" fill="currentColor" opacity="0.2" />
          <g opacity="0.35" transform="translate(163 344)">
            <line x1="-6" y1="0" x2="6" y2="0" stroke="currentColor" strokeWidth="0.6" />
            <line x1="0" y1="-6" x2="0" y2="6" stroke="currentColor" strokeWidth="0.6" />
          </g>
          <g opacity="0.25" transform="translate(342 158)">
            <line x1="-5" y1="0" x2="5" y2="0" stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1="-5" x2="0" y2="5" stroke="currentColor" strokeWidth="0.5" />
          </g>
          <path d="M202 72 Q250 38 298 72" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.2" />
          <path d="M422 295 Q460 250 422 205" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.2" />
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-meta-strip animate-in" style={{ animationDelay: '0.1s' }}>
          <span className="meta-mono">Chennai, Tamil Nadu, India</span>
          <span className="meta-dot">·</span>
          <span className="meta-mono">B.Tech IT · 2024–2028</span>
          <span className="meta-dot">·</span>
          <span className="meta-badge-live">
            <span className="live-ping" />
            <span className="live-dot" />
            <span className="meta-mono accent">Open to Internships</span>
          </span>
        </div>

        <h1 className="hero-name-display animate-in" style={{ animationDelay: '0.2s' }}>
          <span className="hero-name-first">Bhavanesh.L</span>
        </h1>

        {/* Dynamic Interactive Role Subtitle with Typewriter */}
        <div className="hero-role-wrapper animate-in" style={{ animationDelay: '0.35s' }}>
          <p className="hero-subtitle">
            <span className="typewriter-text">{displayedText}</span>
            <span className="typewriter-cursor">|</span>
          </p>
        </div>

        {/* ScrambledText on the code-tag line */}
        <p className="hero-code-tag animate-in" style={{ animationDelay: '0.45s' }}>
          <ScrambledText
            text="// full-stack · AI/CV · mobile · systems builder"
            radius={90}
            duration={1.0}
            speed={0.5}
            scrambleChars=".:"
            trigger="inview"
          />
        </p>

        <div className="hero-contact-links animate-in" style={{ animationDelay: '0.55s' }}>
          <a href="mailto:bhavanesh643@gmail.com" className="hero-link-box" aria-label="Send email">
            <span className="hl-caption">Email</span>
            <span className="hl-val">bhavanesh643@gmail.com</span>
          </a>
          <a href="https://github.com/Bhavanesh-stack" target="_blank" rel="noopener noreferrer" className="hero-link-box" aria-label="GitHub Profile">
            <span className="hl-caption">GitHub</span>
            <span className="hl-val">Bhavanesh-stack</span>
          </a>
          <a href="https://linkedin.com/in/bhavanesh-l-swe" target="_blank" rel="noopener noreferrer" className="hero-link-box" aria-label="LinkedIn Profile">
            <span className="hl-caption">LinkedIn</span>
            <span className="hl-val">bhavanesh-l-swe</span>
          </a>
          <a href="/resume.pdf" download className="hero-link-box resume" aria-label="Download Resume">
            <span className="hl-caption">Resume</span>
            <span className="hl-val">↓ Download PDF</span>
          </a>
        </div>
      </div>

      {/* Floating Scroll Down Indicator */}
      <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to About Section">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span className="scroll-text">EXPLORE</span>
      </a>

      {/* Scrolling Tech Ticker */}
      <div className="hero-ticker-bar" aria-hidden="true">
        <div className="ticker-track">
          {[...techStack, ...techStack].map((item, index) => (
            <React.Fragment key={index}>
              <span>{item}</span>
              <span className="sep">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
