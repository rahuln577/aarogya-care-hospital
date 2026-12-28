import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Clock, BriefcaseMedical } from 'lucide-react';
import Hero from '../components/Hero';
import QuickActionBar from '../components/QuickActionBar';
import AchievementsSection from '../components/AchievementsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({
  onOpenBooking,
  onBookDoctor,
  onOpenLabModal,
  onOpenEmergency,
  onOpenPackagesModal,
}) {
  const navigate = useNavigate();
  const { t, data } = useLanguage();
  const featuredDoctors = data.doctors.slice(0, 4);

  return (
    <div className="animate-fade-in">
      <Hero onOpenBooking={onOpenBooking} />

      <QuickActionBar
        onFindDoctor={() => navigate('/doctors?focus=search')}
        onOpenLabModal={onOpenLabModal}
        onOpenEmergency={onOpenEmergency}
        onOpenPackagesModal={onOpenPackagesModal}
      />

      <AchievementsSection />

      {/* Centers of Excellence */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clinical-700">
                {t.home.specEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-1.5">
                {t.home.specTitle}
              </h2>
            </div>
            <Link
              to="/specialties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinical-700 hover:text-clinical-800 shrink-0"
            >
              <span>{t.home.allSpecialties}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline rounded-xl overflow-hidden">
            {data.specialties.map((spec) => (
              <Link
                key={spec.id}
                to={`/specialties?dept=${spec.id}`}
                className="group bg-white hover:bg-porcelain p-6 sm:p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle mb-3">
                    <span className="font-semibold text-clinical-700 uppercase tracking-wider">
                      {spec.name}
                    </span>
                    <span className="tabular-nums">{spec.statHighlight}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-clinical-700 transition-colors">
                    {spec.fullTitle}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                    {spec.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline/70 flex items-center justify-between text-xs font-semibold text-ink">
                  <span>
                    {t.home.leadPrefix} {spec.leadDoctorName}
                  </span>
                  <ArrowRight className="w-4 h-4 text-clinical-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Specialists */}
      <section className="py-16 sm:py-20 bg-porcelain border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clinical-700">
                {t.home.docEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-1.5">
                {t.home.docTitle}
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinical-700 hover:text-clinical-800 shrink-0"
            >
              <span>
                {t.home.browseAllDoctors.replace('{count}', data.doctors.length)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="bg-white rounded-xl border border-hairline shadow-card hover:shadow-soft transition-shadow flex flex-col overflow-hidden"
              >
                <div className="relative h-56 bg-sand overflow-hidden">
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
                  <p className="text-xs text-ink-muted mt-1">{doc.role}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-center gap-1.5">
                      <BriefcaseMedical className="w-3.5 h-3.5 text-ink-subtle" />
                      <span>
                        {doc.experience} {t.home.yearsExp}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-clinical-700 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {t.home.nextPrefix} {doc.nextAvailable}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink tabular-nums">
                      ₹{doc.fee}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc)}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      {t.home.bookConsult}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Grounded Bottom Call-to-Action */}
      <section className="py-14 bg-sand border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
              {t.home.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1.5">
              {t.home.ctaSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/appointments"
              className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
            >
              {t.home.scheduleVisit}
            </Link>
            <Link
              to="/about"
              className="px-5 py-3 rounded-lg text-sm font-semibold text-ink bg-white border border-hairline hover:border-ink/40 transition-colors"
            >
              {t.home.ourInfrastructure}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
