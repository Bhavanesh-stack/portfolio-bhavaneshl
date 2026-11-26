import React from 'react';
import profileImg from '../assets/profile.png';

export default function AboutPoster() {
  const skills = [
    { name: 'HTML / CSS', pct: 92 },
    { name: 'JavaScript', pct: 80 },
    { name: 'Java', pct: 85 },
    { name: 'Python', pct: 82 },
    { name: 'React.js', pct: 78 },
    { name: 'Node.js', pct: 75 },
    { name: 'SQL', pct: 78 },
    { name: 'MongoDB', pct: 70 },
    { name: 'OpenCV', pct: 72 },
    { name: 'MediaPipe', pct: 68 },
    { name: 'Android', pct: 74 },
    { name: 'Git', pct: 85 },
  ];

  return (
    <section className="about-section" id="about" aria-label="About Bhavanesh L">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Who I Am</span>
          <h2 className="section-title">About Me</h2>
        </div>

        {/* Top bento: Profile + Bio + Stats */}
        <div className="about-bento-top">
          {/* Profile card */}
          <div className="about-card about-card-profile">
            <div className="about-avatar-wrap">
              <img src={profileImg} alt="Bhavanesh L — Portrait" className="about-avatar" />
              <div className="about-avatar-ring" aria-hidden="true" />
            </div>
            <div className="about-identity">
              <h3 className="about-name">Bhavanesh L</h3>
              <p className="about-role-label">Full-Stack & AI/CV Developer</p>
              <div className="about-location-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <span>Chennai, Tamil Nadu, India</span>
              </div>
              <div className="about-status-pill">
                <span className="about-status-dot" aria-hidden="true" />
                Open to Internships
              </div>
            </div>
          </div>

          {/* Bio card */}
          <div className="about-card about-card-bio">
            <span className="about-card-label">BIO</span>
            <p className="about-bio-text">
              I am <strong>Bhavanesh L</strong> — a curious third-year B.Tech IT student building knowledge 
              through code, creative challenges, and experimentation. I build at the intersection of 
              full-stack web, AI/computer vision, and Android mobile systems. Eager to learn, ship, 
              and build products that make a genuine difference.
            </p>
            <div className="about-links-row">
              <a href="https://github.com/Bhavanesh-stack" target="_blank" rel="noopener noreferrer" className="about-link">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                GitHub
              </a>
              <a href="https://linkedin.com/in/bhavanesh-l-swe" target="_blank" rel="noopener noreferrer" className="about-link">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
              <a href="mailto:bhavanesh643@gmail.com" className="about-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bento: Education + Core CS + Skills + Experience */}
        <div className="about-bento-bottom">
          {/* Education */}
          <div className="about-card about-card-edu" id="education">
            <span className="about-card-label">EDUCATION</span>
            <div className="about-edu-item">
              <span className="about-edu-year">2024–28</span>
              <div>
                <p className="about-edu-title">B.Tech Information Technology</p>
                <p className="about-edu-sub">Panimalar Engineering College, Chennai</p>
              </div>
            </div>
            <div className="about-edu-item">
              <span className="about-edu-year">2023–24</span>
              <div>
                <p className="about-edu-title">Higher Secondary — Bio-Maths</p>
                <p className="about-edu-sub">St. Bede's Anglo Indian HSS</p>
              </div>
            </div>
            <div className="about-edu-divider" aria-hidden="true" />
            <span className="about-card-label" style={{ marginTop: '1.4rem' }}>LANGUAGES</span>
            <div className="about-lang-row">
              <span className="about-lang-pill">Tamil</span>
              <span className="about-lang-pill">English</span>
              <span className="about-lang-pill">Hindi</span>
            </div>
          </div>

          {/* Core CS */}
          <div className="about-card about-card-cs">
            <span className="about-card-label">CORE CS</span>
            <ul className="about-cs-list">
              <li>
                <span className="about-cs-icon">▸</span>
                <div>
                  <p className="about-cs-title">Data Structures & Algorithms</p>
                  <p className="about-cs-sub">Complexity Analysis, Trees, Graphs, DP</p>
                </div>
              </li>
              <li>
                <span className="about-cs-icon">▸</span>
                <div>
                  <p className="about-cs-title">Database Management Systems</p>
                  <p className="about-cs-sub">Relational SQL, Indexing, Normalization, NoSQL</p>
                </div>
              </li>
              <li>
                <span className="about-cs-icon">▸</span>
                <div>
                  <p className="about-cs-title">Operating Systems & Networks</p>
                  <p className="about-cs-sub">Processes, Threads, Sockets, TCP/IP</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Skills bars */}
          <div className="about-card about-card-skills">
            <span className="about-card-label">TECH SKILLS</span>
            <div className="about-skills-list">
              {skills.map((s, i) => (
                <div className="about-skill-row" key={i}>
                  <span className="about-skill-name">{s.name}</span>
                  <div className="about-skill-bar">
                    <div
                      className="about-skill-fill"
                      style={{ width: `${s.pct}%` }}
                      aria-label={`${s.name} ${s.pct}%`}
                    />
                  </div>
                  <span className="about-skill-pct">{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience + Certifications */}
          <div className="about-card about-card-exp">
            <span className="about-card-label">EXPERIENCE</span>
            <div className="about-exp-item">
              <p className="about-exp-title">Full Stack Developer Intern Candidate</p>
              <p className="about-exp-sub">Actively seeking SE & Full Stack roles · 2026 – Present</p>
            </div>
            <div className="about-exp-item">
              <p className="about-exp-title">Open Source Contributor</p>
              <p className="about-exp-sub">Web apps, Python automation & CV tools · GitHub · 2024 – Present</p>
            </div>
            <div className="about-exp-item">
              <p className="about-exp-title">Technical Project Lead</p>
              <p className="about-exp-sub">Smart Blood Donor Connect & AI Gesture Controller</p>
            </div>

            <div className="about-edu-divider" style={{ margin: '1.4rem 0 1.2rem' }} aria-hidden="true" />

            <span className="about-card-label">CERTIFICATIONS</span>
            <div className="about-exp-item">
              <p className="about-exp-title">Full Stack Development Program</p>
              <p className="about-exp-sub">6-month · React, Node, Express, MongoDB · 2024–25</p>
            </div>
            <div className="about-exp-item">
              <p className="about-exp-title">Advanced Java & Python</p>
              <p className="about-exp-sub">OOP, Algorithms, Data Science & Backend Systems · 2026</p>
            </div>
            <div className="about-exp-item">
              <p className="about-exp-title">NPTEL — Python Programming</p>
              <p className="about-exp-sub">IIT / NPTEL Certified 4-Week Program · 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
