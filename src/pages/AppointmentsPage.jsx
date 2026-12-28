import React from 'react';
import {
  Calendar,
  Clock,
  Building2,
  Video,
  Trash2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import BookingSection from '../components/BookingSection';

export default function AppointmentsPage({
  appointments,
  onAppointmentCreated,
  onCancelAppointment,
  onViewAppointments,
}) {
  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb="Appointments"
        title="Book & Manage Appointments"
        subtitle="Reserve an in-person OPD slot at our Bellandur campus or an online video consultation with instant confirmation."
      />

      <BookingSection
        onAppointmentCreated={onAppointmentCreated}
        onViewAppointments={onViewAppointments}
        appointmentCount={appointments.length}
      />

      {/* Saved Appointments Ledger */}
      <section className="py-12 sm:py-16 bg-white border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Your Upcoming Visits ({appointments.length})
            </h2>
            <p className="text-xs sm:text-sm text-ink-subtle mt-1">
              Confirmed bookings are stored locally in your browser for this demo.
            </p>
          </div>

          {appointments.length === 0 ? (
            <div className="bg-porcelain rounded-xl border border-hairline p-8 text-center text-sm text-ink-muted">
              No appointments booked yet. Complete the form above to schedule your
              visit.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-porcelain rounded-xl border border-hairline p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-ink bg-white border border-hairline px-2.5 py-0.5 rounded tabular-nums">
                        {apt.id}
                      </span>
                      <span className="text-[11px] font-semibold text-clinical-700 bg-clinical-50 border border-clinical-200 px-2 py-0.5 rounded">
                        {apt.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelAppointment(apt.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>

                  <div>
                    <div className="font-serif text-lg font-semibold text-ink">
                      {apt.doctorName}
                    </div>
                    <div className="text-xs font-medium text-clinical-700 tabular-nums">
                      {apt.departmentName} • ₹{apt.fee}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-hairline space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-center gap-2 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-ink-subtle" />
                      <span className="font-medium text-ink">{apt.date}</span>
                      <span>•</span>
                      <Clock className="w-3.5 h-3.5 text-ink-subtle" />
                      <span className="font-medium text-ink">{apt.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {apt.consultType === 'Video Consultation' ? (
                        <Video className="w-3.5 h-3.5 text-ink-subtle" />
                      ) : (
                        <Building2 className="w-3.5 h-3.5 text-ink-subtle" />
                      )}
                      <span>
                        {apt.consultType} •{' '}
                        <strong className="text-ink">{apt.patientName}</strong>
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
