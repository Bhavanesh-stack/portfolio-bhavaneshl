import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setStatus('');

    // Simulate async submission
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus('✓ Thank you! Your message has been received. I will respond promptly.');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 6000);
    }, 1200);
  };

  return (
    <section className="contact-section" id="contact" aria-label="Contact Bhavanesh L">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="contact-heading">Let's build something <em>together.</em></h2>
            <p className="contact-intro">
              Open to Software Development Internships, full-stack engineering opportunities, 
              and technical collaborations. Let's discuss your next breakthrough project.
            </p>

            <div className="contact-channels">
              <a href="mailto:bhavanesh643@gmail.com" className="channel-link">
                <span className="channel-label">Email</span>
                <span className="channel-value">bhavanesh643@gmail.com</span>
              </a>
              <a href="https://github.com/Bhavanesh-stack" target="_blank" rel="noopener noreferrer" className="channel-link">
                <span className="channel-label">GitHub</span>
                <span className="channel-value">github.com/Bhavanesh-stack</span>
              </a>
              <a href="https://linkedin.com/in/bhavanesh-l-swe" target="_blank" rel="noopener noreferrer" className="channel-link">
                <span className="channel-label">LinkedIn</span>
                <span className="channel-value">linkedin.com/in/bhavanesh-l-swe</span>
              </a>
            </div>
          </div>

          <div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="c-name" className="form-label">Name</label>
                <input
                  type="text"
                  id="c-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-email" className="form-label">Email</label>
                <input
                  type="email"
                  id="c-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-message" className="form-label">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or opportunity…"
                  className="form-control textarea"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="form-submit-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending…' : 'Send Message →'}
              </button>

              {status && <p className="form-feedback" role="status">{status}</p>}
            </form>
          </div>
        </div>

        <footer className="site-footer">
          <div className="footer-content">
            <div>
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
