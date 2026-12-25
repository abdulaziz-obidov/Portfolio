import React, { useEffect, useRef } from 'react';

interface ScrollCameraSectionProps {
  children: React.ReactNode;
  className?: string;
}

export const ScrollCameraSection: React.FC<ScrollCameraSectionProps> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const isDesktop = window.innerWidth >= 768;

    // On mobile: crisp GPU vertical reveal on intersection only
    if (!isDesktop) {
      el.style.opacity = '0.01';
      el.style.transform = 'translate3d(0, 14px, 0)';
      el.style.transition = 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.style.opacity = '1';
              el.style.transform = 'translate3d(0, 0, 0)';
              io.disconnect();
            }
          });
        },
        { threshold: 0.06 }
      );
      io.observe(el);
      return () => io.disconnect();
    }

    // On desktop: smooth scroll-choreographed 3D camera glide
    let active = false;
    let rafId = 0;

    const apply = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = Math.max(1, window.innerHeight);

      // Progress: 0 when top sits at bottom of viewport -> 1 when top passes 72% height
      const enter = Math.max(0, Math.min(1, (vh * 1.02 - rect.top) / (vh * 0.46)));
      const eased = 1 - Math.pow(1 - enter, 3);

      const ty = (1 - eased) * 26;
      const tz = (1 - eased) * -38;
      const rx = (1 - eased) * 2.1;
      const opacity = 0.55 + eased * 0.45;

      if (eased >= 0.998) {
        el.style.transform = '';
        el.style.opacity = '1';
      } else {
        el.style.transform = `perspective(1600px) translate3d(0, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    const schedule = () => {
      if (!active || rafId) return;
      rafId = window.requestAnimationFrame(apply);
    };

    const io = new IntersectionObserver(
      (entries) => {
        active = entries.some((e) => e.isIntersecting);
        apply();
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    io.observe(el);
    apply();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};
