import React from 'react';
import {
  PhoneCall,
  ShieldCheck,
  Clock,
  CreditCard,
  ClipboardList,
} from 'lucide-react';
import BookingForm from './BookingForm';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function BookingSection({
  onAppointmentCreated,
  onViewAppointments,
  appointmentCount,
}) {
  return (
    <section id="booking" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-tealcare-700 bg-tealcare-50 px-3 py-1 rounded-full">
                Instant Online Booking
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-3">
                Book Your Consultation in 60 Seconds
              </h2>
              <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
                Skip the waiting room queue. Choose your preferred specialist,
                consultation mode, and time slot with instant confirmation.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">
                    Zero Waiting Guarantee
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Priority check-in at our Bellandur OPD desk or HD video link sent
                    15 minutes prior.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">
                    Cashless Insurance Desk
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Empaneled with 45+ major TPAs &amp; corporate health insurers.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-navy-900 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 text-sky-300 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-sky-200 font-semibold">
                    Need help choosing a doctor?
                  </div>
                  <div className="text-base font-extrabold mt-0.5">
                    {HOSPITAL_INFO.appointmentDesk}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Patient Care Coordinators • 7 AM – 10 PM
                  </div>
                </div>
              </div>
            </div>

            {appointmentCount > 0 && (
              <button
                type="button"
                onClick={onViewAppointments}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-navy-900 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors"
              >
                <ClipboardList className="w-4 h-4 text-emerald-700" />
                <span>View My Saved Appointments ({appointmentCount})</span>
              </button>
            )}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-elevated p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-extrabold text-navy-900">
                    Schedule an Appointment
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    All fields marked * are required for booking confirmation.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                  <ShieldCheck className="w-4 h-4" />
                  100% Private &amp; Secure
                </span>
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
