import React from 'react';
import { CodeXml, Compass, LayoutList, Rocket } from 'lucide-react';
import { processSteps } from '../data/portfolioData';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';
import { TiltCard } from './spatial/TiltCard';

export const Process: React.FC = () => {
  const getIcon = (idx: number, isEmerald: boolean) => {
    const cls = `w-4 h-4 ${isEmerald ? 'text-emerald-400' : 'text-amber-400'}`;
    switch (idx) {
      case 0:
        return <Compass className={cls} />;
      case 1:
        return <LayoutList className={cls} />;
      case 2:
        return <CodeXml className={cls} />;
      default:
        return <Rocket className={cls} />;
    }
  };

  return (
    <section id="process" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <ScrollCameraSection className="max-w-6xl mx-auto">
        <div className="space-y-3 max-w-2xl mb-14">
          <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
            <span className="text-amber-400">04</span> // Execution Protocol
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
            From Concept to Production
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Shaffof, tartibli va natijaga yo&apos;naltirilgan 4 bosqichli muhandislik jarayoni.
          </p>
        </div>

        {/* Spatial Timeline with Glowing Hairline Progress Conduit */}
        <div className="relative">
          {/* Horizontal conduit on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-emerald-500/65 via-amber-400/65 to-emerald-500/65 conduit-glow pointer-events-none"
          />
          {/* Vertical conduit on mobile/tablet */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-5 w-px bg-gradient-to-b from-emerald-500/65 via-amber-400/65 to-emerald-500/65 conduit-glow pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 pl-12 lg:pl-0">
            {processSteps.map((step, idx) => {
              const isEmerald = idx % 2 === 0;
              return (
                <div key={step.step} className="relative min-w-0">
                  {/* Mobile timeline node dot */}
                  <span
                    aria-hidden="true"
                    className={`lg:hidden absolute -left-[33px] top-6 w-3 h-3 rounded-full border-2 border-[#06070A] ${
                      isEmerald ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />

                  <TiltCard
                    maxTilt={4.5}
                    accent={isEmerald ? 'emerald' : 'amber'}
                    className="rounded-2xl p-6 h-full flex flex-col justify-between gap-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono-tech text-xs font-bold px-3 py-1.5 rounded-xl obsidian-well border ${
                          isEmerald
                            ? 'text-emerald-400 border-emerald-500/35'
                            : 'text-amber-400 border-amber-500/35'
                        }`}
                      >
                        {step.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl obsidian-well flex items-center justify-center">
                        {getIcon(idx, isEmerald)}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug">
                        {step.title}
                      </h3>
                      <p
                        className={`font-mono-tech text-[11px] uppercase tracking-wider ${
                          isEmerald ? 'text-emerald-400/90' : 'text-amber-400/90'
                        }`}
                      >
                        {step.subtitle}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed pt-1">
                        {step.desc}
                      </p>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollCameraSection>
    </section>
  );
};
