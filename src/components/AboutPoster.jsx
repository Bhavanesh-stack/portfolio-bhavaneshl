import React, { useEffect, useRef } from 'react';
import profileImg from '../assets/profile.png';
import ScrambledText from './ScrambledText';

export default function AboutPoster() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const barFills = entry.target.querySelectorAll('.b-bar-fill');
            barFills.forEach((bar, index) => {
              const targetWidth = bar.getAttribute('data-target') || '75%';
              bar.style.setProperty('--target-width', targetWidth);
              setTimeout(() => {
                bar.classList.add('animated');
              }, index * 60);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillsData = [
    { name: 'HTML / CSS', width: '92%' },
    { name: 'JAVASCRIPT', width: '80%' },
    { name: 'JAVA', width: '85%' },
    { name: 'PYTHON', width: '82%' },
    { name: 'REACT.JS', width: '78%' },
    { name: 'NODE.JS', width: '75%' },
    { name: 'SQL', width: '78%' },
    { name: 'MONGODB', width: '70%' },
    { name: 'OPENCV', width: '72%' },
    { name: 'MEDIAPIPE', width: '68%' },
    { name: 'ANDROID', width: '74%' },
    { name: 'GIT', width: '85%' }
  ];

  const bioText = 'A curious third-year B.Tech IT student building knowledge through code, creative challenges and experimentation. Eager to learn, share, and build products that make a genuine difference.';

  return (
    <section className="behance-spread-section" id="about" ref={sectionRef} aria-label="About Bhavanesh L">
      {/* Graph paper grid */}
      <div className="spread-graph-paper" aria-hidden="true" />
      <div className="spread-paper-texture" aria-hidden="true" />

      {/* Central notebook spine crease */}
      <div className="notebook-spine-crease" aria-hidden="true" />

      <div className="spread-container">
        <div className="notebook-pages-grid">

          {/* ═════════ LEFT PAGE ═════════ */}
          <div className="notebook-page-left">

            {/* Top-left Contact Meta Strip */}
            <div className="b-contact-meta">
              <a href="mailto:bhavanesh643@gmail.com" className="b-contact-link" aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>bhavanesh643@gmail.com</span>
              </a>

              <a href="https://github.com/Bhavanesh-stack" target="_blank" rel="noopener noreferrer" className="b-contact-link" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <span>github.com/Bhavanesh-stack</span>
              </a>

              <a href="https://linkedin.com/in/bhavanesh-l-swe" target="_blank" rel="noopener noreferrer" className="b-contact-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>linkedin.com/in/bhavanesh-l-swe</span>
              </a>
            </div>

            {/* Photo Stage with User's Portrait */}
            <div className="b-photo-stage">
              <img
                src={profileImg}
                alt="Bhavanesh L — Portrait"
                className="b-portrait-img"
                loading="eager"
              />

              {/* Overlaid Editorial Card: Teal Border */}
              <div className="b-hello-card">
                <p className="b-hello-title">HELLO,</p>
                <p className="b-hello-name">I am <strong>Bhavanesh L</strong></p>
                <p className="b-hello-bio">
                  <ScrambledText
                    text={bioText}
                    radius={90}
                    duration={1.0}
                    speed={0.5}
                    scrambleChars=".:"
                    trigger="inview"
                  />
                </p>
              </div>
            </div>

          </div>

          {/* ═════════ RIGHT PAGE (3 COLUMNS) ═════════ */}
          <div className="notebook-page-right">

            {/* Column 1: EDUCATION, LANGUAGES, CORE CS */}
            <div className="b-col">
              <div>
                <h2 className="b-heading">EDUCATION</h2>
                <div className="b-item">
                  <h3 className="b-item-title">Bachelor of Technology</h3>
                  <p className="b-item-desc">Information Technology Engineering</p>
                  <p className="b-item-sub">Panimalar Engineering College, Chennai, 2024 – '28</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Higher Secondary Education</h3>
                  <p className="b-item-desc">Bio-Maths Stream</p>
                  <p className="b-item-sub">St. Bede's Anglo Indian Higher Secondary School, 2023 – 2024</p>
                </div>
              </div>

              <div>
                <h2 className="b-heading">LANGUAGES</h2>
                <p className="b-tag-row">TAMIL &nbsp;|&nbsp; ENGLISH &nbsp;|&nbsp; HINDI</p>
              </div>

              <div>
                <h2 className="b-heading">CORE CS</h2>
                <div className="b-item">
                  <h3 className="b-item-title">Data Structures &amp; Algorithms</h3>
                  <p className="b-item-sub">Complexity Analysis, Trees, Graphs, DP</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Database Management Systems</h3>
                  <p className="b-item-sub">Relational SQL, Indexing, Normalization, NoSQL</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Operating Systems &amp; Networks</h3>
                  <p className="b-item-sub">Processes, Threads, Sockets, TCP/IP</p>
                </div>
              </div>
            </div>

            {/* Column 2: SKILLS WITH BARS + INTERESTS */}
            <div className="b-col">
              <div>
                <h2 className="b-heading">SKILLS</h2>
                <div className="b-skills-table">
                  {skillsData.map((skill, i) => (
                    <div className="b-skill-row" key={i}>
                      <span className="b-skill-label">{skill.name}</span>
                      <div className="b-bar-slot">
                        <div
                          className="b-bar-fill"
                          data-target={skill.width}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: '2.8rem' }}>
                  <h2 className="b-heading">INTERESTS</h2>
                  <p className="b-interest-text">
                    Full-Stack Web Development | Computer Vision &amp; AI | Android Systems | Problem Solving | Open Source | UI Architecture
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: EXPERIENCE, CERTIFICATIONS */}
            <div className="b-col">
              <div>
                <h2 className="b-heading">EXPERIENCE</h2>
                <div className="b-item">
                  <h3 className="b-item-title">Full Stack Developer Intern Candidate</h3>
                  <p className="b-item-desc">Actively seeking Software Engineering &amp; Full Stack roles</p>
                  <p className="b-item-sub">2026 – Present</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Open Source Contributor</h3>
                  <p className="b-item-desc">Web apps, Python automation &amp; CV tools</p>
                  <p className="b-item-sub">GitHub | 2024 – Present</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Technical Project Lead</h3>
                  <p className="b-item-desc">Smart Blood Donor Connect &amp; AI Gesture Controller</p>
                  <p className="b-item-sub">College &amp; Hackathon Projects</p>
                </div>
              </div>

              <div>
                <h2 className="b-heading">CERTIFICATIONS</h2>
                <div className="b-item">
                  <h3 className="b-item-title">Full Stack Development Program</h3>
                  <p className="b-item-desc">6-month immersion · React, Node, Express, MongoDB</p>
                  <p className="b-item-sub">2024 – 2025</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">Advanced Java &amp; Python</h3>
                  <p className="b-item-desc">OOP, Algorithms, Data Science &amp; Backend Systems</p>
                  <p className="b-item-sub">2026</p>
                </div>
                <div className="b-item">
                  <h3 className="b-item-title">NPTEL — Python Programming</h3>
                  <p className="b-item-desc">IIT / NPTEL Certified 4-Week Program</p>
                  <p className="b-item-sub">2026</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
