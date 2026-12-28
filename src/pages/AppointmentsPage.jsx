import React from 'react';
import {
  CalendarCheck,
  Calendar,
  Clock,
  Building2,
  Video,
  Trash2,
  ClipboardList,
} from 'lucide-react';
import BookingSection from '../components/BookingSection';

export default function AppointmentsPage({
  appointments,
  onAppointmentCreated,
  onCancelAppointment,
  onViewAppointments,
}) {
  return (
    <div className="animate-fade-in">
      {/* Page Banner */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
            <CalendarCheck className="w-4 h-4" />
            Instant Slot Confirmation
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
            Appointments &amp; Visits Hub
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Book an in-person hospital visit or HD video consultation in seconds,
            and manage your upcoming confirmed appointments below.
          </p>
        </div>
      </div>

      {/* Inline Booking Form Section */}
      <BookingSection
        onAppointmentCreated={onAppointmentCreated}
        onViewAppointments={onViewAppointments}
        appointmentCount={appointments.length}
      />

      {/* Saved Appointments Management Section */}
      <section className="py-14 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-tealcare-50 text-tealcare-700 flex items-center justify-center">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900">
                  Your Upcoming Appointments ({appointments.length})
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Saved locally in your browser for this demo session.
                </p>
              </div>
            </div>
          </div>

          {appointments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500 shadow-soft">
              You have no upcoming appointments yet. Use the form above to reserve
              your consultation slot.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-soft space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-navy-900 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">
                        {apt.id}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {apt.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelAppointment(apt.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>

                  <div>
                    <div className="text-base font-extrabold text-navy-900">
                      {apt.doctorName}
                    </div>
                    <div className="text-xs font-semibold text-tealcare-700">
                      {apt.departmentName} • ₹{apt.fee}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      <span className="font-semibold text-navy-900">
                        {apt.date}
                      </span>
                      <span className="text-slate-300">•</span>
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      <span className="font-semibold text-navy-900">
                        {apt.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {apt.consultType === 'Video Consultation' ? (
                        <Video className="w-3.5 h-3.5 text-tealcare-700" />
                      ) : (
                        <Building2 className="w-3.5 h-3.5 text-tealcare-700" />
                      )}
                      <span>
                        {apt.consultType} •{' '}
                        <strong className="text-navy-900">{apt.patientName}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
