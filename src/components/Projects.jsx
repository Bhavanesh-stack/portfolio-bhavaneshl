import React, { useRef } from 'react';

function ProjectCard({ num, title, desc, highlights, tags, github }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
    card.style.setProperty('--glow-opacity', '1');
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--glow-opacity', '0');
  };

  return (
    <article
      ref={cardRef}
      className="pcard"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight glow layer */}
      <div className="pcard-glow" aria-hidden="true" />

      {/* Number */}
      <span className="pcard-num" aria-hidden="true">{num}</span>

      {/* Content */}
      <div className="pcard-body">
        <h3 className="pcard-title">{title}</h3>
        <p className="pcard-desc">{desc}</p>

        <ul className="pcard-highlights">
          {highlights.map((h, i) => (
            <li key={i}>
              <span className="pcard-bullet" aria-hidden="true">▸</span>
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="pcard-footer">
        <div className="pcard-tags">
          {tags.map((tag, i) => (
            <span className="pcard-tag" key={i}>{tag}</span>
          ))}
        </div>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="pcard-github"
          aria-label={`View ${title} on GitHub`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
          GitHub
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const projects = [
    {
      num: '01',
      title: 'Smart Blood Donor Connect',
      desc: 'Real-time donor-recipient matching platform with interactive Leaflet.js map integration. High-concurrency Node.js REST API with geospatial filtering for urgent requests.',
      highlights: [
        'Reduced donor search to a few clicks via location-based filtering',
        'Concurrent request handling with Express.js REST API',
        'Interactive Leaflet.js map with live donor status markers',
      ],
      tags: ['Node.js', 'Express', 'Leaflet.js', 'Tailwind CSS'],
      github: 'https://github.com/Bhavanesh-stack',
    },
    {
      num: '02',
      title: 'AI Hand Gesture Controller',
      desc: 'Real-time computer vision system that translates hand landmarks into seamless mouse navigation and click triggers using MediaPipe and an optimized OpenCV processing pipeline.',
      highlights: [
        '~30 FPS real-time performance with sub-100ms latency',
        '5+ distinct gestures for cursor motion, left/right clicks',
        'Full OpenCV pipeline from frame capture to gesture classification',
      ],
      tags: ['Python', 'OpenCV', 'MediaPipe'],
      github: 'https://github.com/Bhavanesh-stack',
    },
    {
      num: '03',
      title: 'AI-Powered Web Browser',
      desc: 'Custom web browser integrating Hugging Face LLM APIs for automated browsing assistance, contextual page summarization, and an asynchronous response rendering layer.',
      highlights: [
        'End-to-end browser application architecture built from scratch',
        'Async pipeline with Hugging Face LLM API integrations',
        'Live UI interaction layer with real-time streaming parser',
      ],
      tags: ['Python', 'Hugging Face APIs', 'REST'],
      github: 'https://github.com/Bhavanesh-stack',
    },
    {
      num: '04',
      title: 'API Checker Tool',
      desc: 'CLI tool for testing REST endpoints with HTTP status inspection, header audits, and millisecond-level response time tracking across multi-endpoint configurations.',
      highlights: [
        'Bulk testing of 50+ endpoints via a single YAML/JSON config',
        'HTTP status, payload verification, and latency benchmarks',
        'Reduces manual regression testing time significantly',
      ],
      tags: ['Python', 'REST APIs', 'Requests'],
      github: 'https://github.com/Bhavanesh-stack',
    },
    {
      num: '05',
      title: 'Android Mobile Applications',
      desc: 'Suite of Android apps built with Java & XML, focused on responsive layout hierarchies, offline SQLite storage, and smooth touch event handling.',
      highlights: [
        'Device consistency verified across varied screen densities',
        'Complete UI/UX design from Figma wireframe to APK build',
        'Material Design standards with customized view components',
      ],
      tags: ['Java', 'Android Studio', 'XML', 'SQLite'],
      github: 'https://github.com/Bhavanesh-stack',
    },
    {
      num: '06',
      title: 'Full-Stack Web Projects',
      desc: 'Full-cycle web applications with responsive React interfaces, secure RESTful backends, and structured SQL/MongoDB database schemas for data persistence.',
      highlights: [
        'RESTful API architecture with error-handling middleware',
        'Normalized SQL & flexible MongoDB database schemas',
        'Responsive components tested across mobile and desktop viewports',
      ],
      tags: ['React', 'Node.js', 'SQL', 'MongoDB'],
      github: 'https://github.com/Bhavanesh-stack',
    },
  ];

  return (
    <section className="projects-section" id="projects" aria-label="Engineering Projects">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Engineering Projects</h2>
          <p className="section-subtitle">
            Six production-grade builds spanning web, AI/CV, mobile, and systems engineering.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
