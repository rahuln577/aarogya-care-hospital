import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  HeartPulse,
  Bone,
  Brain,
  Ribbon,
  Baby,
  Cpu,
  Star,
  CalendarCheck,
  BriefcaseMedical,
  Clock,
} from 'lucide-react';
import Hero from '../components/Hero';
import QuickActionBar from '../components/QuickActionBar';
import AchievementsSection from '../components/AchievementsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { SPECIALTIES, DOCTORS } from '../data/hospitalData';

const ICON_MAP = { HeartPulse, Bone, Brain, Ribbon, Baby, Cpu };

export default function HomePage({
  onOpenBooking,
  onBookDoctor,
  onOpenLabModal,
  onOpenEmergency,
  onOpenPackagesModal,
}) {
  const navigate = useNavigate();
  const featuredDoctors = DOCTORS.slice(0, 4);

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

      {/* Featured Specialties Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
                Centers of Excellence
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
                Explore Our Clinical Institutes
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                Dedicated super-specialty departments delivering integrated tertiary
                and quaternary care.
              </p>
            </div>
            <Link
              to="/specialties"
              className="inline-flex items-center gap-2 text-sm font-bold text-tealcare-700 hover:text-navy-900 transition-colors shrink-0"
            >
              <span>View All Specialties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIALTIES.map((spec) => {
              const Icon = ICON_MAP[spec.icon] || HeartPulse;
              return (
                <Link
                  key={spec.id}
                  to={`/specialties?dept=${spec.id}`}
                  className="group p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-tealcare-400 hover:shadow-elevated transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 text-tealcare-700 group-hover:bg-navy-900 group-hover:text-sky-300 flex items-center justify-center transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold text-tealcare-800 bg-tealcare-50 px-2.5 py-1 rounded-full">
                        {spec.statHighlight}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-navy-900 group-hover:text-tealcare-700 transition-colors">
                      {spec.fullTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {spec.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-navy-900">
                    <span>Explore Procedures &amp; Lead</span>
                    <ArrowRight className="w-4 h-4 text-tealcare-700 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Specialists Preview */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
                Medical Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
                Consult Our Senior Specialists
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                Book same-day in-person or video consultations with internationally
                trained doctors.
              </p>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-bold text-tealcare-700 hover:text-navy-900 transition-colors shrink-0"
            >
              <span>View All {DOCTORS.length} Specialists</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative h-52 bg-slate-100 overflow-hidden">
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
                  <div className="absolute top-3 right-3 bg-navy-900/90 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{doc.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-extrabold text-navy-900">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-tealcare-700 mt-0.5">
                    {doc.role}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <BriefcaseMedical className="w-3.5 h-3.5 text-sky-600" />
                      <span>{doc.experience}+ Years Experience</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Next: {doc.nextAvailable}</span>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-navy-900">
                      ₹{doc.fee}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-navy-900 hover:bg-tealcare-700 transition-colors"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      <span>Book Consult</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Bottom CTA Banner */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-tealcare-800 text-white p-8 sm:p-12 shadow-elevated flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to Schedule Your Visit?
              </h2>
              <p className="text-slate-200 mt-2 text-sm sm:text-base">
                Book an in-person OPD slot or HD video consultation with instant
                confirmation and zero waiting room hassle.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/appointments"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-navy-950 bg-sky-400 hover:bg-sky-300 transition-colors shadow-sm"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Go to Booking Hub</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <span>Our Technology</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
