import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../data/portfolioData';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';
import { TiltCard } from './spatial/TiltCard';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      <ScrollCameraSection className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Header & Controls */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
              <span className="text-emerald-400">05</span> // Client Verification
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
              Trusted by Founders &amp; Teams
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Birga ishlagan mijozlar va loyiha rahbarlarining real fikrlari hamda natijaga asoslangan tavsiyalari.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-xl btn-obsidian-glass inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-xl btn-obsidian-glass inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="font-mono-tech text-xs text-slate-400 ml-1">
                0{currentIndex + 1} / 0{testimonials.length}
              </span>

              <div className="flex items-center ml-auto sm:ml-2">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`View testimonial from ${t.name}`}
                    onClick={() => setCurrentIndex(idx)}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all block ${
                        idx === currentIndex
                          ? 'w-6 bg-emerald-400'
                          : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Quote Monolith */}
          <div className="lg:col-span-7 min-w-0">
            <TiltCard
              maxTilt={4}
              accent="amber"
              className="rounded-3xl p-7 sm:p-10 relative"
            >
              <Quote
                aria-hidden="true"
                className="absolute top-6 right-7 w-12 h-12 text-amber-400/12 pointer-events-none"
              />

              <div className="flex items-center gap-1 mb-6" aria-label={`${current.rating} out of 5 stars`}>
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <blockquote className="text-base sm:text-xl font-medium text-[#F8FAFC] leading-relaxed mb-8">
                &ldquo;{current.content}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-5 border-t border-white/[0.06]">
                <div className="w-12 h-12 rounded-xl obsidian-well border border-amber-500/35 flex items-center justify-center shrink-0">
                  <span className="font-mono-tech text-xs font-bold text-amber-300">
                    {getInitials(current.name)}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold text-[#F8FAFC] truncate">
                    {current.name}
                  </div>
                  <div className="font-mono-tech text-[11px] text-slate-400 truncate mt-0.5">
                    {current.role} ·{' '}
                    <span className="text-emerald-400">{current.company}</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </ScrollCameraSection>
    </section>
  );
};
