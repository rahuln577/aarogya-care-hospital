import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/hospitalData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
              Patient Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
              Real Recovery Stories, Real Trust
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Hear from patients and families who experienced compassionate clinical
              care at Aarogya Care.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-navy-900 text-navy-900 flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-navy-900 text-navy-900 flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Highlighted Featured Story on Mobile/Tablet + Full 4-Card Grid on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-navy-900 text-white border-navy-900 shadow-elevated lg:-translate-y-1'
                    : 'bg-slate-50/70 hover:bg-white text-slate-800 border-slate-200/80 hover:border-tealcare-300 shadow-soft'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <Quote
                      className={`w-6 h-6 ${
                        isHighlighted ? 'text-sky-400/50' : 'text-slate-300'
                      }`}
                    />
                  </div>

                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full mb-3 ${
                      isHighlighted
                        ? 'bg-white/15 text-sky-200'
                        : 'bg-tealcare-50 text-tealcare-800'
                    }`}
                  >
                    {item.treatment}
                  </span>

                  <p
                    className={`text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-100' : 'text-slate-600'
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center gap-3 ${
                    isHighlighted ? 'border-white/15' : 'border-slate-200/80'
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.patientName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-bold truncate ${
                        isHighlighted ? 'text-white' : 'text-navy-900'
                      }`}
                    >
                      {item.patientName}
                    </div>
                    <div
                      className={`text-xs truncate ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {item.city}
                    </div>
                    <div
                      className={`text-[11px] font-semibold mt-0.5 truncate ${
                        isHighlighted ? 'text-sky-300' : 'text-tealcare-700'
                      }`}
                    >
                      Treated by {item.doctor}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
