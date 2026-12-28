import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  Bone,
  Brain,
  Ribbon,
  Baby,
  Cpu,
  CheckCircle2,
  CalendarCheck,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';
import { SPECIALTIES } from '../data/hospitalData';

const ICON_MAP = {
  HeartPulse,
  Bone,
  Brain,
  Ribbon,
  Baby,
  Cpu,
};

export default function SpecialtiesSection({
  onBookDepartment,
  onViewDoctor,
  initialSpecialtyId,
}) {
  const [selectedId, setSelectedId] = useState(
    initialSpecialtyId || SPECIALTIES[0].id
  );

  useEffect(() => {
    if (
      initialSpecialtyId &&
      SPECIALTIES.some((s) => s.id === initialSpecialtyId)
    ) {
      setSelectedId(initialSpecialtyId);
    }
  }, [initialSpecialtyId]);
  const activeSpecialty =
    SPECIALTIES.find((s) => s.id === selectedId) || SPECIALTIES[0];
  const ActiveIcon = ICON_MAP[activeSpecialty.icon] || HeartPulse;

  return (
    <section id="specialties" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
              Centers of Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
              Specialized Care for Every Stage of Life
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Select a clinical institute below to explore key procedures, lead
              specialists, and direct department appointments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookDepartment(activeSpecialty.id)}
            className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-bold text-tealcare-700 hover:text-navy-900 transition-colors"
          >
            <span>Book in {activeSpecialty.name}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Interactive Specialty Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {SPECIALTIES.map((spec) => {
              const Icon = ICON_MAP[spec.icon] || HeartPulse;
              const isSelected = spec.id === activeSpecialty.id;

              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedId(spec.id)}
                  className={`group w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-navy-900 text-white border-navy-900 shadow-elevated'
                      : 'bg-slate-50/70 hover:bg-white text-slate-800 border-slate-200/80 hover:border-tealcare-300 hover:shadow-soft'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-sky-300'
                        : 'bg-white text-tealcare-700 border border-slate-200/80 group-hover:bg-tealcare-50'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-bold text-base ${
                          isSelected ? 'text-white' : 'text-navy-900'
                        }`}
                      >
                        {spec.name}
                      </h3>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-sky-400/20 text-sky-200'
                            : 'bg-slate-200/70 text-slate-600'
                        }`}
                      >
                        {spec.procedures.length} Procedures
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-1 line-clamp-2 ${
                        isSelected ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      {spec.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Detail Panel */}
          <div className="lg:col-span-7">
            <div
              key={activeSpecialty.id}
              className="animate-fade-in bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden"
            >
              {/* Image Banner */}
              <div className="relative h-56 sm:h-64 bg-slate-100">
                <img
                  src={activeSpecialty.image}
                  alt={activeSpecialty.fullTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-navy-900 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                  <ActiveIcon className="w-4 h-4 text-tealcare-700" />
                  <span>{activeSpecialty.statHighlight}</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Center of Excellence
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                    {activeSpecialty.fullTitle}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {activeSpecialty.overview}
                </p>

                {/* Key Procedures */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Key Procedures &amp; Treatments
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSpecialty.procedures.map((proc) => (
                      <div
                        key={proc}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{proc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lead Specialist + CTA */}
                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5 text-tealcare-700" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">
                        Department Lead
                      </div>
                      <button
                        type="button"
                        onClick={() => onViewDoctor(activeSpecialty.id)}
                        className="text-sm font-bold text-navy-900 hover:text-tealcare-700 transition-colors"
                      >
                        {activeSpecialty.leadDoctorName}
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookDepartment(
                        activeSpecialty.id,
                        activeSpecialty.leadDoctorId
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-sm hover:shadow-md transition-all"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book {activeSpecialty.name} Consult</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
