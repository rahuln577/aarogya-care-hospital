import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  ArrowRight,
  ShieldCheck,
  Clock,
  Star,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_IMAGE, HOSPITAL_INFO } from '../data/hospitalData';

export default function Hero({ onOpenBooking }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F9FC] to-[#E9F5F6] pt-10 pb-24 lg:pt-16 lg:pb-32"
    >
      {/* Subtle Decorative Ambient Blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-tealcare-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200/80 shadow-sm text-xs sm:text-sm font-semibold text-navy-900">
              <Sparkles className="w-4 h-4 text-sky-500" />
              <span>Bengaluru’s Trusted Multi-Specialty Center</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-navy-900 leading-[1.12] text-balance">
              Advanced Medicine.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tealcare-700 to-sky-500">
                Compassionate Care.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Experience world-class clinical expertise across 15+ super-specialties,
              Da Vinci robotic precision, and warm patient-first recovery—all under one
              roof at {HOSPITAL_INFO.fullName}.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-elevated hover:-translate-y-0.5 transition-all"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book an Appointment</span>
              </button>

              <Link
                to="/specialties"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-navy-900 bg-white border border-slate-200 hover:border-tealcare-400 hover:bg-tealcare-50/40 shadow-sm transition-all"
              >
                <span>Explore Specialties</span>
                <ArrowRight className="w-4 h-4 text-tealcare-700" />
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200/80">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">NABH &amp; JCI</div>
                  <div className="text-xs text-slate-500">Global Safety Standards</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">Same-Day Slots</div>
                  <div className="text-xs text-slate-500">In-Person &amp; Video</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">Bellandur, BLR</div>
                  <div className="text-xs text-slate-500">Outer Ring Road</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border-4 border-white bg-slate-100 aspect-[4/3]">
              <img
                src={HERO_IMAGE}
                alt="Modern clinical lobby and patient care corridor at Aarogya Care Multi-Specialty Hospital"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />

              {/* Bottom Caption inside image */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 fill-emerald-500 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-navy-900">
                      4.9 / 5.0 Patient Rating
                    </div>
                    <div className="text-xs text-slate-500">
                      Based on 18,400+ verified reviews
                    </div>
                  </div>
                </div>

                <div className="bg-navy-900/90 backdrop-blur-md text-white rounded-2xl px-4 py-2.5 shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    24/7 Emergency &amp; Trauma
                  </div>
                  <div className="text-sm font-bold mt-0.5">Avg. Triage &lt; 5 Mins</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
