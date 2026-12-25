import React from 'react';
import { ArrowRight, Brain, Download, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Magnetic } from './spatial/Magnetic';
import { TiltCard } from './spatial/TiltCard';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Asymmetric 3D Floating Bento Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT 7 COLS: Primary Identity Glass Tile */}
          <TiltCard
            maxTilt={5}
            accent="emerald"
            className="lg:col-span-7 rounded-[28px] p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-8 min-w-0"
          >
            {/* Top Telemetry & Availability Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 lg:[transform:translateZ(18px)]">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full obsidian-well">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-emerald-300">
                  {personalInfo.status}
                </span>
              </div>

              <span className="font-mono-tech text-[11px] text-slate-400 tracking-wide">
                TAS // 41.2995° N
              </span>
            </div>

            {/* Identity Headline Block */}
            <div className="space-y-5 lg:[transform:translateZ(26px)] min-w-0">
              <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.18em] text-slate-400">
                <span className="text-emerald-400">00</span> // Identity &amp; Engineering Craft
              </p>

              <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-extrabold leading-[1.03] text-[#F8FAFC] tracking-[-0.038em]">
                {personalInfo.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm sm:text-base font-medium text-slate-300">
                <span>Full-Stack Developer</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                <span>Frontend Engineer</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                <span>AI Engineer</span>
              </div>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                {personalInfo.bio}
              </p>
            </div>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 lg:[transform:translateZ(22px)]">
              <Magnetic strength={0.2} maxShift={7}>
                <a
                  href="#contact"
                  className="btn-obsidian-emerald min-h-[48px] px-6 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </a>
              </Magnetic>

              <Magnetic strength={0.18} maxShift={6}>
                <a
                  href={personalInfo.resumePath}
                  download="Abdulaziz_Obidov_Resume.pdf"
                  className="btn-obsidian-glass min-h-[48px] px-5 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </div>
          </TiltCard>

          {/* RIGHT 5 COLS: Portrait & Craft Depth Cluster */}
          <TiltCard
            maxTilt={7}
            accent="amber"
            className="lg:col-span-5 rounded-[28px] p-3 sm:p-3.5 flex flex-col gap-3 min-w-0"
          >
            <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] lg:min-h-[440px] rounded-[20px] overflow-hidden bg-[#080A0F] border border-white/[0.07]">
              {/* Golden-hour portrait */}
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />

              {/* Subtle warm amber rim bounce & dark bottom readability vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 88% 82%, rgba(245,158,11,0.22), transparent 52%), linear-gradient(180deg, rgba(6,7,10,0.2) 0%, rgba(6,7,10,0.03) 44%, rgba(6,7,10,0.85) 100%)',
                }}
              />

              {/* Orbiting Micro-Glass Cards (sm+ only so mobile portrait face is 100% unobstructed) */}
              <div className="hidden sm:flex obsidian-micro-glass ambient-drift-a absolute top-3.5 left-3.5 max-w-[calc(100%-1.75rem)] rounded-xl px-3 py-2 items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-lg obsidian-well flex items-center justify-center border border-emerald-500/35 shrink-0">
                  <Brain className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#F8FAFC] leading-tight">
                    AI Solutions
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-300 leading-tight mt-0.5">
                    Smarter Products
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex obsidian-micro-glass ambient-drift-b absolute top-24 right-3.5 max-w-[calc(100%-1.75rem)] rounded-xl px-3 py-2 items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-lg obsidian-well flex items-center justify-center border border-amber-500/35 shrink-0">
                  <Layers className="w-4 h-4 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#F8FAFC] leading-tight">
                    Modern Web
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-300 leading-tight mt-0.5">
                    &amp; Telegram TMA
                  </div>
                </div>
              </div>

              <div className="hidden sm:block obsidian-well ambient-drift-c absolute bottom-3.5 left-3.5 min-w-[205px] rounded-xl px-3.5 py-3 z-20 backdrop-blur-xl bg-[#07090D]/90 border border-white/[0.1]">
                <div className="flex items-center justify-between gap-4 pb-1.5 mb-1.5 border-b border-white/[0.06]">
                  <span className="font-mono-tech text-[10px] text-slate-300">
                    dev_mindset.ts
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <div className="font-mono-tech text-[11px] leading-[1.55] text-slate-300">
                  <div>
                    <span className="text-slate-500">//</span> Build
                  </div>
                  <div>
                    <span className="text-slate-500">//</span> Innovate
                  </div>
                  <div>
                    <span className="text-amber-400/90">//</span> Automate
                  </div>
                  <div>
                    <span className="text-emerald-400">//</span> Grow
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only clean craft strip beneath portrait (zero face occlusion) */}
            <div className="sm:hidden grid grid-cols-2 gap-2.5">
              <div className="obsidian-micro-glass rounded-xl p-3 flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg obsidian-well flex items-center justify-center border border-emerald-500/35 shrink-0">
                  <Brain className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#F8FAFC] leading-tight truncate">
                    AI Solutions
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-400 truncate mt-0.5">
                    Smarter Apps
                  </div>
                </div>
              </div>

              <div className="obsidian-micro-glass rounded-xl p-3 flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg obsidian-well flex items-center justify-center border border-amber-500/35 shrink-0">
                  <Layers className="w-4 h-4 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#F8FAFC] leading-tight truncate">
                    Modern Web
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-400 truncate mt-0.5">
                    &amp; TG TMA
                  </div>
                </div>
              </div>

              <div className="col-span-2 obsidian-well rounded-xl px-3.5 py-2.5 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] text-slate-400">
                    dev_mindset.ts
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono-tech text-[10px] text-slate-300 leading-snug">
                  // Build · Innovate · <span className="text-amber-400">Automate</span> · <span className="text-emerald-400">Grow</span>
                </span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Bottom Spatial Metric Strip */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {personalInfo.stats.map((stat, idx) => {
            const isEmerald = idx % 2 === 0;
            return (
              <TiltCard
                key={stat.label}
                maxTilt={4}
                lift={2}
                accent={isEmerald ? 'emerald' : 'amber'}
                className="rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 min-w-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-slate-500">
                    M.0{idx + 1}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isEmerald ? 'bg-emerald-400/80' : 'bg-amber-400/80'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#F8FAFC] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-[13px] font-medium text-slate-300 mt-2 truncate">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    {stat.desc}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
