import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TechnologySection({ onOpenBooking }) {
  const { t, data } = useLanguage();

  return (
    <section id="technology" className="py-16 sm:py-20 bg-porcelain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clinical-700">
              {t.technology.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-1.5">
              {t.technology.title}
            </h2>
            <p className="text-ink-muted mt-2.5 text-sm sm:text-base leading-relaxed">
              {t.technology.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {data.technologies.map((tech) => (
            <article
              key={tech.id}
              className="bg-white rounded-xl border border-hairline shadow-card overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] bg-sand overflow-hidden border-b border-hairline">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-clinical-700">
                  {tech.tag}
                </span>
                <h3 className="font-serif text-xl font-semibold text-ink mt-1">
                  {tech.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mt-2 flex-1">
                  {tech.description}
                </p>

                <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap gap-x-4 gap-y-2">
                  {tech.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink"
                    >
                      <Check className="w-3.5 h-3.5 text-clinical-700" />
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Second Opinion Strip */}
        <div className="mt-10 bg-white border border-hairline rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">
              {t.technology.secondOpinionTitle}
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              {t.technology.secondOpinionSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="px-5 py-3 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors shrink-0"
          >
            {t.technology.secondOpinionBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
