import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PhoneCall, Menu, X, ClipboardList, MapPin, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({
  onOpenBooking,
  onOpenAppointments,
  onOpenEmergency,
  appointmentCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t, data } = useLanguage();

  const navLinks = [
    { label: t.nav.home, to: '/', end: true },
    { label: t.nav.specialties, to: '/specialties' },
    { label: t.nav.doctors, to: '/doctors' },
    { label: t.nav.appointments, to: '/appointments' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-hairline">
      {/* Institutional Utility Bar with Language Selector */}
      <div className="bg-sand border-b border-hairline text-xs text-ink-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 min-h-[36px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-clinical-700 shrink-0" />
              <span className="truncate">{t.brand.locationShort}</span>
            </span>
            <span className="hidden lg:inline text-hairline">|</span>
            <span className="hidden lg:inline truncate">{t.brand.opdShort}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="hidden md:inline tabular-nums">
              {t.brand.desk}{' '}
              <strong className="text-ink font-semibold">
                {data.hospitalInfo.appointmentDesk}
              </strong>
            </span>

            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex items-center gap-1.5 text-red-700 hover:text-red-800 font-semibold transition-colors tabular-nums"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.brand.emergencyShort}</span>
              <span>{data.hospitalInfo.emergencyNumber}</span>
            </button>

            <span className="text-hairline">|</span>

            {/* English / Kannada Language Switcher */}
            <div
              className="inline-flex items-center bg-white border border-hairline rounded-md p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="w-3.5 h-3.5 text-clinical-700 mx-1.5 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-clinical-700 text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('kn')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  lang === 'kn'
                    ? 'bg-clinical-700 text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Wordmark Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 focus:outline-none group"
          >
            <div className="w-9 h-9 rounded-lg bg-clinical-700 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path
                  d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6V4z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-serif text-xl font-semibold tracking-tight text-ink">
                {t.brand.name}
              </div>
              <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
                {t.brand.sub}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 h-full" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `h-full inline-flex items-center px-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-clinical-700 text-clinical-700 font-semibold'
                      : 'border-transparent text-ink-muted hover:text-ink hover:border-hairline'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAppointments}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-ink border border-hairline hover:bg-sand transition-colors whitespace-nowrap"
            >
              <ClipboardList className="w-4 h-4 text-clinical-700" />
              <span>{t.nav.myVisits}</span>
              {appointmentCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-semibold bg-clinical-700 text-white rounded-full tabular-nums">
                  {appointmentCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors whitespace-nowrap"
            >
              {t.nav.bookAppointment}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenAppointments}
              className="relative p-2 rounded-lg text-ink border border-hairline hover:bg-sand transition-colors"
              aria-label={t.nav.myVisits}
            >
              <ClipboardList className="w-5 h-5" />
              {appointmentCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center w-5 h-5 text-[11px] font-semibold bg-clinical-700 text-white rounded-full">
                  {appointmentCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-ink hover:bg-sand transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-hairline animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-clinical-50 text-clinical-700 font-semibold'
                      : 'text-ink-muted hover:bg-sand hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-hairline space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
              >
                {t.nav.bookAppointment}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEmergency();
                }}
                className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-red-700 bg-red-50 border border-red-200"
              >
                {t.nav.emergencyHelpline} {data.hospitalInfo.emergencyNumber}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
