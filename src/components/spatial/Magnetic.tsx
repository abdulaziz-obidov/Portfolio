import React, { useEffect, useRef } from 'react';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxShift?: number;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.24,
  maxShift = 8,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;
    let running = false;

    const step = () => {
      vx = (vx + (tx - x) * 0.16) * 0.72;
      vy = (vy + (ty - y) * 0.16) * 0.72;
      x += vx;
      y += vy;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;

      const settled =
        Math.abs(tx - x) < 0.05 &&
        Math.abs(ty - y) < 0.05 &&
        Math.abs(vx) < 0.05 &&
        Math.abs(vy) < 0.05;

      if (!settled) {
        rafId = window.requestAnimationFrame(step);
      } else {
        running = false;
        if (tx === 0 && ty === 0) el.style.transform = '';
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(step);
      }
    };

    const clamp = (v: number) => Math.max(-maxShift, Math.min(maxShift, v));

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = clamp((e.clientX - (rect.left + rect.width / 2)) * strength);
      ty = clamp((e.clientY - (rect.top + rect.height / 2)) * strength);
      start();
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      start();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength, maxShift]);

  return (
    <div ref={ref} className={`inline-flex will-change-transform ${className}`}>
      {children}
    </div>
  );
};
