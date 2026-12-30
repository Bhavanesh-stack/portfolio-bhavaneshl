import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/projects';

export default function AboutSection() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="about"
      aria-label="About Bhavanesh L"
      className="bg-[#0E0F12] border-t border-white/8 py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span
            className="font-pixel text-xs tracking-[0.2em] uppercase block mb-3"
            style={{ color: 'var(--hero-accent)' }}
          >
            // 03. ABOUT
          </span>
          <h2 className="section-mixed-heading text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            <i>B</i>havanes<u>h</u> L
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bio Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#15171C] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/8">
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                animate={
                  copied && !reduced
                    ? { rotate: [0, -5, 5, -3, 3, 0], scale: [1, 1.06, 1] }
                    : undefined
                }
                whileHover={
                  reduced
                    ? undefined
                    : { rotate: [0, -4, 4, 0], scale: 1.03, transition: { duration: 0.3 } }
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#0E0F12] cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--hero-accent)' }}
              >
                {copied ? '✓ Copied!' : `Copy Email · ${PROFILE.email}`}
              </motion.button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white/6 hover:bg-white/12 text-white border border-white/10 transition-colors"
              >
                GitHub ↗
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white/6 hover:bg-white/12 text-white border border-white/10 transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Education & Location Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#15171C] border border-white/10 p-6 sm:p-8 flex flex-col gap-6">
            <div>
              <span
                className="font-pixel text-[11px] tracking-widest uppercase block mb-2"
                style={{ color: 'var(--hero-accent)' }}
              >
                Location
              </span>
              <p className="text-base font-medium text-white">{PROFILE.location}</p>
            </div>

            <div className="border-t border-white/8 pt-5">
              <span
                className="font-pixel text-[11px] tracking-widest uppercase block mb-2"
                style={{ color: 'var(--hero-accent)' }}
              >
                Education
              </span>
              <p className="text-base font-semibold text-white">
                {PROFILE.education.degree}
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {PROFILE.education.college}
              </p>
              <span className="inline-block mt-2 font-mono-code text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                {PROFILE.education.years}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
