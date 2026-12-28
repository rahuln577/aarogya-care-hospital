import React, { useEffect } from 'react';
import { X, CalendarCheck } from 'lucide-react';
import BookingForm from './BookingForm';

export default function BookingModal({
  isOpen,
  onClose,
  initialDepartmentId,
  initialDoctorId,
  onAppointmentCreated,
  onViewAppointments,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-elevated border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-white flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="booking-modal-title"
                className="text-lg font-extrabold text-navy-900"
              >
                Book a Doctor Consultation
              </h2>
              <p className="text-xs text-slate-500">
                Aarogya Care Multi-Specialty Hospital • Bengaluru
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <BookingForm
            initialDepartmentId={initialDepartmentId}
            initialDoctorId={initialDoctorId}
            onAppointmentCreated={onAppointmentCreated}
            onViewAppointments={() => {
              onClose();
              onViewAppointments();
            }}
            compact
          />
        </div>
      </div>
    </div>
  );
}
