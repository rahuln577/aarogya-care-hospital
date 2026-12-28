import React, { useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  Building2,
  Video,
  Trash2,
  ClipboardList,
  CalendarPlus,
} from 'lucide-react';

export default function AppointmentsModal({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment,
  onBookNew,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-navy-950/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="My Appointments"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg h-full bg-white shadow-elevated flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tealcare-50 text-tealcare-700 flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-navy-900">
                My Appointments
              </h2>
              <p className="text-xs text-slate-500">
                {appointments.length}{' '}
                {appointments.length === 1 ? 'booked visit' : 'booked visits'} saved
                locally
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close appointments drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                No Appointments Yet
              </h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                Book an in-person or video consultation with our specialists and your
                confirmed receipt will appear here.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-navy-900 hover:bg-tealcare-700 transition-colors"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Book Consultation</span>
              </button>
            </div>
          ) : (
            appointments.map((apt) => (
              <div
                key={apt.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block font-mono text-xs font-extrabold text-navy-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md">
                      {apt.id}
                    </span>
                    <span className="ml-2 inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {apt.status}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(apt.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                    title="Cancel appointment"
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

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200/80">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-600" />
                    <span className="font-semibold text-navy-900">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    <span className="font-semibold text-navy-900">
                      {apt.timeSlot}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    {apt.consultType === 'Video Consultation' ? (
                      <Video className="w-3.5 h-3.5 text-tealcare-700" />
                    ) : (
                      <Building2 className="w-3.5 h-3.5 text-tealcare-700" />
                    )}
                    <span>
                      {apt.consultType} • Patient:{' '}
                      <strong className="text-navy-900">{apt.patientName}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {appointments.length > 0 && (
          <div className="p-4 border-t border-slate-100 bg-slate-50">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNew();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-sm transition-all"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>Book Another Appointment</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
