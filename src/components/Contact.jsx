import React, { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('bhavanesh643@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const channels = [
    {
      label: 'Email',
      value: 'bhavanesh643@gmail.com',
      desc: 'Fastest way to reach me for opportunities, questions, or collaborations.',
      href: 'mailto:bhavanesh643@gmail.com',
      action: 'Send Email ↗'
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/bhavanesh-l-swe',
      desc: 'Connect with me professionally, view recommendations, and send a message.',
      href: 'https://linkedin.com/in/bhavanesh-l-swe',
      action: 'Connect ↗'
    },
    {
      label: 'GitHub',
      value: 'github.com/Bhavanesh-stack',
      desc: 'Browse open-source projects, repositories, and technical contributions.',
      href: 'https://github.com/Bhavanesh-stack',
      action: 'View GitHub ↗'
    },
    {
      label: 'Location & Availability',
      value: 'Chennai, Tamil Nadu, India',
      desc: 'Available for Software Development Internships and remote/hybrid roles.',
      href: 'mailto:bhavanesh643@gmail.com?subject=Software%20Development%20Internship%20Opportunity',
      action: 'Discuss Role ↗'
    }
  ];

  return (
    <section className="contact-section" id="contact" aria-label="Contact Bhavanesh L">
      <div className="container">
        <div className="contact-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="contact-heading">Let's build something <em>together.</em></h2>
          <p className="contact-intro">
            Currently seeking Software Development Internships and engineering collaborations.
            Feel free to reach out directly through any of the channels below.
          </p>
        </div>

        {/* Direct Contact Cards Grid */}
        <div className="contact-cards-grid">
          {channels.map((ch, idx) => (
            <a 
              key={idx} 
              href={ch.href} 
              target={ch.href.startsWith('mailto:') ? '_self' : '_blank'} 
              rel="noopener noreferrer" 
              className="contact-card"
            >
              <div className="cc-header">
                <span className="cc-label">{ch.label}</span>
                <span className="cc-action">{ch.action}</span>
              </div>
              <p className="cc-value">{ch.value}</p>
              <p className="cc-desc">{ch.desc}</p>
            </a>
          ))}
        </div>

        {/* Quick Email Copy Banner */}
        <div className="contact-banner">
          <div className="cb-text">
            <span className="cb-eyebrow">Direct Inbox</span>
            <p className="cb-email">bhavanesh643@gmail.com</p>
          </div>
          <div className="cb-actions">
            <button onClick={copyEmail} className="cb-copy-btn" aria-label="Copy email address">
              {copied ? '✓ Copied to Clipboard!' : 'Copy Email Address'}
            </button>
            <a href="mailto:bhavanesh643@gmail.com" className="cb-mailto-btn">
              Open Mail Client →
            </a>
          </div>
        </div>

        <footer className="site-footer">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="footer-logo">BL</span>
              <p className="footer-note">Open to Software Development Internships</p>
            </div>
            <p className="footer-copy">© 2026 Bhavanesh L. Engineered with React &amp; Vite.</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
