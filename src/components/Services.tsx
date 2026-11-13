import React from 'react';
import { Code2, Brain, Layers, Smartphone, ArrowUpRight, ArrowRight } from 'lucide-react';
import { services } from '../data/portfolioData';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-emerald-500" />;
      case 'Brain':
        return <Brain className="w-6 h-6 text-cyan-500" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-indigo-500" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-violet-500" />;
      default:
        return <Code2 className="w-6 h-6 text-indigo-500" />;
    }
  };

  const getGradient = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'Brain':
        return 'from-cyan-500/10 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20';
      case 'Layers':
        return 'from-indigo-500/10 to-blue-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
      case 'Smartphone':
        return 'from-violet-500/10 to-purple-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20';
      default:
        return 'from-indigo-500/10 to-blue-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
    }
  };

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/50">
              ✦ WHAT I DO
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              My Services
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl text-base sm:text-lg">
              From concept to deployment, I offer end-to-end development services to bring your ideas to life with modern technologies.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium text-sm shadow-md shadow-indigo-500/20 self-start md:self-auto hover:scale-105 transition-all"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="glass-panel p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl hover:border-indigo-500/40 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Card Top: Icon & Number */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-tr border ${getGradient(service.icon)}`}>
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-sm font-mono font-bold text-slate-400 dark:text-slate-500">
                    {service.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Bottom: Tags & Arrow Link */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.slice(0, 2).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:rotate-45"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
