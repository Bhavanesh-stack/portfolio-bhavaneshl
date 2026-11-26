/**
 * ScrambledText — React Bits compatible implementation
 * Uses gsap for scramble animation on hover / trigger.
 *
 * Props (matches reactbits.dev/c/text-animations/scrambled-text):
 *   text          : string   – text to display
 *   radius        : number   – character scramble radius in px (unused, kept for API compat)
 *   duration      : number   – animation duration in seconds
 *   speed         : number   – scramble tick speed (0–1 range; smaller = faster refresh)
 *   scrambleChars : string   – character set for scramble
 *   className     : string   – extra class names
 *   trigger       : 'hover' | 'inview' | 'always'  (default: 'hover')
 */
import React, { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

const DEFAULTS = {
  radius: 90,
  duration: 1.0,
  speed: 0.5,
  scrambleChars: '.:'
};

export default function ScrambledText({
  text = '',
  radius = DEFAULTS.radius,
  duration = DEFAULTS.duration,
  speed = DEFAULTS.speed,
  scrambleChars = DEFAULTS.scrambleChars,
  className = '',
  trigger = 'hover',
  style = {}
}) {
  const elRef = useRef(null);
  const tweenRef = useRef(null);

  const scramble = useCallback(() => {
    if (!elRef.current || !text) return;
    // kill any in-flight tween
    if (tweenRef.current) tweenRef.current.kill();

    const el = elRef.current;
    // We animate a progress object so we can interpolate scrambled characters
    const chars = scrambleChars || '.:';
    const len = text.length;
    let frame = { p: 0 };

    tweenRef.current = gsap.to(frame, {
      p: 1,
      duration,
      ease: 'none',
      onUpdate() {
        const revealCount = Math.round(frame.p * len);
        let result = '';
        for (let i = 0; i < len; i++) {
          if (text[i] === ' ') {
            result += ' ';
          } else if (i < revealCount) {
            result += text[i];
          } else {
            // pick a scramble char based on time + position for variety
            const ci = Math.floor(Math.random() * chars.length);
            result += chars[ci];
          }
        }
        el.textContent = result;
      },
      onComplete() {
        el.textContent = text;
      }
    });
  }, [text, duration, scrambleChars]);

  // Always trigger on mount (for inview / always modes) or on hover
  useEffect(() => {
    if (!elRef.current) return;
    // Set initial text
    if (elRef.current) elRef.current.textContent = text;

    if (trigger === 'always') {
      // Loop
      const loop = () => {
        scramble();
        // reschedule after duration + small gap
        setTimeout(loop, (duration + 1.5) * 1000);
      };
      const t = setTimeout(loop, 300);
      return () => clearTimeout(t);
    }

    if (trigger === 'inview') {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            scramble();
            obs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      obs.observe(elRef.current);
      return () => obs.disconnect();
    }
    // hover — handled via onMouseEnter on the span
  }, [trigger, scramble, text, duration]);

  const handleMouseEnter = useCallback(() => {
    if (trigger === 'hover') scramble();
  }, [trigger, scramble]);

  return (
    <span
      ref={elRef}
      className={className}
      style={{ display: 'inline', cursor: trigger === 'hover' ? 'default' : undefined, ...style }}
      onMouseEnter={handleMouseEnter}
      aria-label={text}
    >
      {text}
    </span>
  );
}
