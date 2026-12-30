import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import refBg from '../assets/ref-bg.jpg';
import fishA from '../assets/fish-a.webp';
import fishB from '../assets/fish-b.webp';
import fishD from '../assets/fish-d.webp';
import fishF from '../assets/fish-f.webp';

const FISH_LIST = [
  { src: fishA, x: 19.98, y: 9.65, w: 8.14, mx: 8, my: 12, mw: 27, delay: 0.0, dur: 5.0, depth: 'mid' },
  { src: fishB, x: 7.94, y: 38.99, w: 8.94, mx: -3, my: 33, mw: 27, delay: 0.9, dur: 6.0, depth: 'mid' },
  { src: fishF, x: 8.9, y: 60.05, w: 13.98, mx: 2, my: 50, mw: 30, delay: 1.8, dur: 7.0, depth: 'fg' },
  { src: fishD, x: 67.72, y: 31.05, w: 7.75, mx: 68, my: 23, mw: 25, delay: 2.7, dur: 5.0, depth: 'mid' },
  { src: fishB, x: 82.85, y: 44.5, w: 8.94, mx: 70, my: 40, mw: 29, delay: 3.6, dur: 6.0, depth: 'fg' },
  { src: fishF, x: 74.52, y: 62.77, w: 11.27, mx: 66, my: 53, mw: 30, delay: 4.5, dur: 7.0, depth: 'fg' },
  { src: fishA, x: 85.79, y: 16.51, w: 6.57, mx: 70, my: 9, mw: 19, delay: 1.4, dur: 5.2, depth: 'bg' },
  { src: fishD, x: 44.04, y: 44.02, w: 4.93, mx: 40, my: 41, mw: 16, delay: 2.1, dur: 6.2, depth: 'bg' },
];

export default function Hero() {
  const reduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 20 });

  const fgX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const midX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);
  const bgX = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-2, 2]);

  const parallaxFor = (depth) => {
    if (reduced) return undefined;
    if (depth === 'fg') return { x: fgX, y: fgY };
    if (depth === 'mid') return { x: midX, y: midY };
    return { x: bgX, y: bgY };
  };

  useEffect(() => {
    if (reduced) return;
    const handleMove = (e) => {
      if (window.innerWidth < 768) return;
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY, reduced]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" aria-label="Hero" className="ref-hero select-none">
      <div className="ref-stage">
        {/* Exact reference meadow + pixel mosaic edge background */}
        <img
          src={refBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full block object-cover"
        />

        {/* Soft subtle radial vignette behind center headline for contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 36% at 50% 70%, rgba(14, 15, 18, 0.34) 0%, rgba(14, 15, 18, 0.12) 55%, transparent 100%)',
          }}
        />

        {/* Smooth bottom transition into dark #0E0F12 inner canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(14, 15, 18, 0.72) 82%, #0E0F12 100%)',
          }}
        />

        {/* Exact 4-point sparkle crosshair */}
        <motion.svg
          viewBox="0 0 380 156"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
          className="ref-spark pointer-events-none"
          style={reduced ? undefined : { x: midX, y: midY }}
          animate={reduced ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.94, 1.02, 0.94] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M0 78H135M245 78H380M190 0C190 45 212 78 245 78C212 78 190 111 190 156C190 111 168 78 135 78C168 78 190 45 190 0Z" />
        </motion.svg>

        {/* Exact floating pink fuzzy fish cutouts with continuous float + parallax + hover jiggle */}
        {FISH_LIST.map((f, idx) => (
          <motion.div
            key={idx}
            className="ref-fish cursor-pointer"
            style={{
              '--x': f.x,
              '--y': f.y,
              '--w': f.w,
              '--mx': f.mx,
              '--my': f.my,
              '--mw': f.mw,
              ...parallaxFor(f.depth),
            }}
            animate={
              reduced
                ? undefined
                : {
                    x: ['0%', '6%', '0%'],
                    y: ['0%', '-14%', '0%'],
                    rotate: [0, -3, 0],
                  }
            }
            transition={{
              duration: f.dur,
              delay: -f.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={
              reduced
                ? undefined
                : {
                    rotate: [0, -8, 8, -4, 4, 0],
                    scale: 1.1,
                    transition: { duration: 0.42, ease: 'easeInOut' },
                  }
            }
          >
            <img
              src={f.src}
              alt=""
              aria-hidden="true"
              className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(14,15,18,0.28)]"
              draggable={false}
            />
          </motion.div>
        ))}

        {/* Exact circular ↗ arrow cue with pulse + hover micro-label */}
        <motion.a
          href="#projects"
          onClick={scrollToProjects}
          aria-label="Enter projects"
          className="ref-arrow group flex items-center gap-2 z-20"
          animate={reduced ? undefined : { y: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={
            reduced
              ? undefined
              : {
                  rotate: [0, -6, 6, -3, 3, 0],
                  scale: 1.12,
                  transition: { duration: 0.4 },
                }
          }
        >
          <svg
            viewBox="0 0 94 94"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="w-full h-full shrink-0 transition-transform duration-200 group-hover:rotate-45"
          >
            <circle cx="47" cy="47" r="45" />
            <path d="M28 66L66 28M36 27H67V58" />
          </svg>
          <span
            className="font-pixel text-[11px] tracking-widest uppercase opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-2 py-0.5 rounded bg-black/45 backdrop-blur-sm whitespace-nowrap"
            style={{ color: 'var(--hero-accent)' }}
          >
            projects
          </span>
        </motion.a>

        {/* Stacked Mixed-Font Centerpiece (controlled via --hero-accent) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="ref-lockup z-20 text-center"
        >
          <h1 className="hero-accent-text leading-[0.88] tracking-tight flex flex-col items-center">
            <span className="flex items-baseline justify-center">
              <span className="font-serif-italic text-[4.2rem] sm:text-[5.5rem] lg:text-[6.8rem] pr-1">
                b
              </span>
              <span className="font-pixel text-[2.2rem] sm:text-[3.2rem] lg:text-[4.1rem]">
                hava
              </span>
              <span className="font-sans-grotesk text-[2.4rem] sm:text-[3.5rem] lg:text-[4.4rem] font-semibold">
                nesh
              </span>
            </span>

            <span className="flex items-baseline justify-center -mt-2 sm:-mt-3">
              <span className="font-serif-italic text-[3.8rem] sm:text-[5.1rem] lg:text-[6.3rem] pr-1">
                bu
              </span>
              <span className="font-pixel text-[2rem] sm:text-[3rem] lg:text-[3.8rem]">
                ilds
              </span>
              <span className="font-sans-grotesk text-[2.2rem] sm:text-[3.2rem] lg:text-[4.1rem] font-semibold pl-2.5">
                things
              </span>
            </span>

            <span className="flex items-baseline justify-center -mt-1 sm:-mt-2">
              <span className="font-sans-grotesk text-[2rem] sm:text-[3rem] lg:text-[3.8rem] font-medium pr-2.5">
                for
              </span>
              <span className="font-serif-italic text-[3.6rem] sm:text-[4.9rem] lg:text-[6rem] pr-2">
                the
              </span>
              <span className="font-pixel text-[2rem] sm:text-[3rem] lg:text-[3.8rem]">
                web
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Bottom @2026 marker */}
        <p className="ref-year font-sans-grotesk font-semibold tracking-[0.14em] z-20">
          @2026
        </p>
      </div>
    </section>
  );
}
