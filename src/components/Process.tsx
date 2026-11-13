import React from 'react';
import { ArrowRight, Compass, LayoutList, CodeXml, Rocket } from 'lucide-react';
import { processSteps } from '../data/portfolioData';

export const Process: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-indigo-500" />;
      case 1:
        return <LayoutList className="w-5 h-5 text-emerald-500" />;
      case 2:
        return <CodeXml className="w-5 h-5 text-violet-500" />;
      case 3:
        return <Rocket className="w-5 h-5 text-cyan-500" />;
      default:
        return <Compass className="w-5 h-5 text-indigo-500" />;
    }
  };

  const getStepColor = (index: number) => {
    switch (index) {
      case 0:
        return 'from-blue-600 to-indigo-600 text-white';
      case 1:
        return 'from-emerald-500 to-teal-500 text-white';
      case 2:
        return 'from-indigo-600 to-violet-600 text-white';
      case 3:
        return 'from-teal-500 to-cyan-500 text-white';
      default:
        return 'from-blue-600 to-indigo-600 text-white';
    }
  };

  return (
    <section id="process" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/50">
            ✦ MY PROCESS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            From Idea to Reality
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A smooth, transparent, and agile workflow to ensure your project exceeds expectations at every phase.
          </p>
        </div>

        {/* 4 Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="glass-panel p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative border border-white/80 dark:border-slate-800"
            >
              <div>
                {/* Step Circle & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${getStepColor(idx)} flex items-center justify-center font-bold text-sm shadow-md`}>
                    {step.step}
                  </div>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {getStepIcon(idx)}
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                  {step.title}
                </h3>
                <h4 className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-3">
                  {step.subtitle}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connecting arrow indicator for desktop (except last item) */}
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-slate-800 border border-indigo-200 dark:border-slate-700 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-xs">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
