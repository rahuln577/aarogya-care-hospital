import React, { useState, useEffect } from 'react';
import {
  Building2,
  Video,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  Loader2,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateBookingId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AC-2026-${num}`;
}

export default function BookingForm({
  initialDepartmentId = '',
  initialDoctorId = '',
  onAppointmentCreated,
  onViewAppointments,
  compact = false,
}) {
  const { t, data } = useLanguage();
  const specialties = data.specialties;
  const doctors = data.doctors;
  const timeSlots = data.timeSlots;

  const defaultDept = initialDepartmentId || specialties[0].id;
  const [departmentId, setDepartmentId] = useState(defaultDept);

  const doctorsInDept = doctors.filter((d) => d.specialtyId === departmentId);

  const [doctorId, setDoctorId] = useState(() => {
    if (initialDoctorId) return initialDoctorId;
    const first = doctors.find((d) => d.specialtyId === defaultDept);
    return first ? first.id : doctors[0].id;
  });

  const [consultMode, setConsultMode] = useState('in-person');
  const [date, setDate] = useState(getTodayISO());
  const [timeSlot, setTimeSlot] = useState(timeSlots[1].label);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (initialDepartmentId) {
      setDepartmentId(initialDepartmentId);
      const matchingDocs = doctors.filter(
        (d) => d.specialtyId === initialDepartmentId
      );
      if (
        initialDoctorId &&
        matchingDocs.some((d) => d.id === initialDoctorId)
      ) {
        setDoctorId(initialDoctorId);
      } else if (matchingDocs.length > 0) {
        setDoctorId(matchingDocs[0].id);
      }
      setConfirmedBooking(null);
    }
  }, [initialDepartmentId, initialDoctorId, doctors]);

  const handleDepartmentChange = (newDeptId) => {
    setDepartmentId(newDeptId);
    const matching = doctors.filter((d) => d.specialtyId === newDeptId);
    if (matching.length > 0) {
      setDoctorId(matching[0].id);
    }
  };

  const selectedDoctor =
    doctors.find((d) => d.id === doctorId) || doctorsInDept[0] || doctors[0];
  const selectedSpecialty =
    specialties.find((s) => s.id === departmentId) || specialties[0];

  const validate = () => {
    const nextErrors = {};
    if (!patientName.trim() || patientName.trim().length < 2) {
      nextErrors.patientName = t.booking.errName;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = t.booking.errPhone;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.booking.errEmail;
    }
    if (!date) {
      nextErrors.date = t.booking.errDate;
    }
    if (!timeSlot) {
      nextErrors.timeSlot = t.booking.errSlot;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      const booking = {
        id: generateBookingId(),
        departmentId,
        departmentName: selectedSpecialty.name,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        doctorRole: selectedDoctor.role,
        fee: selectedDoctor.fee,
        consultType:
          consultMode === 'video'
            ? t.booking.videoFull
            : t.booking.inPersonFull,
        consultMode,
        date,
        timeSlot,
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        symptoms: symptoms.trim() || 'General consultation',
        status: t.booking.statusConfirmed,
        createdAt: new Date().toISOString(),
      };

      setSubmitting(false);
      setConfirmedBooking(booking);
      onAppointmentCreated(booking);
    }, 400);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setPatientName('');
    setPhone('');
    setEmail('');
    setSymptoms('');
    setErrors({});
  };

  if (confirmedBooking) {
    return (
      <div className="animate-fade-in bg-porcelain rounded-xl border border-clinical-200 p-6 sm:p-7">
        <div className="flex items-start gap-3.5 pb-5 border-b border-hairline">
          <CheckCircle2 className="w-7 h-7 text-clinical-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-clinical-700">
              {t.booking.confirmedBadge}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-ink mt-0.5">
              {t.booking.confirmedTitle}
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              {t.booking.confirmedSub}
            </p>
          </div>
        </div>

        <div className="mt-5 bg-white rounded-lg border border-hairline p-5 space-y-3.5 text-sm">
          <div className="flex items-center justify-between pb-3 border-b border-hairline">
            <span className="text-ink-subtle font-medium">
              {t.booking.bookingRefId}
            </span>
            <span className="font-mono font-bold text-ink bg-sand px-3 py-1 rounded border border-hairline tabular-nums">
              {confirmedBooking.id}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <div className="text-xs text-ink-subtle">{t.booking.patient}</div>
              <div className="font-semibold text-ink">
                {confirmedBooking.patientName}
              </div>
              <div className="text-xs text-ink-muted tabular-nums">
                {confirmedBooking.phone}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-subtle">{t.booking.specialist}</div>
              <div className="font-semibold text-ink">
                {confirmedBooking.doctorName}
              </div>
              <div className="text-xs text-clinical-700 font-medium">
                {confirmedBooking.departmentName}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-subtle">{t.booking.dateTime}</div>
              <div className="font-semibold text-ink tabular-nums">
                {confirmedBooking.date} • {confirmedBooking.timeSlot}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-subtle">{t.booking.mode}</div>
              <div className="font-semibold text-ink tabular-nums">
                {confirmedBooking.consultType} (₹{confirmedBooking.fee})
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={onViewAppointments}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
          >
            <ClipboardList className="w-4 h-4" />
            <span>{t.booking.viewMyAppointments}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-ink bg-white border border-hairline hover:bg-sand transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.booking.bookAnother}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1.5">
            {t.booking.step1}
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={departmentId}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm font-medium text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
            >
              {specialties.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name} — {spec.fullTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1.5">
            {t.booking.step2}
          </label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm font-medium text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
          >
            {doctorsInDept.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} (₹{doc.fee} • {doc.experience} {t.booking.yrsShort})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1.5">
            {t.booking.step3}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'in-person', short: t.booking.inPerson, icon: Building2 },
              { value: 'video', short: t.booking.videoCall, icon: Video },
            ].map(({ value, short, icon: Icon }) => {
              const active = consultMode === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setConsultMode(value)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-clinical-700 text-white border-clinical-700'
                      : 'bg-porcelain text-ink-muted border-hairline hover:bg-white hover:text-ink'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{short}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1.5">
            {t.booking.step4}
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              min={getTodayISO()}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: '' }));
              }}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm font-medium text-ink focus:outline-none focus:bg-white focus:border-clinical-700 tabular-nums"
            />
          </div>
          {errors.date && (
            <p className="text-xs text-red-700 mt-1">{errors.date}</p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-clinical-700" />
            {t.booking.availableSlots}
          </span>
          <span className="text-xs font-medium text-clinical-700">
            {t.booking.instantConfirm}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {timeSlots.map((slot) => {
            const active = timeSlot === slot.label;
            return (
              <button
                key={slot.label}
                type="button"
                onClick={() => {
                  setTimeSlot(slot.label);
                  setErrors((prev) => ({ ...prev, timeSlot: '' }));
                }}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors tabular-nums ${
                  active
                    ? 'bg-clinical-700 text-white border-clinical-700'
                    : 'bg-white text-ink border-hairline hover:border-clinical-700'
                }`}
              >
                {slot.label}
              </button>
            );
          })}
        </div>
        {errors.timeSlot && (
          <p className="text-xs text-red-700 mt-1">{errors.timeSlot}</p>
        )}
      </div>

      <div className="pt-3 border-t border-hairline space-y-3.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
          {t.booking.step5}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="relative">
              <User className="w-4 h-4 text-ink-subtle absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder={t.booking.fullNamePlaceholder}
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  setErrors((prev) => ({ ...prev, patientName: '' }));
                }}
                className={`w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:bg-white focus:border-clinical-700 ${
                  errors.patientName ? 'border-red-500' : 'border-hairline'
                }`}
              />
            </div>
            {errors.patientName && (
              <p className="text-xs text-red-700 mt-1">{errors.patientName}</p>
            )}
          </div>

          <div>
            <div className="relative">
              <Phone className="w-4 h-4 text-ink-subtle absolute left-3 top-3 pointer-events-none" />
              <input
                type="tel"
                placeholder={t.booking.mobilePlaceholder}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                className={`w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:bg-white focus:border-clinical-700 tabular-nums ${
                  errors.phone ? 'border-red-500' : 'border-hairline'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <div className="relative">
              <Mail className="w-4 h-4 text-ink-subtle absolute left-3 top-3 pointer-events-none" />
              <input
                type="email"
                placeholder={t.booking.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: '' }));
                }}
                className={`w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:bg-white focus:border-clinical-700 ${
                  errors.email ? 'border-red-500' : 'border-hairline'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-700 mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="relative">
          <FileText className="w-4 h-4 text-ink-subtle absolute left-3 top-3 pointer-events-none" />
          <textarea
            rows={2}
            placeholder={t.booking.symptomsPlaceholder}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:bg-white focus:border-clinical-700 resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="text-xs text-ink-muted tabular-nums">
          {t.booking.consultFee}{' '}
          <strong className="text-ink text-sm font-semibold">
            ₹{selectedDoctor?.fee ?? 1000}
          </strong>{' '}
          {t.booking.payNote}
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 disabled:opacity-70 transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t.booking.confirming}</span>
            </>
          ) : (
            <span>{t.booking.confirmBtn}</span>
          )}
        </button>
      </div>
    </form>
  );
}
