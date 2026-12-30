import React, { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STACK_GROUPS, CERTIFICATIONS } from '../data/projects';

export default function StackSection() {
  const [query, setQuery] = useState('');
  const reduced = useReducedMotion();

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STACK_GROUPS;
    return STACK_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.toLowerCase().includes(q) ||
          group.category.toLowerCase().includes(q)
      ),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <section
      id="stack"
      aria-label="Stack and Certifications"
      className="bg-[#0E0F12] border-t border-white/8 py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span
              className="font-pixel text-xs tracking-[0.2em] uppercase block mb-3"
              style={{ color: 'var(--hero-accent)' }}
            >
              // 02. STACK
            </span>
            <h2 className="section-mixed-heading text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              <i>T</i>ools &amp; technologi<u>e</u>s
            </h2>
          </div>

          {/* Searchable skill filter */}
          <div className="relative w-full sm:w-72">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. Python, Figma)..."
              aria-label="Search skills"
              className="w-full rounded-full bg-[#15171C] border border-white/12 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[var(--hero-accent)] focus:outline-none transition-colors"
            />
          </div>
        </motion.div>

        {/* Skill groups */}
        {filteredGroups.length === 0 ? (
          <div className="rounded-2xl bg-[#15171C] border border-white/10 p-8 text-center text-slate-400 text-sm">
            No skills matched &ldquo;{query}&rdquo;.{' '}
            <button
              type="button"
              onClick={() => setQuery('')}
              className="underline ml-1"
              style={{ color: 'var(--hero-accent)' }}
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#15171C] border border-white/10 p-5 sm:p-6 flex flex-col gap-4"
              >
                <h3
                  className="font-pixel text-xs tracking-wider uppercase"
                  style={{ color: 'var(--hero-accent)' }}
                >
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={
                        reduced
                          ? undefined
                          : {
                              rotate: [0, -6, 6, -3, 3, 0],
                              scale: 1.07,
                              transition: { duration: 0.38, ease: 'easeInOut' },
                            }
                      }
                      className="font-mono-code text-xs px-3 py-1.5 rounded-lg bg-[#0E0F12] border border-white/10 text-slate-200 hover:border-[var(--hero-accent)]/50 hover:text-white cursor-default transition-colors"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="font-pixel text-xs tracking-[0.18em] uppercase text-slate-400 mb-5">
            Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={
                  reduced
                    ? undefined
                    : {
                        y: -3,
                        transition: { duration: 0.2 },
                      }
                }
                className="rounded-2xl bg-[#15171C] border border-white/10 p-5 sm:p-6 flex items-start justify-between gap-4 hover:border-[var(--hero-accent)]/40 transition-colors"
              >
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-slate-400 mt-1">{cert.detail}</p>
                </div>
                <span
                  className="font-mono-code text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 shrink-0"
                  style={{ color: 'var(--hero-accent)' }}
                >
                  {cert.period}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
