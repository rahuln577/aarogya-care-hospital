import React, { useState, useEffect } from 'react';
import { Check, UserCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SpecialtiesSection({
  onBookDepartment,
  onViewDoctor,
  initialSpecialtyId,
}) {
  const { t, data } = useLanguage();
  const specialties = data.specialties;
  const [selectedId, setSelectedId] = useState(
    initialSpecialtyId || specialties[0].id
  );

  useEffect(() => {
    if (
      initialSpecialtyId &&
      specialties.some((s) => s.id === initialSpecialtyId)
    ) {
      setSelectedId(initialSpecialtyId);
    }
  }, [initialSpecialtyId, specialties]);

  const activeSpecialty =
    specialties.find((s) => s.id === selectedId) || specialties[0];

  return (
    <section className="py-12 sm:py-16 bg-porcelain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Directory List */}
          <div className="lg:col-span-4 bg-white border border-hairline rounded-xl overflow-hidden divide-y divide-hairline">
            {specialties.map((spec) => {
              const isSelected = spec.id === activeSpecialty.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedId(spec.id)}
                  className={`w-full text-left px-5 py-4 transition-colors flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-clinical-50 border-l-4 border-l-clinical-700'
                      : 'hover:bg-porcelain border-l-4 border-l-transparent'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        isSelected ? 'text-clinical-700' : 'text-ink'
                      }`}
                    >
                      {spec.name}
                    </div>
                    <div className="text-xs text-ink-subtle mt-0.5">
                      {spec.fullTitle}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-ink-subtle shrink-0 mt-0.5 tabular-nums">
                    {spec.procedures.length} {t.specialties.proceduresCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Detail Sheet */}
          <div className="lg:col-span-8">
            <div
              key={activeSpecialty.id}
              className="animate-fade-in bg-white border border-hairline rounded-xl overflow-hidden shadow-card"
            >
              <div className="aspect-[16/7] bg-sand overflow-hidden border-b border-hairline">
                <img
                  src={activeSpecialty.image}
                  alt={activeSpecialty.fullTitle}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-hairline">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clinical-700">
                      {activeSpecialty.name} {t.specialties.instituteSuffix}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                      {activeSpecialty.fullTitle}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-ink-muted bg-sand px-3 py-1 rounded-md border border-hairline">
                    {activeSpecialty.statHighlight}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {activeSpecialty.overview}
                </p>

                <div>
                  <h3 className="font-sans-heading text-xs font-semibold uppercase tracking-[0.1em] text-ink-subtle mb-3">
                    {t.specialties.keyProcedures}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSpecialty.procedures.map((proc) => (
                      <li
                        key={proc}
                        className="flex items-start gap-2.5 text-sm text-ink bg-porcelain border border-hairline/80 rounded-lg px-3.5 py-2.5"
                      >
                        <Check className="w-4 h-4 text-clinical-700 shrink-0 mt-0.5" />
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-clinical-700 shrink-0" />
                    <div>
                      <div className="text-xs text-ink-subtle">
                        {t.specialties.departmentLead}
                      </div>
                      <button
                        type="button"
                        onClick={() => onViewDoctor(activeSpecialty.id)}
                        className="text-sm font-semibold text-ink hover:text-clinical-700 inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{activeSpecialty.leadDoctorName}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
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
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                  >
                    {t.specialties.bookDeptPrefix
                      ? `${t.specialties.bookDeptPrefix} ${activeSpecialty.name} ${t.specialties.bookDeptSuffix}`
                      : `${activeSpecialty.name} ${t.specialties.bookDeptSuffix}`}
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
