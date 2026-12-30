import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/projects';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer className="bg-[#0E0F12] border-t border-white/10 py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-white">
            Designed &amp; built by Bhavanesh L · © 2026
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={copyEmail}
            animate={
              copied && !reduced
                ? { rotate: [0, -6, 6, -3, 3, 0], scale: [1, 1.07, 1] }
                : undefined
            }
            whileHover={
              reduced
                ? undefined
                : { rotate: [0, -4, 4, 0], scale: 1.04, transition: { duration: 0.3 } }
            }
            className="px-4 py-2 rounded-full text-xs font-semibold text-[#0E0F12] cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--hero-accent)' }}
          >
            {copied ? '✓ Copied!' : `Copy Email (${PROFILE.email})`}
          </motion.button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full text-xs font-medium bg-white/6 hover:bg-white/12 text-slate-200 border border-white/10 transition-colors"
          >
            GitHub ↗
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full text-xs font-medium bg-white/6 hover:bg-white/12 text-slate-200 border border-white/10 transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      {/* Floating Copied Toast */}
      {copied && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#15171C] border border-[var(--hero-accent)]/60 text-xs font-mono-code shadow-2xl"
          style={{ color: 'var(--hero-accent)' }}
        >
          ✓ Copied {PROFILE.email}
        </motion.div>
      )}
    </footer>
  );
}
