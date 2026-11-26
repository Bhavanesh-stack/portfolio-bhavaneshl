/**
 * SpotlightCard — React Bits compatible implementation
 * Renders a card with a radial spotlight that follows the mouse,
 * plus an optional glare sheen layer.
 *
 * Props:
 *   children      : ReactNode
 *   className     : string
 *   spotlightColor: string   – CSS color for spotlight (default #3ef8bd)
 *   glareOpacity  : number   – glare overlay max opacity (0–1, default 0.08)
 *   borderColor   : string   – card border (default rgba(62,248,189,0.22))
 */
import React, { useRef, useCallback } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = '#3ef8bd',
  glareOpacity = 0.08,
  borderColor = 'rgba(62,248,189,0.22)',
  style = {}
}) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--sx', `${x}px`);
    card.style.setProperty('--sy', `${y}px`);
    card.style.setProperty('--spotlight-opacity', '1');
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--spotlight-opacity', '0');
  }, []);

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        '--spotlight-color': spotlightColor,
        '--glare-opacity': glareOpacity,
        '--border-color': borderColor,
        ...style
      }}
    >
      {/* Spotlight radial gradient layer */}
      <div className="spotlight-glow" aria-hidden="true" />
      {/* Glare sheen layer */}
      <div className="spotlight-glare" aria-hidden="true" />
      {/* Card content */}
      <div className="spotlight-content">{children}</div>
    </div>
  );
}
