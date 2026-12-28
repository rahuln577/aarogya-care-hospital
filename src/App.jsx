import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickActionBar from './components/QuickActionBar';
import AchievementsSection from './components/AchievementsSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import DoctorsSection from './components/DoctorsSection';
import BookingSection from './components/BookingSection';
import TechnologySection from './components/TechnologySection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AppointmentsModal from './components/AppointmentsModal';
import QuickServiceModal from './components/QuickServiceModal';
import ToastContainer from './components/Toast';

const STORAGE_KEY = 'aarogya_care_appointments_v1';

export default function App() {
  // Appointments persisted in localStorage
  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [appointments]);

  // Doctors filter state
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [doctorSearch, setDoctorSearch] = useState('');
  const doctorSearchRef = useRef(null);

  // Modals state
  const [bookingModal, setBookingModal] = useState({
    open: false,
    departmentId: '',
    doctorId: '',
  });
  const [appointmentsOpen, setAppointmentsOpen] = useState(false);
  const [quickServiceMode, setQuickServiceMode] = useState(null); // 'emergency' | 'lab' | 'packages' | null

  // Toast notification state
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleOpenBooking = (departmentId = '', doctorId = '') => {
    setBookingModal({ open: true, departmentId, doctorId });
  };

  const handleCloseBooking = () => {
    setBookingModal((prev) => ({ ...prev, open: false }));
  };

  const handleBookDoctor = (doctor) => {
    handleOpenBooking(doctor.specialtyId, doctor.id);
  };

  const handleAppointmentCreated = (booking) => {
    setAppointments((prev) => [booking, ...prev]);
    addToast(
      `Booking Confirmed (${booking.id})`,
      `${booking.doctorName} on ${booking.date} at ${booking.timeSlot}.`,
      'success'
    );
  };

  const handleCancelAppointment = (bookingId) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== bookingId));
    addToast(
      'Appointment Cancelled',
      `Booking ${bookingId} has been removed from your schedule.`,
      'info'
    );
  };

  const handleFindDoctor = () => {
    const el = document.getElementById('doctors');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      doctorSearchRef.current?.focus();
    }, 450);
  };

  const handleViewSpecialtyDoctors = (specialtyId) => {
    setSelectedSpecialty(specialtyId);
    const el = document.getElementById('doctors');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubscribe = (success, message) => {
    addToast(
      success ? 'Newsletter Subscribed' : 'Invalid Email',
      message,
      success ? 'success' : 'error'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenAppointments={() => setAppointmentsOpen(true)}
        onOpenEmergency={() => setQuickServiceMode('emergency')}
        appointmentCount={appointments.length}
      />

      <main className="flex-1">
        <Hero onOpenBooking={() => handleOpenBooking()} />

        <QuickActionBar
          onFindDoctor={handleFindDoctor}
          onOpenLabModal={() => setQuickServiceMode('lab')}
          onOpenEmergency={() => setQuickServiceMode('emergency')}
          onOpenPackagesModal={() => setQuickServiceMode('packages')}
        />

        <AchievementsSection />

        <SpecialtiesSection
          onBookDepartment={(deptId, docId) => handleOpenBooking(deptId, docId)}
          onViewDoctor={handleViewSpecialtyDoctors}
        />

        <DoctorsSection
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
          searchQuery={doctorSearch}
          onSearchChange={setDoctorSearch}
          searchInputRef={doctorSearchRef}
          onBookDoctor={handleBookDoctor}
        />

        <BookingSection
          onAppointmentCreated={handleAppointmentCreated}
          onViewAppointments={() => setAppointmentsOpen(true)}
          appointmentCount={appointments.length}
        />

        <TechnologySection onOpenBooking={() => handleOpenBooking()} />

        <TestimonialsSection />
      </main>

      <Footer
        onSubscribe={handleNewsletterSubscribe}
        onSelectSpecialty={setSelectedSpecialty}
      />

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingModal.open}
        onClose={handleCloseBooking}
        initialDepartmentId={bookingModal.departmentId}
        initialDoctorId={bookingModal.doctorId}
        onAppointmentCreated={handleAppointmentCreated}
        onViewAppointments={() => setAppointmentsOpen(true)}
      />

      <AppointmentsModal
        isOpen={appointmentsOpen}
        onClose={() => setAppointmentsOpen(false)}
        appointments={appointments}
        onCancelAppointment={handleCancelAppointment}
        onBookNew={() => handleOpenBooking()}
      />

      <QuickServiceModal
        mode={quickServiceMode}
        onClose={() => setQuickServiceMode(null)}
        onActionToast={(title, msg) => addToast(title, msg, 'success')}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
