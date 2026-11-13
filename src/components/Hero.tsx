import React from 'react';
import { ArrowRight, Download, Brain, Layers, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-400/20 via-indigo-300/15 to-purple-400/20 blur-3xl rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-400/15 blur-3xl rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-violet-400/15 blur-3xl rounded-full -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Intro & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <span className="text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300">
                Hi, I'm
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                <span className="block">{personalInfo.name}</span>
              </h1>
            </div>

            {/* Profession Titles */}
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold text-indigo-600 dark:text-indigo-400">
              <span>Full-Stack Developer</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>Frontend Engineer</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>AI Engineer</span>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#contact"
                className="btn-gradient inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transform hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Abdulaziz_Obidov_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-base border border-slate-200 dark:border-slate-700/80 shadow-xs hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all w-full sm:w-auto"
              >
                <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 w-full border-t border-slate-200/80 dark:border-slate-800/80">
              {personalInfo.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: 3D Photo & Floating Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Ambient decorative elements */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] sm:aspect-square flex items-center justify-center">
              
              {/* Outer soft glow rings */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-purple-500/20 blur-2xl transform scale-95" />
              
              {/* Main Photo Card */}
              <div className="relative w-full h-full rounded-[36px] overflow-hidden p-3 glass-panel shadow-2xl border border-white/80 dark:border-slate-700/60 group">
                <div className="w-full h-full rounded-[28px] overflow-hidden bg-gradient-to-b from-indigo-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 relative">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle inner gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Floating Badge 1: AI Solutions (Top Left) */}
              <div className="absolute -top-4 -left-6 sm:-left-8 glass-panel py-2 px-3.5 rounded-2xl flex items-center gap-3 shadow-xl animate-float-slow z-20">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-white shadow-md shadow-cyan-500/30">
                  <Brain className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">AI Solutions</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Smarter Products</span>
                </div>
              </div>

              {/* Floating Badge 2: Modern Web & Mobile Apps (Bottom Right) */}
              <div className="absolute -bottom-4 -right-4 sm:-right-6 glass-panel py-2 px-3.5 rounded-2xl flex items-center gap-3 shadow-xl animate-float-reverse z-20">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/30">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Modern Web</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">& Telegram TMA</span>
                </div>
              </div>

              {/* Floating Code Card (Bottom Center/Left) */}
              <div className="absolute bottom-8 -left-4 sm:-left-8 glass-panel px-3.5 py-2.5 rounded-2xl shadow-xl z-20 hidden sm:block border border-white/90 dark:border-slate-700/80">
                <div className="flex items-center justify-between gap-4 mb-1">
                  <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">dev_mindset.ts</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5 leading-tight">
                  <p><span className="text-slate-400">//</span> Build</p>
                  <p><span className="text-slate-400">//</span> Innovate</p>
                  <p><span className="text-slate-400">//</span> Automate</p>
                  <p><span className="text-emerald-500">//</span> Grow</p>
                </div>
              </div>

              {/* Decorative "Turn Ideas into Reality" */}
              <div className="absolute -top-10 right-2 hidden md:flex items-center gap-2 transform rotate-6 select-none pointer-events-none">
                <span className="font-serif italic text-sm text-slate-500 dark:text-slate-400 tracking-wide">
                  Turn Ideas into Reality
                </span>
                <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
