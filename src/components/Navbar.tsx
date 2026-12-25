import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Magnetic } from './spatial/Magnetic';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollPos = window.scrollY + Math.min(240, window.innerHeight * 0.32);
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="fixed top-3.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <div
          data-accent="dual"
          className="obsidian-card rounded-2xl px-2.5 sm:px-3.5 py-2 flex items-center justify-between gap-2 flex-wrap"
        >
          {/* AO Monogram */}
          <a
            href="#home"
            onClick={() => setActiveId('home')}
            className="flex items-center gap-2.5 min-h-[44px] min-w-[44px] pr-2 group shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <div className="w-9 h-9 rounded-xl obsidian-well flex items-center justify-center border border-emerald-500/35 group-hover:border-emerald-400/70 transition-colors">
              <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#F8FAFC]">
                {personalInfo.initials}
              </span>
            </div>
            <span className="hidden sm:inline text-sm font-semibold tracking-tight text-[#F8FAFC]">
              {personalInfo.name}
            </span>
          </a>

          {/* Condensed Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-0.5 rounded-xl bg-black/35 border border-white/[0.05] p-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative px-3 py-1.5 min-h-[38px] inline-flex items-center gap-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                    isActive
                      ? 'text-[#F8FAFC] bg-white/[0.08]'
                      : 'text-slate-400 hover:text-[#F8FAFC] hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Magnetic strength={0.2} maxShift={5}>
              <a
                href="#contact"
                onClick={() => setActiveId('contact')}
                className="btn-obsidian-emerald min-h-[44px] px-4 rounded-xl inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 rounded-xl obsidian-well inline-flex items-center justify-center text-slate-200 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Sheet */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-2 obsidian-card rounded-2xl p-2 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileOpen(false);
                  }}
                  className={`min-h-[44px] px-3.5 rounded-xl flex items-center justify-between text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                    isActive
                      ? 'bg-emerald-500/12 text-[#F8FAFC] border border-emerald-500/30'
                      : 'text-slate-300 hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-[11px] text-slate-500">
                    0{idx}
                  </span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
