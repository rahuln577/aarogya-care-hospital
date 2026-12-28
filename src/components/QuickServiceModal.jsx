import React, { useEffect } from 'react';
import {
  X,
  PhoneCall,
  Ambulance,
  MapPin,
  Clock,
  FlaskConical,
  HeartHandshake,
  CheckCircle2,
  Home,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  HEALTH_PACKAGES,
  LAB_TESTS,
} from '../data/hospitalData';

export default function QuickServiceModal({ mode, onClose, onActionToast }) {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-elevated border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Emergency Mode */}
        {mode === 'emergency' && (
          <div>
            <div className="bg-gradient-to-r from-red-700 to-red-600 text-white px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                  <Ambulance className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold">
                    24/7 Emergency &amp; Trauma Care
                  </h2>
                  <p className="text-xs text-red-100">
                    Rapid ACLS Ambulance Dispatch • Bengaluru
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-white/15 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-2xl bg-red-50 border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-red-700">
                    Emergency Toll-Free Helpline
                  </div>
                  <div className="text-3xl font-extrabold text-red-700 mt-0.5">
                    {HOSPITAL_INFO.emergencyNumber}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Average ambulance dispatch under 10 minutes across East &amp; South
                    Bengaluru.
                  </div>
                </div>
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyNumber}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onActionToast(
                      'Emergency Desk Connected',
                      `Demo: Dialing 24/7 Emergency Helpline ${HOSPITAL_INFO.emergencyNumber}.`
                    );
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-colors shrink-0"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call 1066 Now</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="font-bold text-navy-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-tealcare-700" />
                    Code Stroke &amp; Cardiac Ready
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Dedicated Cath Lab &amp; Neuro-ICU teams on standby 24 hours a day.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="font-bold text-navy-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-tealcare-700" />
                    Emergency Entrance
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Gate 1 (Trauma Bay), {HOSPITAL_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lab Test Mode */}
        {mode === 'lab' && (
          <div>
            <div className="sticky top-0 z-10 bg-white px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-tealcare-50 text-tealcare-700 flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-navy-900">
                    NABL Diagnostics &amp; Lab Tests
                  </h2>
                  <p className="text-xs text-slate-500">
                    Home sample collection available from 6:30 AM across Bengaluru
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3">
              {LAB_TESTS.map((test) => (
                <div
                  key={test.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-tealcare-300 transition-all"
                >
                  <div>
                    <div className="font-bold text-navy-900 text-sm">
                      {test.name}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                      <span>Report: {test.tat}</span>
                      {test.homeCollection && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <Home className="w-3.5 h-3.5" />
                          Home Collection
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-base font-extrabold text-navy-900">
                      {test.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onActionToast(
                          'Lab Test Requested',
                          `${test.name} (${test.price}) added! Our phlebotomy team will call to confirm your pickup time.`
                        );
                        onClose();
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-navy-900 hover:bg-tealcare-700 transition-colors"
                    >
                      Book Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Health Packages Mode */}
        {mode === 'packages' && (
          <div>
            <div className="sticky top-0 z-10 bg-white px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-navy-900">
                    Preventive Health Packages
                  </h2>
                  <p className="text-xs text-slate-500">
                    Comprehensive screenings with same-day physician consultation
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {HEALTH_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-slate-200 p-5 hover:border-tealcare-400 transition-all bg-white shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-tealcare-700 bg-tealcare-50 px-2.5 py-0.5 rounded-full">
                        {pkg.badge} • {pkg.testsCount}
                      </span>
                      <h3 className="text-base font-extrabold text-navy-900 mt-1.5">
                        {pkg.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-extrabold text-navy-900">
                        {pkg.price}
                      </div>
                      <div className="text-xs text-slate-400 line-through">
                        {pkg.originalPrice}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pkg.includes.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onActionToast(
                          'Health Package Reserved',
                          `${pkg.name} (${pkg.price}) reserved! Our wellness coordinator will confirm your fasting slot.`
                        );
                        onClose();
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 transition-all"
                    >
                      Book This Package
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
