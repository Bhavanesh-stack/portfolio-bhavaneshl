import React from 'react';

export default function SoftSkills() {
  const softSkills = [
    'Team Collaboration',
    'Problem Solving',
    'Time Management',
    'Critical Thinking',
    'Adaptability',
    'Attention to Detail',
    'Self-Directed Learning'
  ];

  return (
    <section className="softskills-section" id="skills" aria-label="Working Style & Philosophy">
      <div className="container">
        <div className="softskills-grid">
          <div>
            <blockquote className="soft-quote-text">
              "The best code is written by someone who <em>cares</em> — about the problem, the user, and the craft."
            </blockquote>
          </div>

          <div>
            <h3 className="soft-label">Working Style &amp; Attributes</h3>
            <div className="soft-tags-cloud">
              {softSkills.map((skill, index) => (
                <span className="soft-pill" key={index}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
