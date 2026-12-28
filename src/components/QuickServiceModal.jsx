import React, { useEffect } from 'react';
import {
  X,
  PhoneCall,
  MapPin,
  Clock,
  Check,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A22]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-xl shadow-elevated border border-hairline"
        onClick={(e) => e.stopPropagation()}
      >
        {mode === 'emergency' && (
          <div>
            <div className="bg-red-700 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-semibold">
                  24/7 Emergency &amp; Trauma Care
                </h2>
                <p className="text-xs text-red-100 mt-0.5">
                  Rapid ACLS Ambulance Dispatch • Bengaluru
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/15 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-xl bg-red-50 border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-red-700">
                    Emergency Toll-Free Helpline
                  </div>
                  <div className="font-serif text-3xl font-bold text-red-700 mt-0.5 tabular-nums">
                    {HOSPITAL_INFO.emergencyNumber}
                  </div>
                  <div className="text-xs text-ink-muted mt-1">
                    Average ambulance dispatch under 10 minutes across East &amp; South
                    Bengaluru.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onActionToast(
                      'Emergency Desk Connected',
                      `Demo: Dialing 24/7 Emergency Helpline ${HOSPITAL_INFO.emergencyNumber}.`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold text-sm transition-colors shrink-0"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call 1066 Now</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-4 rounded-lg bg-porcelain border border-hairline">
                  <div className="font-semibold text-ink flex items-center gap-2">
                    <Clock className="w-4 h-4 text-clinical-700" />
                    Code Stroke &amp; Cardiac Ready
                  </div>
                  <p className="text-xs text-ink-muted mt-1">
                    Dedicated Cath Lab &amp; Neuro-ICU teams on standby 24 hours a day.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-porcelain border border-hairline">
                  <div className="font-semibold text-ink flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-clinical-700" />
                    Emergency Entrance
                  </div>
                  <p className="text-xs text-ink-muted mt-1">
                    Gate 1 (Trauma Bay), {HOSPITAL_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'lab' && (
          <div>
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-hairline flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  NABL Diagnostics &amp; Lab Tests
                </h2>
                <p className="text-xs text-ink-subtle mt-0.5">
                  Home sample collection available from 6:30 AM across Bengaluru
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-ink-subtle hover:text-ink hover:bg-sand"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 divide-y divide-hairline">
              {LAB_TESTS.map((test) => (
                <div
                  key={test.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-ink text-sm">
                      {test.name}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink-subtle mt-1">
                      <span>Report: {test.tat}</span>
                      {test.homeCollection && (
                        <span className="inline-flex items-center gap-1 text-clinical-700 font-medium">
                          <Home className="w-3.5 h-3.5" />
                          Home Collection
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-sm font-semibold text-ink tabular-nums">
                      {test.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onActionToast(
                          'Lab Test Requested',
                          `${test.name} (${test.price}) requested! Our phlebotomy desk will confirm your pickup slot.`
                        );
                        onClose();
                      }}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      Book Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'packages' && (
          <div>
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-hairline flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Preventive Health Packages
                </h2>
                <p className="text-xs text-ink-subtle mt-0.5">
                  Comprehensive screenings with same-day physician review
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-ink-subtle hover:text-ink hover:bg-sand"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {HEALTH_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-xl border border-hairline p-5 bg-porcelain"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-clinical-700">
                        {pkg.badge} • {pkg.testsCount}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-ink mt-0.5">
                        {pkg.name}
                      </h3>
                    </div>
                    <div className="text-right tabular-nums">
                      <div className="text-lg font-bold text-ink">
                        {pkg.price}
                      </div>
                      <div className="text-xs text-ink-subtle line-through">
                        {pkg.originalPrice}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pkg.includes.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs text-ink-muted"
                      >
                        <Check className="w-3.5 h-3.5 text-clinical-700 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-hairline flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onActionToast(
                          'Health Package Reserved',
                          `${pkg.name} (${pkg.price}) reserved! Our wellness coordinator will confirm your fasting slot.`
                        );
                        onClose();
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      Book Package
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
