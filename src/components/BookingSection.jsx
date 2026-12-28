import React from 'react';
import { PhoneCall, Clock, CreditCard, ClipboardList } from 'lucide-react';
import BookingForm from './BookingForm';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function BookingSection({
  onAppointmentCreated,
  onViewAppointments,
  appointmentCount,
}) {
  return (
    <section className="py-12 sm:py-16 bg-porcelain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Patient Guide */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-hairline rounded-xl p-6 space-y-5 shadow-card">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Before your visit
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">
                      Priority OPD Check-in
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                      Arrive 10 minutes before your slot at our Bellandur reception,
                      or join via the HD video link sent 15 minutes prior.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">
                      Cashless Insurance &amp; TPAs
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                      Empaneled with 45+ corporate insurers. Carry your e-card and
                      photo ID for pre-authorization.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-start gap-3">
                  <PhoneCall className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-ink-subtle">
                      Appointment Desk (7 AM – 10 PM)
                    </div>
                    <div className="text-base font-bold text-ink tabular-nums mt-0.5">
                      {HOSPITAL_INFO.appointmentDesk}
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
                <span>View My Saved Visits ({appointmentCount})</span>
              </button>
            )}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl border border-hairline shadow-card p-6 sm:p-8">
              <div className="pb-4 mb-6 border-b border-hairline">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Schedule an Appointment
                </h2>
                <p className="text-xs text-ink-subtle mt-1">
                  Select your department, preferred specialist, and time slot below.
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
