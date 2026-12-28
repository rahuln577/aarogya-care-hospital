import React from 'react';
import {
  Search,
  Star,
  BriefcaseMedical,
  Languages,
  Clock,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DOCTORS as EN_DOCTORS } from '../data/hospitalData';

export default function DoctorsSection({
  selectedSpecialty,
  onSelectSpecialty,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onBookDoctor,
}) {
  const { t, data } = useLanguage();
  const doctors = data.doctors;
  const specialties = data.specialties;

  const filteredDoctors = doctors.filter((doc, idx) => {
    const matchesSpecialty =
      selectedSpecialty === 'all' || doc.specialtyId === selectedSpecialty;
    const q = searchQuery.trim().toLowerCase();
    const enDoc = EN_DOCTORS[idx] || doc;
    const matchesQuery =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.role.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q) ||
      enDoc.name.toLowerCase().includes(q) ||
      enDoc.specialty.toLowerCase().includes(q);
    return matchesSpecialty && matchesQuery;
  });

  return (
    <section className="py-12 sm:py-16 bg-porcelain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-hairline rounded-xl p-4 sm:p-5 mb-8 space-y-4 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.doctors.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:bg-white focus:border-clinical-700"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-subtle hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-xs text-ink-subtle tabular-nums">
              {t.doctors.showing}{' '}
              <strong className="text-ink font-semibold">
                {filteredDoctors.length}
              </strong>{' '}
              {t.doctors.of} {doctors.length} {t.doctors.specialistsWord}
            </div>
          </div>

          {/* Specialty Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-hairline">
            <button
              type="button"
              onClick={() => onSelectSpecialty('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                selectedSpecialty === 'all'
                  ? 'bg-clinical-700 text-white border-clinical-700'
                  : 'bg-white text-ink-muted border-hairline hover:border-ink/40 hover:text-ink'
              }`}
            >
              {t.doctors.allSpecialties} ({doctors.length})
            </button>
            {specialties.map((spec) => {
              const count = doctors.filter((d) => d.specialtyId === spec.id).length;
              const active = selectedSpecialty === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => onSelectSpecialty(spec.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-clinical-700 text-white border-clinical-700'
                      : 'bg-white text-ink-muted border-hairline hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {spec.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-xl border border-hairline p-12 text-center">
            <p className="font-serif text-xl font-semibold text-ink">
              {t.doctors.noMatchTitle}
            </p>
            <p className="text-sm text-ink-muted mt-1.5">
              {t.doctors.noMatchSub}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectSpecialty('all');
                onSearchChange('');
              }}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
            >
              {t.doctors.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="bg-white rounded-xl border border-hairline shadow-card hover:shadow-soft transition-shadow flex flex-col overflow-hidden"
              >
                <div className="h-56 bg-sand overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className={`w-full h-full object-cover ${
                      doc.imagePosition || 'object-top'
                    }`}
                    loading="lazy"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-clinical-700">
                      {doc.specialty}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-ink tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {doc.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-ink mt-1.5 leading-snug">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-ink-muted mt-0.5">
                    {doc.role}
                  </p>
                  <p className="text-xs text-ink-subtle mt-2 line-clamp-2">
                    {doc.qualifications}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-center gap-2">
                      <BriefcaseMedical className="w-3.5 h-3.5 text-ink-subtle shrink-0" />
                      <span>
                        {doc.experience}
                        {t.doctors.yearsExpPlus}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Languages className="w-3.5 h-3.5 text-ink-subtle shrink-0" />
                      <span className="truncate">{doc.languages.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-clinical-700 font-medium">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {t.home.nextPrefix} {doc.nextAvailable}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-ink-subtle">
                        {t.doctors.opdFee}
                      </div>
                      <div className="text-sm font-semibold text-ink tabular-nums">
                        ₹{doc.fee}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc)}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      {t.doctors.bookConsult}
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
