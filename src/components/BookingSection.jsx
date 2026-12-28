import React from 'react';
import { PhoneCall, Clock, CreditCard, ClipboardList } from 'lucide-react';
import BookingForm from './BookingForm';
import { useLanguage } from '../context/LanguageContext';

export default function BookingSection({
  onAppointmentCreated,
  onViewAppointments,
  appointmentCount,
}) {
  const { t, data } = useLanguage();

  return (
    <section className="py-12 sm:py-16 bg-porcelain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-hairline rounded-xl p-6 space-y-5 shadow-card">
              <h2 className="font-serif text-xl font-semibold text-ink">
                {t.booking.beforeVisit}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">
                      {t.booking.priorityTitle}
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                      {t.booking.priorityDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">
                      {t.booking.insuranceTitle}
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                      {t.booking.insuranceDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-start gap-3">
                  <PhoneCall className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-ink-subtle">
                      {t.booking.deskLabel}
                    </div>
                    <div className="text-base font-bold text-ink tabular-nums mt-0.5">
                      {data.hospitalInfo.appointmentDesk}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {appointmentCount > 0 && (
              <button
                type="button"
                onClick={onViewAppointments}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-clinical-700 bg-clinical-50 border border-clinical-200 hover:bg-clinical-100 transition-colors"
              >
                <ClipboardList className="w-4 h-4" />
                <span>
                  {t.booking.viewSavedVisits} ({appointmentCount})
                </span>
              </button>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl border border-hairline shadow-card p-6 sm:p-8">
              <div className="pb-4 mb-6 border-b border-hairline">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {t.booking.scheduleTitle}
                </h2>
                <p className="text-xs text-ink-subtle mt-1">
                  {t.booking.scheduleSub}
                </p>
              </div>

              <BookingForm
                onAppointmentCreated={onAppointmentCreated}
                onViewAppointments={onViewAppointments}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
