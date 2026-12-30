import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROJECTS } from '../data/projects';

function ProjectCard({ project, index }) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        reduced
          ? undefined
          : {
              y: -6,
              rotate: [0, -0.7, 0.7, -0.35, 0],
              transition: { duration: 0.38, ease: 'easeInOut' },
            }
      }
      className="group relative rounded-2xl bg-[#15171C] border border-white/10 p-5 sm:p-6 flex flex-col gap-4 transition-colors duration-300 hover:border-[var(--hero-accent)]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,216,0,0.18)]"
    >
      {/* Top row: number + subtitle */}
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-pixel text-xs tracking-widest"
          style={{ color: 'var(--hero-accent)' }}
        >
          {project.num}
        </span>
        <span className="font-mono-code text-[11px] text-slate-400 text-right">
          {project.subtitle}
        </span>
      </div>

      {/* 5-second looping GIF / video preview placeholder */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0E0F12] border border-dashed border-white/15 flex flex-col items-center justify-center p-4 text-center group-hover:border-[var(--hero-accent)]/35 transition-colors">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center mb-2 border border-white/10 bg-white/5"
          style={{ color: 'var(--hero-accent)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        </div>
        <span className="font-pixel text-[10px] tracking-wider uppercase text-slate-300">
          5s Loop Preview
        </span>
        <span className="text-[11px] text-slate-500 mt-1 max-w-[260px]">
          {project.previewHint}
        </span>
      </div>

      {/* Title & Description */}
      <div className="flex-1">
        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[var(--hero-accent)] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-slate-300/90 leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Tech tags with hover jiggle */}
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <motion.span
            key={tag}
            whileHover={
              reduced
                ? undefined
                : {
                    rotate: [0, -6, 6, -3, 3, 0],
                    scale: 1.05,
                    transition: { duration: 0.35 },
                  }
            }
            className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-[var(--hero-accent)]/40 hover:text-white cursor-default"
          >
            {tag}
          </motion.span>
        ))}
      </div>

      {/* Actions: GitHub + Optional Live Demo */}
      <div className="pt-2 border-t border-white/8 flex items-center gap-2.5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/8 hover:bg-white/15 text-white border border-white/10 transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          GitHub ↗
        </a>

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#0E0F12] transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--hero-accent)' }}
          >
            Live Demo ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const reduced = useReducedMotion();

  return (
    <section id="projects" aria-label="Featured Projects" className="bg-[#0E0F12] py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span
            className="font-pixel text-xs tracking-[0.2em] uppercase block mb-3"
            style={{ color: 'var(--hero-accent)' }}
          >
            // 01. PROJECTS
          </span>
          <h2 className="section-mixed-heading text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            <i>T</i>hings I&apos;ve buil<u>t</u>
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
            Web apps, desktop utilities, computer vision experiments, and developer tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
