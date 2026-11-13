import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/50">
              ✦ TESTIMONIALS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              What Clients Say
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Real feedback from amazing clients and teammates I've had the pleasure to work with on challenging digital products.
            </p>

            {/* Slider navigation buttons */}
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all shadow-md active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition-all shadow-md active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400 ml-2">
                {currentIndex + 1} / {testimonials.length}
              </span>
            </div>
          </div>

          {/* Right Column: Active Testimonial Card */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl relative border border-white/90 dark:border-slate-800 shadow-xl transition-all duration-500">
              <Quote className="absolute top-6 right-8 w-14 h-14 text-indigo-500/10 dark:text-indigo-400/10" />

              {/* Star Rating */}
              <div className="flex items-center gap-1.5 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium leading-relaxed italic mb-8">
                "{current.content}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-13 h-13 rounded-full object-cover border-2 border-indigo-500/30"
                />
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {current.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {current.role} • <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{current.company}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
