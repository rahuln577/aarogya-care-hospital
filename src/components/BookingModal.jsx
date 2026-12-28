import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import BookingForm from './BookingForm';
import { useLanguage } from '../context/LanguageContext';

export default function BookingModal({
  isOpen,
  onClose,
  initialDepartmentId,
  initialDoctorId,
  onAppointmentCreated,
  onViewAppointments,
}) {
  const { t } = useLanguage();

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A22]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-elevated border border-hairline"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-hairline">
          <div>
            <h2
              id="booking-modal-title"
              className="font-serif text-xl font-semibold text-ink"
            >
              {t.booking.modalTitle}
            </h2>
            <p className="text-xs text-ink-subtle mt-0.5">
              {t.booking.modalSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-ink-subtle hover:text-ink hover:bg-sand transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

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
