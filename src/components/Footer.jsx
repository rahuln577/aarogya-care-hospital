import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { HOSPITAL_INFO, SPECIALTIES } from '../data/hospitalData';

export default function Footer({ onSubscribe }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      onSubscribe(false, 'Please enter a valid email address.');
      return;
    }
    setEmail('');
    onSubscribe(
      true,
      `Subscribed ${trimmed} to Aarogya Care’s monthly health & wellness newsletter.`
    );
  };

  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-tealcare-500 to-sky-500 flex items-center justify-center shadow-sm">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-6 h-6 text-white"
                  aria-hidden="true"
                >
                  <rect x="13" y="5" width="6" height="22" rx="2" fill="currentColor" />
                  <rect x="5" y="13" width="22" height="6" rx="2" fill="currentColor" />
                </svg>
              </div>
              <div>
                <div className="text-xl font-extrabold text-white tracking-tight leading-none">
                  Aarogya<span className="text-sky-400">Care</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {HOSPITAL_INFO.tagline}
                </div>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              A 450-bed NABH &amp; JCI accredited quaternary care hospital in
              Bengaluru uniting clinical excellence with warm, patient-first
              healing.
            </p>

            {/* Newsletter Signup */}
            <form onSubmit={handleSubmit} className="space-y-2.5 pt-1">
              <label
                htmlFor="newsletter-email"
                className="block text-xs font-bold uppercase tracking-wider text-white"
              >
                Health Tips &amp; Hospital Updates
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:bg-white/15"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-navy-950 font-bold text-sm transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Join</span>
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Centers of Excellence', to: '/specialties' },
                { label: 'Find a Doctor', to: '/doctors' },
                { label: 'Book Appointment', to: '/appointments' },
                { label: 'About & Technology', to: '/about' },
                { label: 'Contact & Emergency', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Centers of Excellence */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SPECIALTIES.map((spec) => (
                <li key={spec.id}>
                  <Link
                    to={`/specialties?dept=${spec.id}`}
                    className="text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    {spec.fullTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Location
            </h3>

            <div className="rounded-2xl bg-red-600/20 border border-red-500/40 p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-red-300">
                24/7 Emergency Helpline
              </div>
              <div className="text-xl font-extrabold text-white mt-0.5 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-red-400" />
                <span>{HOSPITAL_INFO.emergencyNumber}</span>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span>{HOSPITAL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{HOSPITAL_INFO.appointmentDesk}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{HOSPITAL_INFO.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <div className="text-xs space-y-0.5 text-slate-400">
                  <div className="text-slate-200 font-semibold">
                    Emergency: {HOSPITAL_INFO.hours.emergency}
                  </div>
                  <div>{HOSPITAL_INFO.hours.opd}</div>
                  <div>{HOSPITAL_INFO.hours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              © 2026 {HOSPITAL_INFO.fullName}. All rights reserved. (Demo Frontend
              Portal)
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-white transition-colors">
              Accreditations
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Patient Support
            </Link>
            <Link to="/appointments" className="hover:text-white transition-colors">
              Appointments
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
