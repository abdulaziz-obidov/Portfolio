import React from 'react';
import { ArrowUpRight, Brain, Code2, Layers, Smartphone } from 'lucide-react';
import { services } from '../data/portfolioData';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';
import { TiltCard } from './spatial/TiltCard';

export const Services: React.FC = () => {
  const getIcon = (iconName: string, isEmerald: boolean) => {
    const color = isEmerald ? 'text-emerald-400' : 'text-amber-400';
    switch (iconName) {
      case 'Code2':
        return <Code2 className={`w-5 h-5 ${color}`} />;
      case 'Brain':
        return <Brain className={`w-5 h-5 ${color}`} />;
      case 'Layers':
        return <Layers className={`w-5 h-5 ${color}`} />;
      case 'Smartphone':
        return <Smartphone className={`w-5 h-5 ${color}`} />;
      default:
        return <Code2 className={`w-5 h-5 ${color}`} />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <ScrollCameraSection className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
              <span className="text-emerald-400">01</span> // Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
              Engineering Services
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              G&apos;oyadan tortib to&apos;liq ishga tushirishgacha — zamonaviy texnologiyalar asosida tezkor, xavfsiz va mukammal raqamli yechimlar.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-obsidian-glass min-h-[44px] px-5 rounded-xl inline-flex items-center gap-2 text-xs font-semibold self-start md:self-auto shrink-0"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
          </a>
        </div>

        {/* Asymmetric 12-Col Bento Grid (7/5 then 5/7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {services.map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            const isEmerald = idx === 0 || idx === 3;
            return (
              <TiltCard
                key={service.id}
                maxTilt={5}
                accent={isEmerald ? 'emerald' : 'amber'}
                className={`${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-8 group min-w-0`}
              >
                <div className="space-y-6 lg:[transform:translateZ(18px)]">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl obsidian-well flex items-center justify-center border ${
                        isEmerald ? 'border-emerald-500/25' : 'border-amber-500/25'
                      }`}
                    >
                      {getIcon(service.icon, isEmerald)}
                    </div>
                    <span
                      className={`font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-lg obsidian-well ${
                        isEmerald ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4 lg:[transform:translateZ(14px)]">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[10.5px] px-2 py-1 rounded-lg obsidian-well text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    aria-label={`Request ${service.title}`}
                    className={`w-11 h-11 rounded-xl obsidian-well inline-flex items-center justify-center shrink-0 text-slate-300 transition-colors ${
                      isEmerald
                        ? 'hover:border-emerald-500/60 hover:text-emerald-400'
                        : 'hover:border-amber-500/60 hover:text-amber-400'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </ScrollCameraSection>
    </section>
  );
};
