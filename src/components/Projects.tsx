import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects, type Project } from '../data/portfolioData';
import { GithubIcon } from './icons/SocialIcons';
import { Magnetic } from './spatial/Magnetic';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';
import { TiltCard } from './spatial/TiltCard';

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <ScrollCameraSection className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
              <span className="text-amber-400">02</span> // Featured Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
              Selected Production Systems
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Barcha 4 ta asosiy loyiha jonli domenlarda ishlaydi va GitHub&apos;da ochiq kod bilan joylashtirilgan.
            </p>
          </div>

          <Magnetic strength={0.18} maxShift={6}>
            <a
              href="https://github.com/abdulaziz-obidov"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-obsidian-glass min-h-[46px] px-5 rounded-xl inline-flex items-center gap-2 text-xs font-semibold shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            >
              <GithubIcon className="w-4 h-4 text-slate-300" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </Magnetic>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[46px] px-4 rounded-xl inline-flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                  active
                    ? 'btn-obsidian-emerald'
                    : 'btn-obsidian-glass text-slate-300'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded ${
                    active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column 3D Tilt Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project: Project, idx: number) => {
            const isEmerald = idx % 2 === 0;
            const host = getHostname(project.liveUrl);
            return (
              <TiltCard
                key={project.id}
                maxTilt={5.5}
                accent={isEmerald ? 'emerald' : 'amber'}
                className="rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-5 group min-w-0"
              >
                {/* Top Window Chrome + Recessed Screenshot Viewport */}
                <div className="space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono-tech text-[11px] font-semibold ${
                          isEmerald ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        P.0{idx + 1}
                      </span>
                      <span className="text-slate-600 font-mono-tech text-[11px]">/</span>
                      <span className="font-mono-tech text-[11px] text-slate-400 truncate">
                        {host}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md obsidian-well text-slate-300 shrink-0">
                      {project.category}
                    </span>
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative aspect-[16/10] rounded-2xl overflow-hidden obsidian-well lg:[transform:translateZ(20px)]"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06070A]/65 via-transparent to-transparent pointer-events-none" />
                  </a>
                </div>

                {/* Copy & Stack Tags */}
                <div className="space-y-4 px-1 flex-1 flex flex-col justify-between min-w-0 lg:[transform:translateZ(12px)]">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#F8FAFC] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg obsidian-well text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Explicit Accessible Actions */}
                    <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-obsidian-emerald min-h-[46px] px-5 rounded-xl inline-flex items-center gap-2 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-obsidian-glass min-h-[46px] px-4 rounded-xl inline-flex items-center gap-2 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                      >
                        <GithubIcon className="w-4 h-4 text-slate-300" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </ScrollCameraSection>
    </section>
  );
};
