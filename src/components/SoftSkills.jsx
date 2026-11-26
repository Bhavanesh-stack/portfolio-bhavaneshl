import React from 'react';

export default function SoftSkills() {
  const techStack = [
    'React', 'Node.js', 'Python', 'Java', 'JavaScript', 'TypeScript',
    'OpenCV', 'MediaPipe', 'Android', 'MongoDB', 'SQL', 'PostgreSQL',
    'Express.js', 'REST APIs', 'Git', 'Linux', 'Figma', 'Vite',
    'Hugging Face', 'Leaflet.js', 'Tailwind CSS', 'HTML5', 'CSS3',
  ];

  const softSkills = [
    { icon: '🤝', title: 'Team Collaboration', desc: 'Thrive in cross-functional teams with clear communication.' },
    { icon: '🧩', title: 'Problem Solving', desc: 'Break complex challenges into structured, testable solutions.' },
    { icon: '⏱', title: 'Time Management', desc: 'Deliver consistently under tight deadlines and shifting priorities.' },
    { icon: '🔍', title: 'Attention to Detail', desc: 'Precision in code quality, design fidelity, and edge cases.' },
    { icon: '📚', title: 'Self-Directed Learning', desc: 'Rapidly acquire and apply new technologies independently.' },
    { icon: '💡', title: 'Critical Thinking', desc: 'Evaluate trade-offs and pick the right tool for the job.' },
  ];

  const doubled = [...techStack, ...techStack];

  return (
    <section className="skills-section" id="skills" aria-label="Skills and Philosophy">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Toolkit & Mindset</span>
          <h2 className="section-title">Skills & Philosophy</h2>
        </div>

        {/* Infinite marquee */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {doubled.map((tech, i) => (
              <span className="marquee-item" key={i}>
                {tech}
                <span className="marquee-sep">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Soft skills bento */}
        <div className="softskills-grid">
          {softSkills.map((s, i) => (
            <div className="ss-card" key={i}>
              <span className="ss-icon" aria-hidden="true">{s.icon}</span>
              <h3 className="ss-title">{s.title}</h3>
              <p className="ss-desc">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Philosophy quote */}
        <div className="skills-quote-wrap">
          <blockquote className="skills-quote">
            <span className="skills-quote-mark" aria-hidden="true">"</span>
            The best code is written by someone who cares — about the problem, the user, and the craft.
            <span className="skills-quote-mark" aria-hidden="true">"</span>
          </blockquote>
          <p className="skills-quote-attr">— Working philosophy</p>
        </div>
      </div>
    </section>
  );
}
