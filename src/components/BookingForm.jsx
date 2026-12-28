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
import { SPECIALTIES, DOCTORS, TIME_SLOTS } from '../data/hospitalData';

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
  const defaultDept = initialDepartmentId || SPECIALTIES[0].id;
  const [departmentId, setDepartmentId] = useState(defaultDept);

  const doctorsInDept = DOCTORS.filter((d) => d.specialtyId === departmentId);

  const [doctorId, setDoctorId] = useState(() => {
    if (initialDoctorId) return initialDoctorId;
    const first = DOCTORS.find((d) => d.specialtyId === defaultDept);
    return first ? first.id : DOCTORS[0].id;
  });

  const [consultType, setConsultType] = useState('In-Person Visit');
  const [date, setDate] = useState(getTodayISO());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1].label);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Sync if parent pre-fills department/doctor
  useEffect(() => {
    if (initialDepartmentId) {
      setDepartmentId(initialDepartmentId);
      const matchingDocs = DOCTORS.filter(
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
  }, [initialDepartmentId, initialDoctorId]);

  const handleDepartmentChange = (newDeptId) => {
    setDepartmentId(newDeptId);
    const matching = DOCTORS.filter((d) => d.specialtyId === newDeptId);
    if (matching.length > 0) {
      setDoctorId(matching[0].id);
    }
  };

  const selectedDoctor =
    DOCTORS.find((d) => d.id === doctorId) || doctorsInDept[0] || DOCTORS[0];
  const selectedSpecialty =
    SPECIALTIES.find((s) => s.id === departmentId) || SPECIALTIES[0];

  const validate = () => {
    const nextErrors = {};
    if (!patientName.trim() || patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter the patient’s full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for receipt delivery.';
    }
    if (!date) {
      nextErrors.date = 'Please choose an appointment date.';
    }
    if (!timeSlot) {
      nextErrors.timeSlot = 'Please select a time slot.';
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
        consultType,
        date,
        timeSlot,
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        symptoms: symptoms.trim() || 'General consultation',
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      setSubmitting(false);
      setConfirmedBooking(booking);
      onAppointmentCreated(booking);
    }, 450);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setPatientName('');
    setPhone('');
    setEmail('');
    setSymptoms('');
    setErrors({});
  };

  // Confirmation Receipt Card
  if (confirmedBooking) {
    return (
      <div className="animate-fade-in bg-white rounded-2xl border border-emerald-200 p-6 sm:p-8 shadow-soft">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 ring-8 ring-emerald-50/60">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Appointment Confirmed
          </span>
          <h3 className="text-2xl font-extrabold text-navy-900 mt-3">
            We’re Ready to Care for You
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-md">
            Your consultation slot has been reserved and saved to your browser. A
            confirmation summary has been generated below.
          </p>
        </div>

        {/* Receipt Summary Box */}
        <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-3.5 text-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Booking Reference ID</span>
            <span className="font-mono font-extrabold text-base text-navy-900 bg-white px-3 py-1 rounded-lg border border-slate-200">
              {confirmedBooking.id}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-slate-400 font-medium">Patient</div>
              <div className="font-bold text-navy-900">
                {confirmedBooking.patientName}
              </div>
              <div className="text-xs text-slate-500">{confirmedBooking.phone}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Specialist</div>
              <div className="font-bold text-navy-900">
                {confirmedBooking.doctorName}
              </div>
              <div className="text-xs text-tealcare-700 font-semibold">
                {confirmedBooking.departmentName}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Date &amp; Slot</div>
              <div className="font-bold text-navy-900">
                {confirmedBooking.date} • {confirmedBooking.timeSlot}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">
                Consultation Mode
              </div>
              <div className="font-bold text-navy-900">
                {confirmedBooking.consultType} (₹{confirmedBooking.fee})
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={onViewAppointments}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-sm transition-all"
          >
            <ClipboardList className="w-4 h-4" />
            <span>View My Appointments</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-navy-900 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Book Another</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-6'}
    >
      {/* Row 1: Department & Doctor */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            1. Select Department
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={departmentId}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 focus:border-tealcare-600"
            >
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name} — {spec.fullTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            2. Select Specialist Doctor
          </label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 focus:border-tealcare-600"
          >
            {doctorsInDept.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} (₹{doc.fee} • {doc.experience} yrs)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 2: Consultation Type + Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            3. Consultation Type
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { value: 'In-Person Visit', short: 'In-Person', icon: Building2 },
              { value: 'Video Consultation', short: 'Video Call', icon: Video },
            ].map(({ value, short, icon: Icon }) => {
              const active = consultType === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setConsultType(value)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all whitespace-nowrap ${
                    active
                      ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-tealcare-400 hover:bg-white'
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
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            4. Preferred Date
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              min={getTodayISO()}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: '' }));
              }}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 focus:border-tealcare-600"
            />
          </div>
          {errors.date && (
            <p className="text-xs text-red-600 mt-1">{errors.date}</p>
          )}
        </div>
      </div>

      {/* Row 3: Interactive Time Slot Chips */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-tealcare-700" />
            Select Available Time Slot
          </span>
          <span className="text-xs font-semibold text-emerald-700">
            Instant Confirmation
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = timeSlot === slot.label;
            return (
              <button
                key={slot.label}
                type="button"
                onClick={() => {
                  setTimeSlot(slot.label);
                  setErrors((prev) => ({ ...prev, timeSlot: '' }));
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  active
                    ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:text-navy-900'
                }`}
              >
                {slot.label}
              </button>
            );
          })}
        </div>
        {errors.timeSlot && (
          <p className="text-xs text-red-600 mt-1">{errors.timeSlot}</p>
        )}
      </div>

      {/* Row 4: Patient Details */}
      <div className="pt-2 border-t border-slate-100 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          5. Patient Details
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Patient Full Name *"
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  setErrors((prev) => ({ ...prev, patientName: '' }));
                }}
                className={`w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 ${
                  errors.patientName ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.patientName && (
              <p className="text-xs text-red-600 mt-1">{errors.patientName}</p>
            )}
          </div>

          <div>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="tel"
                placeholder="Mobile Number *"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                className={`w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 ${
                  errors.phone ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="email"
                placeholder="Email Address *"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: '' }));
                }}
                className={`w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 border text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 ${
                  errors.email ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="relative">
          <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <textarea
            rows={2}
            placeholder="Brief symptoms or reason for visit (optional)"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/30 focus:border-tealcare-600 resize-none"
          />
        </div>
      </div>

      {/* Submit Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="text-xs text-slate-500">
          Consultation Fee:{' '}
          <strong className="text-navy-900 text-sm">
            ₹{selectedDoctor?.fee ?? 1000}
          </strong>{' '}
          (Pay at hospital or online)
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-elevated disabled:opacity-70 transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Confirming Slot...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Appointment</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
