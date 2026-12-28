import React from 'react';
import {
  Search,
  Star,
  BriefcaseMedical,
  Languages,
  CalendarCheck,
  Clock,
  X,
} from 'lucide-react';
import { DOCTORS, SPECIALTIES } from '../data/hospitalData';

export default function DoctorsSection({
  selectedSpecialty,
  onSelectSpecialty,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onBookDoctor,
}) {
  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSpecialty =
      selectedSpecialty === 'all' || doc.specialtyId === selectedSpecialty;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.role.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q);
    return matchesSpecialty && matchesQuery;
  });

  return (
    <section id="doctors" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
              Our Medical Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
              Meet Our World-Class Specialists
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Filter by department or search by name to book an in-person or video
              consultation directly with our senior consultants.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search doctor, specialty, degree..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-tealcare-600 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-lg"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Specialty Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => onSelectSpecialty('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selectedSpecialty === 'all'
                ? 'bg-navy-900 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-tealcare-400 hover:text-navy-900'
            }`}
          >
            All Specialties ({DOCTORS.length})
          </button>
          {SPECIALTIES.map((spec) => {
            const count = DOCTORS.filter((d) => d.specialtyId === spec.id).length;
            const active = selectedSpecialty === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => onSelectSpecialty(spec.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-tealcare-400 hover:text-navy-900'
                }`}
              >
                {spec.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-soft">
            <p className="text-lg font-bold text-navy-900">
              No doctors matched your filter
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search or selecting &ldquo;All Specialties&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectSpecialty('all');
                onSearchChange('');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-navy-900 hover:bg-navy-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Photo */}
                <div className="relative h-56 bg-slate-100 overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className={`w-full h-full object-cover ${
                      doc.imagePosition || 'object-top'
                    } group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-navy-900 shadow-sm">
                    {doc.specialty}
                  </div>
                  <div className="absolute top-3 right-3 bg-navy-900/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{doc.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-extrabold text-navy-900 leading-snug">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-tealcare-700 mt-0.5">
                    {doc.role}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                    {doc.qualifications}
                  </p>

                  <div className="mt-4 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <BriefcaseMedical className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>
                        <strong className="text-navy-900">{doc.experience}+ Years</strong>{' '}
                        Experience
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Languages className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span className="truncate">{doc.languages.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-emerald-700 font-semibold">
                        Next: {doc.nextAvailable}
                      </span>
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="mt-auto pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-slate-400 font-medium">
                        Consultation
                      </div>
                      <div className="text-sm font-extrabold text-navy-900">
                        ₹{doc.fee}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white bg-navy-900 hover:bg-tealcare-700 transition-colors shadow-sm"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
