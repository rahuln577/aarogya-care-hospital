import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE, HOSPITAL_INFO } from '../data/hospitalData';

const QUICK_SEARCHES = [
  { label: 'Cardiology', to: '/specialties?dept=cardiology' },
  { label: 'Knee Replacement', to: '/specialties?dept=orthopedics' },
  { label: 'Stroke & Neurology', to: '/specialties?dept=neurology' },
  { label: 'Pediatrics & NICU', to: '/specialties?dept=pediatrics' },
];

export default function Hero({ onOpenBooking }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      navigate(`/doctors?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/doctors');
    }
  };

  return (
    <section className="bg-porcelain pt-10 pb-14 lg:pt-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-clinical-700">
              <ShieldCheck className="w-4 h-4" />
              <span>NABH &amp; JCI Accredited • Bengaluru</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-ink tracking-tight leading-[1.12]">
              Advanced medicine, delivered with calm and human clarity.
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              {HOSPITAL_INFO.fullName} brings together 250+ senior specialists,
              surgical robotics, and 24/7 critical care under one roof in
              Bellandur, Bengaluru.
            </p>

            {/* Mayo-style Intent-Driven Search Bar */}
            <form
              onSubmit={handleSearch}
              className="bg-white border border-hairline rounded-xl p-1.5 shadow-card focus-within:border-clinical-700 focus-within:ring-2 focus-within:ring-clinical-700/15 transition-all"
            >
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-ink-subtle ml-3 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search doctors, specialties, or treatments..."
                  className="w-full py-2.5 text-sm text-ink placeholder:text-ink-subtle bg-transparent focus:outline-none"
                  aria-label="Search doctors, specialties, or treatments"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors shrink-0"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Quick Care Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-subtle">
              <span className="font-medium text-ink-muted">Common searches:</span>
              {QUICK_SEARCHES.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="underline decoration-hairline underline-offset-4 hover:text-clinical-700 hover:decoration-clinical-700 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Direct Dual Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
              >
                Book an Appointment
              </button>
              <Link
                to="/specialties"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-ink bg-white border border-hairline hover:border-ink/40 transition-colors"
              >
                <span>Explore Specialties</span>
                <ArrowRight className="w-4 h-4 text-clinical-700" />
              </Link>
            </div>
          </div>

          {/* Right Documentary Image Column */}
          <div className="lg:col-span-6">
            <figure className="bg-white border border-hairline rounded-xl overflow-hidden shadow-soft">
              <div className="aspect-[4/3] bg-sand overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Daylit clinical corridor at Aarogya Care Multi-Specialty Hospital in Bengaluru"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span>
                  <strong className="text-ink font-semibold">
                    Bengaluru Main Campus
                  </strong>{' '}
                  • 450 Beds • 120 Smart ICU Beds
                </span>
                <span className="tabular-nums font-semibold text-clinical-700">
                  4.9 / 5.0 Patient Satisfaction
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
