import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  PhoneCall,
  CalendarCheck,
  Menu,
  X,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Specialties', to: '/specialties' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({
  onOpenBooking,
  onOpenAppointments,
  onOpenEmergency,
  appointmentCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      {/* Subtle Top Emergency & Info Strip */}
      <div className="bg-navy-900 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              NABH &amp; JCI Accredited Multi-Specialty Center • Bengaluru
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-200">
              OPD: Mon–Sat, 8:00 AM – 8:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white font-semibold px-2.5 py-0.5 rounded-full transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300"></span>
              </span>
              <span>24/7 Emergency: {HOSPITAL_INFO.emergencyNumber}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-tealcare-700 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-6 h-6 text-white"
                aria-hidden="true"
              >
                <rect x="13" y="5" width="6" height="22" rx="2" fill="currentColor" />
                <rect x="5" y="13" width="22" height="6" rx="2" fill="currentColor" />
                <path
                  d="M7 16h4.5l2-4 3 8 2-4H25"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold tracking-tight text-navy-900 leading-none">
                Aarogya<span className="text-tealcare-700">Care</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500 tracking-wide mt-0.5">
                Multi-Specialty Hospital
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-navy-900 bg-sky-50 ring-1 ring-sky-200/80'
                      : 'text-slate-600 hover:text-navy-900 hover:bg-slate-100/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAppointments}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200/80 transition-colors"
              title="View your booked appointments"
            >
              <ClipboardList className="w-4 h-4 text-tealcare-700" />
              <span>My Visits</span>
              {appointmentCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-emerald-500 text-white rounded-full">
                  {appointmentCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenAppointments}
              className="relative p-2 rounded-xl text-navy-900 bg-slate-100 hover:bg-slate-200 transition-colors"
              aria-label="View My Appointments"
            >
              <ClipboardList className="w-5 h-5" />
              {appointmentCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold bg-emerald-500 text-white rounded-full">
                  {appointmentCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-elevated animate-fade-in">
          <div className="px-4 pt-3 pb-5 space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'text-navy-900 bg-sky-50'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 shadow-sm"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEmergency();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-red-700 bg-red-50 border border-red-200"
              >
                <PhoneCall className="w-4 h-4" />
                24/7 Emergency Helpline: {HOSPITAL_INFO.emergencyNumber}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
