import React, { useEffect } from 'react';
import { X, Calendar, Clock, Building2, Video, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AppointmentsModal({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment,
  onBookNew,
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
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#111A22]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t.appointmentsDrawer.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md h-full bg-white shadow-elevated border-l border-hairline flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t.appointmentsDrawer.title}
            </h2>
            <p className="text-xs text-ink-subtle mt-0.5 tabular-nums">
              {appointments.length}{' '}
              {appointments.length === 1
                ? t.appointmentsDrawer.singular
                : t.appointmentsDrawer.plural}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-ink-subtle hover:text-ink hover:bg-sand transition-colors"
            aria-label="Close appointments drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-12 px-4">
              <p className="font-serif text-lg font-semibold text-ink">
                {t.appointmentsDrawer.emptyTitle}
              </p>
              <p className="text-sm text-ink-muted mt-1">
                {t.appointmentsDrawer.emptySub}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
              >
                {t.appointmentsDrawer.bookConsult}
              </button>
            </div>
          ) : (
            appointments.map((apt) => (
              <div
                key={apt.id}
                className="rounded-xl border border-hairline bg-porcelain p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-ink bg-white border border-hairline px-2 py-0.5 rounded tabular-nums">
                      {apt.id}
                    </span>
                    <span className="text-[11px] font-semibold text-clinical-700 bg-clinical-50 border border-clinical-200 px-2 py-0.5 rounded">
                      {t.booking.statusConfirmed}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(apt.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.booking.cancel}</span>
                  </button>
                </div>

                <div>
                  <div className="font-serif text-base font-semibold text-ink">
                    {apt.doctorName}
                  </div>
                  <div className="text-xs font-medium text-clinical-700 tabular-nums">
                    {apt.departmentName} • ₹{apt.fee}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-ink-muted pt-2.5 border-t border-hairline">
                  <div className="flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-ink-subtle" />
                    <span className="font-medium text-ink">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-ink-subtle" />
                    <span className="font-medium text-ink">{apt.timeSlot}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    {apt.consultMode === 'video' ||
                    apt.consultType === 'Video Consultation' ? (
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
            ))
          )}
        </div>

        {appointments.length > 0 && (
          <div className="p-4 border-t border-hairline bg-porcelain">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNew();
              }}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
            >
              {t.appointmentsDrawer.bookAnother}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
