import React, { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const canvasRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  const roles = [
    'Full-Stack Developer',
    'AI & Computer Vision Builder',
    'Android App Developer',
    'Systems & Creative Technologist',
  ];

  /* ── Canvas dot-grid background ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener('mousemove', onMouseMove);

    const GAP = 36;
    const RADIUS = 120;
    const BASE_SIZE = 1.2;
    const ACCENT = '#3ef8bd';

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / GAP) + 1;
      const rows = Math.ceil(canvas.height / GAP) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * GAP;
          const y = r * GAP;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / RADIUS);

          const size = BASE_SIZE + proximity * 3.5;
          const alpha = 0.12 + proximity * 0.6;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          if (proximity > 0.05) {
            ctx.fillStyle = ACCENT;
            ctx.globalAlpha = alpha;
          } else {
            ctx.fillStyle = '#94a3b8';
            ctx.globalAlpha = 0.18;
          }
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  /* ── Typewriter ── */
  useEffect(() => {
    const full = roles[roleIndex];
    const speed = deleting ? 22 : 52;
    const timer = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < full.length) {
          setDisplayed(full.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 2200);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(full.slice(0, displayed.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((p) => (p + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIndex]);

  const scrollToAbout = (e) => {
    e.preventDefault();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      {/* Interactive dot-grid canvas */}
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      {/* Gradient vignette */}
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-content">
        {/* Status pill */}
        <div className="hero-pill">
          <span className="hero-pill-dot" aria-hidden="true" />
          <span className="hero-pill-ping" aria-hidden="true" />
          OPEN TO INTERNSHIPS
        </div>

        {/* Name */}
        <h1 className="hero-name">
          <span className="hero-name-first">Bhavanesh</span>
          <span className="hero-name-dot">.</span>
          <span className="hero-name-last">L</span>
        </h1>

        {/* Typewriter role */}
        <div className="hero-role-wrap">
          <span className="hero-role-prefix">// </span>
          <span className="hero-role-text">{displayed}</span>
          <span className="hero-cursor" aria-hidden="true">|</span>
        </div>

        {/* Tagline */}
        <p className="hero-tagline">
          B.Tech IT student from Chennai building products at the intersection of
          <span className="hero-accent"> full-stack</span>,
          <span className="hero-accent"> AI/CV</span>, and
          <span className="hero-accent"> mobile systems</span>.
        </p>

        {/* CTA row */}
        <div className="hero-actions">
          <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="hero-btn-primary">
            View Projects
          </a>
          <a href="mailto:bhavanesh643@gmail.com" className="hero-btn-ghost">
            Get In Touch
          </a>
        </div>

        {/* Stat strip */}
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-num">6+</span>
            <span className="hero-stat-label">Projects</span>
          </div>
          <div className="hero-stat-sep" aria-hidden="true" />
          <div className="hero-stat">
            <span className="hero-stat-num">3+</span>
            <span className="hero-stat-label">Years Coding</span>
          </div>
          <div className="hero-stat-sep" aria-hidden="true" />
          <div className="hero-stat">
            <span className="hero-stat-num">10+</span>
            <span className="hero-stat-label">Technologies</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#about" onClick={scrollToAbout} className="hero-scroll-cue" aria-label="Scroll to about">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
