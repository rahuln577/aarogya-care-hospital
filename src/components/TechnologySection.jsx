import React from 'react';
import { Cpu, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { TECHNOLOGIES } from '../data/hospitalData';

export default function TechnologySection({ onOpenBooking }) {
  return (
    <section id="technology" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
              <Cpu className="w-3.5 h-3.5" />
              Why Choose Aarogya Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
              Next-Generation Medical Infrastructure
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              We invest continuously in global gold-standard surgical robotics,
              high-field imaging, and critical care systems so every diagnosis is
              faster and every recovery is gentler.
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm self-start lg:self-auto">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-navy-900">
                100% Digital EHR &amp; Infection-Controlled OTs
              </div>
              <div className="text-slate-500">HEPA Class-100 Modular Operating Suites</div>
            </div>
          </div>
        </div>

        {/* 2x2 Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TECHNOLOGIES.map((tech) => (
            <article
              key={tech.id}
              className="group bg-white rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-elevated transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative h-56 sm:h-60 bg-slate-100 overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-navy-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  {tech.tag}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 className="text-xl font-extrabold text-navy-900">
                  {tech.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 flex-1">
                  {tech.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {tech.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-tealcare-800 bg-tealcare-50 px-3 py-1.5 rounded-xl"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Reassurance Banner */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-sky-50 via-white to-tealcare-50 border border-sky-200/70 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-navy-900">
              Looking for a Second Opinion on a Complex Diagnosis?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Share your reports with our multidisciplinary board via an online video
              consultation within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-navy-900 hover:bg-tealcare-700 shadow-sm transition-colors shrink-0"
          >
            Book Video Second Opinion
          </button>
        </div>
      </div>
    </section>
  );
}
