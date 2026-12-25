import React, { useEffect, useRef } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  accent?: 'dual' | 'emerald' | 'amber';
  enable3DChildren?: boolean;
  lift?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 6,
  accent = 'dual',
  enable3DChildren = true,
  lift = 4,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let rx = 0;
    let ry = 0;
    let ty = 0;
    let vx = 0;
    let vy = 0;
    let vty = 0;
    let targetRx = 0;
    let targetRy = 0;
    let targetTy = 0;
    let mx = 18;
    let my = 18;
    let rafId = 0;
    let running = false;

    const stiffness = 0.14;
    const damping = 0.72;

    const step = () => {
      vx = (vx + (targetRx - rx) * stiffness) * damping;
      vy = (vy + (targetRy - ry) * stiffness) * damping;
      vty = (vty + (targetTy - ty) * stiffness) * damping;
      rx += vx;
      ry += vy;
      ty += vty;

      el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) translate3d(0, ${ty.toFixed(2)}px, 0)`;
      el.style.setProperty('--mx', `${mx.toFixed(1)}%`);
      el.style.setProperty('--my', `${my.toFixed(1)}%`);

      const settled =
        Math.abs(targetRx - rx) < 0.02 &&
        Math.abs(targetRy - ry) < 0.02 &&
        Math.abs(targetTy - ty) < 0.05 &&
        Math.abs(vx) < 0.02 &&
        Math.abs(vy) < 0.02;

      if (!settled) {
        rafId = window.requestAnimationFrame(step);
      } else {
        running = false;
        if (targetRx === 0 && targetRy === 0 && targetTy === 0) {
          el.style.transform = '';
        }
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      mx = px * 100;
      my = py * 100;
      targetRy = (px - 0.5) * 2 * maxTilt;
      targetRx = (0.5 - py) * 2 * maxTilt;
      targetTy = -lift;
      start();
    };

    const onPointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
      targetTy = 0;
      mx = accent === 'amber' ? 82 : 18;
      my = accent === 'amber' ? 82 : 18;
      start();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [maxTilt, accent, lift]);

  return (
    <div
      ref={cardRef}
      data-accent={accent}
      className={`obsidian-card will-change-transform ${
        enable3DChildren ? 'lg:[transform-style:preserve-3d]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
