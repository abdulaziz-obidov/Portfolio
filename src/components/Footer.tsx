import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Magnetic } from './spatial/Magnetic';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#06070A]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/[0.05]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl obsidian-well border border-emerald-500/30 flex items-center justify-center shrink-0">
              <span className="font-mono-tech text-xs font-bold text-[#F8FAFC]">
                {personalInfo.initials}
              </span>
            </div>
            <div>
              <div className="font-display text-sm font-bold text-[#F8FAFC]">
                {personalInfo.name}
              </div>
              <div className="font-mono-tech text-[11px] text-slate-400">
                Full-Stack • Frontend • AI Engineering
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-400">
            <a href="#home" className="hover:text-[#F8FAFC] transition-colors min-h-[44px] inline-flex items-center px-1.5">Home</a>
            <a href="#services" className="hover:text-[#F8FAFC] transition-colors min-h-[44px] inline-flex items-center px-1.5">Services</a>
            <a href="#projects" className="hover:text-[#F8FAFC] transition-colors min-h-[44px] inline-flex items-center px-1.5">Projects</a>
            <a href="#stack" className="hover:text-[#F8FAFC] transition-colors min-h-[44px] inline-flex items-center px-1.5">Stack</a>
            <a href="#contact" className="hover:text-[#F8FAFC] transition-colors min-h-[44px] inline-flex items-center px-1.5">Contact</a>
          </nav>

          <Magnetic strength={0.22} maxShift={6}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-11 h-11 rounded-xl btn-obsidian-glass inline-flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-emerald-400" />
            </button>
          </Magnetic>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p>Obsidian Spatial Craft · {personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
};
