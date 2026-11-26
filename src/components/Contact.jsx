import React, { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bhavanesh643@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* fallback: select text */
    }
  };

  const links = [
    {
      label: 'GitHub',
      handle: 'Bhavanesh-stack',
      href: 'https://github.com/Bhavanesh-stack',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      handle: 'bhavanesh-l-swe',
      href: 'https://linkedin.com/in/bhavanesh-l-swe',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
    },
    {
      label: 'Email',
      handle: 'bhavanesh643@gmail.com',
      href: 'mailto:bhavanesh643@gmail.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="contact-section" id="contact" aria-label="Contact Bhavanesh L">
      <div className="section-container">
        {/* Big CTA card */}
        <div className="contact-cta-card">
          <div className="contact-cta-glow" aria-hidden="true" />
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="contact-heading">
            Let's build something<br />
            <em>remarkable.</em>
          </h2>
          <p className="contact-subtext">
            Currently seeking Software Development Internships and engineering collaborations.
            I am available for remote, hybrid, or on-site roles in Chennai and beyond.
          </p>

          {/* Email copy row */}
          <div className="contact-email-row">
            <span className="contact-email-addr">bhavanesh643@gmail.com</span>
            <button
              onClick={copyEmail}
              className={`contact-copy-btn ${copied ? 'copied' : ''}`}
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                  </svg>
                  Copy Email
                </>
              )}
            </button>
          </div>

          {/* Social links */}
          <div className="contact-links-row">
            {links.map((l, i) => (
              <a
                key={i}
                href={l.href}
                target={l.href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="contact-social-link"
              >
                {l.icon}
                <span>{l.label}</span>
                <span className="contact-social-handle">{l.handle}</span>
              </a>
            ))}
          </div>

          {/* Resume download */}
          <a href="/resume.pdf" download className="contact-resume-btn">
            Download Resume PDF ↓
          </a>
        </div>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-inner">
            <span className="footer-brand">BL</span>
            <p className="footer-note">Bhavanesh L · B.Tech IT · Chennai · Open to Internships</p>
            <p className="footer-copy">© 2026 Bhavanesh L. Engineered with React & Vite.</p>
          </div>
        </footer>
      </div>

      {/* Toast */}
      <div className={`copy-toast ${copied ? 'show' : ''}`} role="status" aria-live="polite">
        ✓ Email copied to clipboard!
      </div>
    </section>
  );
}
