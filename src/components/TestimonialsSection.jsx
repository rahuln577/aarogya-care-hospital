import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/hospitalData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clinical-700">
              Patient Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-1.5">
              In the words of our patients
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-9 h-9 rounded-lg border border-hairline bg-white hover:bg-sand text-ink flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-9 h-9 rounded-lg border border-hairline bg-white hover:bg-sand text-ink flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial Featured Quote + Selector List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Featured Editorial Pull-Quote */}
          <div className="lg:col-span-7 bg-porcelain border border-hairline rounded-xl p-7 sm:p-10">
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-clinical-700">
                {featured.treatment}
              </span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: featured.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
            </div>

            <blockquote className="font-serif text-xl sm:text-2xl text-ink leading-relaxed font-normal">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>

            <div className="mt-7 pt-5 border-t border-hairline flex items-center gap-3.5">
              <img
                src={featured.avatar}
                alt={featured.patientName}
                className="w-12 h-12 rounded-full object-cover border border-hairline shrink-0"
                loading="lazy"
              />
              <div>
                <div className="text-sm font-semibold text-ink">
                  {featured.patientName}
                </div>
                <div className="text-xs text-ink-subtle">
                  {featured.city} • Treated by{' '}
                  <span className="text-clinical-700 font-medium">
                    {featured.doctor}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right List of All Stories */}
          <div className="lg:col-span-5 divide-y divide-hairline border-y border-hairline">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left py-4 px-4 transition-colors flex items-start gap-3 ${
                    active ? 'bg-sand' : 'hover:bg-porcelain'
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.patientName}
                    className="w-10 h-10 rounded-full object-cover border border-hairline shrink-0 mt-0.5"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold truncate ${
                          active ? 'text-clinical-700' : 'text-ink'
                        }`}
                      >
                        {item.patientName}
                      </span>
                      <span className="text-[11px] text-ink-subtle shrink-0">
                        {item.date}
                      </span>
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      {item.treatment}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
