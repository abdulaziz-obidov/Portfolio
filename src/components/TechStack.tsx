import React from 'react';
import {
  Atom,
  Boxes,
  Code,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Layers,
  Network,
  Palette,
  Server,
  ShoppingBag,
  Sparkles,
  Terminal,
  TerminalSquare,
} from 'lucide-react';
import { techStack } from '../data/portfolioData';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';

export const TechStack: React.FC = () => {
  const renderIcon = (name: string, accentEmerald: boolean) => {
    const hoverColor = accentEmerald
      ? 'group-hover:text-emerald-400'
      : 'group-hover:text-amber-400';
    const cls = `w-6 h-6 text-slate-400 transition-colors duration-200 ${hoverColor}`;
    switch (name) {
      case 'React':
        return <Atom className={cls} />;
      case 'JavaScript (ES6+)':
        return <FileCode className={cls} />;
      case 'TypeScript':
        return <Code className={cls} />;
      case 'Tailwind CSS':
        return <Palette className={cls} />;
      case 'HTML5 & CSS3':
        return <Layers className={cls} />;
      case 'Node.js':
        return <Server className={cls} />;
      case 'Express.js':
        return <Cpu className={cls} />;
      case 'REST API':
        return <Network className={cls} />;
      case 'Python':
        return <Terminal className={cls} />;
      case 'PostgreSQL':
        return <Database className={cls} />;
      case 'MongoDB':
        return <Boxes className={cls} />;
      case 'Git & GitHub':
        return <GitBranch className={cls} />;
      case 'Linux / Ubuntu':
        return <TerminalSquare className={cls} />;
      case 'OpenAI & Gemini API':
        return <Sparkles className={cls} />;
      case 'Shopify & GraphQL':
        return <ShoppingBag className={cls} />;
      default:
        return <Code className={cls} />;
    }
  };

  return (
    <section id="stack" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div id="skills" className="sr-only" aria-hidden="true" />
      <ScrollCameraSection className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
              <span className="text-emerald-400">03</span> // Architecture Matrix
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
              Technologies &amp; Stack
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Yuqori tezlikdagi interfeyslar, ishonchli backend servislar va AI tizimlari uchun kundalik ishlatadigan 15 ta asosiy texnologiya.
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono-tech text-[11px] text-slate-400 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Frontend &amp; AI
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Backend &amp; Data
            </span>
          </div>
        </div>

        {/* 15 Monochrome Precision Wells */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
          {techStack.map((tech) => {
            const isEmerald =
              tech.category === 'Frontend' || tech.name === 'OpenAI & Gemini API';
            return (
              <div
                key={tech.name}
                data-accent={isEmerald ? 'emerald' : 'amber'}
                className={`obsidian-card group rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center gap-3 min-w-0 transition-transform duration-200 hover:-translate-y-1 ${
                  isEmerald
                    ? 'hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.35)]'
                    : 'hover:shadow-[0_14px_30px_-14px_rgba(245,158,11,0.32)]'
                }`}
              >
                <div
                  className={`w-13 h-13 rounded-xl obsidian-well flex items-center justify-center transition-colors duration-200 ${
                    isEmerald
                      ? 'group-hover:border-emerald-500/50'
                      : 'group-hover:border-amber-500/50'
                  }`}
                >
                  {renderIcon(tech.name, isEmerald)}
                </div>

                <div className="min-w-0 w-full space-y-1">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F8FAFC] truncate">
                    {tech.name}
                  </div>
                  <div className="font-mono-tech text-[10px] text-slate-400 truncate">
                    {tech.category}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollCameraSection>
    </section>
  );
};
