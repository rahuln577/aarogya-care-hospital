import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const { t, data } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      onSubscribe(false, t.toasts.newsletterInvalidMsg);
      return;
    }
    setEmail('');
    onSubscribe(
      true,
      t.toasts.newsletterSubscribedMsg.replace('{email}', trimmed)
    );
  };

  return (
    <footer className="bg-footerbg text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Health Bulletin */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-9 h-9 rounded-lg bg-clinical-700 flex items-center justify-center">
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
                <div className="font-serif text-xl font-semibold text-white">
                  {t.brand.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-slate-400">
                  {t.brand.sub}
                </div>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.aboutText}
            </p>

            <form onSubmit={handleSubmit} className="space-y-2 pt-1">
              <label
                htmlFor="newsletter-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                {t.footer.bulletinLabel}
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailPlaceholder}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#1A2632] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-clinical-600"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-clinical-700 hover:bg-clinical-600 text-white font-semibold text-sm transition-colors shrink-0"
                >
                  {t.footer.subscribeBtn}
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Patient Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans-heading text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.patientCare}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: t.nav.home, to: '/' },
                { label: t.nav.specialties, to: '/specialties' },
                { label: t.nav.doctors, to: '/doctors' },
                { label: t.nav.appointments, to: '/appointments' },
                { label: t.nav.about, to: '/about' },
                { label: t.nav.contact, to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Institutes */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans-heading text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.institutes}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {data.specialties.map((spec) => (
                <li key={spec.id}>
                  <Link
                    to={`/specialties?dept=${spec.id}`}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{spec.fullTitle}</span>
                    <ArrowRight className="w-3 h-3 opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Campus & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans-heading text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.campus}
            </h3>

            <div className="rounded-lg bg-red-950/60 border border-red-900/80 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-red-300">
                {t.footer.traumaTitle}
              </div>
              <div className="text-xl font-bold text-white mt-0.5 flex items-center gap-2 tabular-nums">
                <PhoneCall className="w-4 h-4 text-red-400" />
                <span>{data.hospitalInfo.emergencyNumber}</span>
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <span>{data.hospitalInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <PhoneCall className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{data.hospitalInfo.appointmentDesk}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{data.hospitalInfo.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <div className="text-xs space-y-0.5 text-slate-400">
                  <div className="text-slate-200 font-medium">
                    {t.contact.emergencyPrefix} {data.hospitalInfo.hours.emergency}
                  </div>
                  <div>{data.hospitalInfo.hours.opd}</div>
                  <div>{data.hospitalInfo.hours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>{t.footer.copyright}</div>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              {t.footer.accreditations}
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              {t.footer.patientRights}
            </Link>
            <Link to="/appointments" className="hover:text-white transition-colors">
              {t.footer.appointments}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
