import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('home');
      const heroHeight = heroEl ? heroEl.offsetHeight : 600;
      setPastHero(window.scrollY > heroHeight * 0.65);

      const offset = window.scrollY + 140;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          setActive(item.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [mobileOpen]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header ref={navRef} className="fixed top-0 inset-x-0 z-50 flex flex-col items-center px-4 pt-3.5 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-2xl rounded-full px-3 py-1.5 flex items-center justify-between transition-all duration-300 border ${
          pastHero
            ? 'bg-[#0E0F12]/92 border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'bg-[#0E0F12]/45 border-white/20 shadow-[0_8px_28px_rgba(0,0,0,0.22)] backdrop-blur-md'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="flex items-center gap-2 px-2.5 py-1 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Bhavanesh L — Home"
        >
          <img src="/logo.svg" alt="" className="w-5 h-5" aria-hidden="true" />
          <span className="font-pixel text-xs tracking-wider" style={{ color: 'var(--hero-accent)' }}>
            BL
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden sm:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-slate-200/85 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-active"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/12 border border-white/15 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Quick GitHub link on desktop + mobile toggle */}
        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/Bhavanesh-stack"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0E0F12] transition-transform hover:scale-95"
            style={{ backgroundColor: 'var(--hero-accent)' }}
          >
            GitHub ↗
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span
              className={`w-4 h-0.5 bg-white rounded transition-transform duration-200 ${
                mobileOpen ? 'translate-y-1 rotate-45' : ''
              }`}
            />
            <span
              className={`w-4 h-0.5 bg-white rounded transition-transform duration-200 ${
                mobileOpen ? '-translate-y-1 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="sm:hidden pointer-events-auto mt-2 w-full max-w-2xl rounded-2xl bg-[#121419]/95 backdrop-blur-xl border border-white/12 p-2.5 flex flex-col gap-1 shadow-2xl"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active === item.id
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
