import React from 'react';
import SpotlightCard from './SpotlightCard';

export default function Projects() {
  const projectsData = [
    {
      num: '01',
      title: 'Smart Blood Donor Connect',
      desc: 'Real-time donor-recipient matching platform with interactive Leaflet.js map integration. High-concurrency Node.js REST API with geospatial filtering for urgent requests.',
      highlights: [
        'Reduced donor search to a few clicks via location-based filtering',
        'Concurrent request handling with Express.js REST API',
        'Interactive Leaflet.js map with live donor status markers'
      ],
      tags: ['Node.js', 'Express', 'Leaflet.js', 'Tailwind CSS'],
      github: 'https://github.com/Bhavanesh-stack'
    },
    {
      num: '02',
      title: 'AI Hand Gesture Controller',
      desc: 'Real-time computer vision system that translates hand landmarks into seamless mouse navigation and click triggers using MediaPipe and an optimized OpenCV processing pipeline.',
      highlights: [
        '~30 FPS real-time performance with sub-100ms latency',
        '5+ distinct gestures for cursor motion, left/right clicks',
        'Full OpenCV pipeline from frame capture to gesture classification'
      ],
      tags: ['Python', 'OpenCV', 'MediaPipe'],
      github: 'https://github.com/Bhavanesh-stack'
    },
    {
      num: '03',
      title: 'AI-Powered Web Browser',
      desc: 'Custom web browser integrating Hugging Face LLM APIs for automated browsing assistance, contextual page summarization, and an asynchronous response rendering layer.',
      highlights: [
        'End-to-end browser application architecture built from scratch',
        'Async pipeline with Hugging Face LLM API integrations',
        'Live UI interaction layer with real-time streaming parser'
      ],
      tags: ['Python', 'Hugging Face APIs', 'REST'],
      github: 'https://github.com/Bhavanesh-stack'
    },
    {
      num: '04',
      title: 'API Checker Tool',
      desc: 'CLI tool for testing REST endpoints with HTTP status inspection, header audits, and millisecond-level response time tracking across multi-endpoint configurations.',
      highlights: [
        'Bulk testing of 50+ endpoints via a single YAML/JSON config',
        'HTTP status, payload verification, and latency benchmarks',
        'Reduces manual regression testing time significantly'
      ],
      tags: ['Python', 'REST APIs', 'Requests'],
      github: 'https://github.com/Bhavanesh-stack'
    },
    {
      num: '05',
      title: 'Android Mobile Applications',
      desc: 'Suite of Android apps built with Java & XML, focused on responsive layout hierarchies, offline SQLite storage, and smooth touch event handling.',
      highlights: [
        'Device consistency verified across varied screen densities',
        'Complete UI/UX design from Figma wireframe to APK build',
        'Material Design standards with customized view components'
      ],
      tags: ['Java', 'Android Studio', 'XML', 'SQLite'],
      github: 'https://github.com/Bhavanesh-stack'
    },
    {
      num: '06',
      title: 'Full-Stack Web Projects',
      desc: 'Full-cycle web applications with responsive React interfaces, secure RESTful backends, and structured SQL/MongoDB database schemas for data persistence.',
      highlights: [
        'RESTful API architecture with error-handling middleware',
        'Normalized SQL & flexible MongoDB database schemas',
        'Responsive components tested across mobile and desktop viewports'
      ],
      tags: ['React', 'Node.js', 'SQL', 'MongoDB'],
      github: 'https://github.com/Bhavanesh-stack'
    }
  ];

  return (
    <section className="projects-section" id="projects" aria-label="Featured Projects">
      <div className="container">
        <div className="projects-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Engineering Projects</h2>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <SpotlightCard
              key={idx}
              className="project-card-wrapper"
              spotlightColor="#3ef8bd"
              glareOpacity={0.07}
              borderColor="rgba(62,248,189,0.20)"
            >
              <article className="project-card">
                <span className="card-num-ghost" aria-hidden="true">{project.num}</span>

                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.desc}</p>

                <ul className="card-highlights">
                  {project.highlights.map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>

                <div className="card-footer">
                  <div className="card-tags">
                    {project.tags.map((tag, tIdx) => (
                      <span className="tag-badge" key={tIdx}>{tag}</span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-action-link"
                  >
                    View on GitHub →
                  </a>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
