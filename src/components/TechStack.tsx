import React from 'react';
import { 
  Atom, 
  FileCode, 
  Code, 
  Palette, 
  Server, 
  Cpu, 
  Network, 
  Terminal, 
  Database, 
  Boxes, 
  GitBranch, 
  TerminalSquare, 
  Sparkles,
  Layers,
  ShoppingBag
} from 'lucide-react';
import { techStack } from '../data/portfolioData';

export const TechStack: React.FC = () => {
  const getTechIcon = (name: string) => {
    switch (name) {
      case 'React':
        return <Atom className="w-7 h-7 text-cyan-400 group-hover:rotate-180 transition-transform duration-700" />;
      case 'JavaScript (ES6+)':
        return <FileCode className="w-7 h-7 text-amber-400" />;
      case 'TypeScript':
        return <Code className="w-7 h-7 text-blue-500" />;
      case 'Tailwind CSS':
        return <Palette className="w-7 h-7 text-teal-400" />;
      case 'HTML5 & CSS3':
        return <Layers className="w-7 h-7 text-orange-500" />;
      case 'Node.js':
        return <Server className="w-7 h-7 text-emerald-500" />;
      case 'Express.js':
        return <Cpu className="w-7 h-7 text-slate-700 dark:text-slate-300" />;
      case 'REST API':
        return <Network className="w-7 h-7 text-indigo-400" />;
      case 'Python':
        return <Terminal className="w-7 h-7 text-yellow-500" />;
      case 'PostgreSQL':
        return <Database className="w-7 h-7 text-sky-500" />;
      case 'MongoDB':
        return <Boxes className="w-7 h-7 text-green-500" />;
      case 'Git & GitHub':
        return <GitBranch className="w-7 h-7 text-orange-600" />;
      case 'Linux / Ubuntu':
        return <TerminalSquare className="w-7 h-7 text-amber-500" />;
      case 'OpenAI & Gemini API':
        return <Sparkles className="w-7 h-7 text-purple-400 animate-pulse" />;
      case 'Shopify & GraphQL':
        return <ShoppingBag className="w-7 h-7 text-emerald-500" />;
      default:
        return <Code className="w-7 h-7 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/50">
            ✦ TECH STACK
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technologies I Work With
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Modern tools and technologies to build powerful, scalable, and intelligent software solutions.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-1.5 hover:shadow-xl hover:border-indigo-500/40 transition-all duration-300 relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 flex items-center justify-center mb-3 shadow-inner group-hover:scale-110 transition-transform">
                {getTechIcon(tech.name)}
              </div>
              <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {tech.name}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-1">
                {tech.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
