import React, { useState, useEffect, useCallback } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AppointmentsModal from './components/AppointmentsModal';
import QuickServiceModal from './components/QuickServiceModal';
import ToastContainer from './components/Toast';
import ThemeSwitcher from './components/ThemeSwitcher';
import HomePage from './pages/HomePage';
import SpecialtiesPage from './pages/SpecialtiesPage';
import DoctorsPage from './pages/DoctorsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { VALID_THEME_IDS } from './data/themes';

const STORAGE_KEY = 'aarogya_care_appointments_v1';
const THEME_STORAGE_KEY = 'aarogya_care_theme_v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Theme state synced with ?theme= query param and localStorage
  const [activeTheme, setActiveTheme] = useState(() => {
    const paramTheme = new URLSearchParams(window.location.search).get('theme');
    if (paramTheme && VALID_THEME_IDS.includes(paramTheme)) {
      return paramTheme;
    }
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && VALID_THEME_IDS.includes(saved)) return saved;
    } catch {
      // ignore
    }
    return 'editorial';
  });

  useEffect(() => {
    const paramTheme = searchParams.get('theme');
    if (paramTheme && VALID_THEME_IDS.includes(paramTheme) && paramTheme !== activeTheme) {
      setActiveTheme(paramTheme);
    }
  }, [searchParams, activeTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    } catch {
      // ignore
    }
  }, [activeTheme]);

  const handleSelectTheme = (themeId) => {
    setActiveTheme(themeId);
    const next = new URLSearchParams(searchParams);
    next.set('theme', themeId);
    setSearchParams(next, { replace: true });
  };

  // Appointments state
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
      // Ignore storage errors
    }
  }, [appointments]);

  const [bookingModal, setBookingModal] = useState({
    open: false,
    departmentId: '',
    doctorId: '',
  });
  const [appointmentsOpen, setAppointmentsOpen] = useState(false);
  const [quickServiceMode, setQuickServiceMode] = useState(null);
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

  const handleNewsletterSubscribe = (success, message) => {
    addToast(
      success ? 'Newsletter Subscribed' : 'Invalid Email',
      message,
      success ? 'success' : 'error'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-porcelain text-ink transition-colors duration-200">
      <ScrollToTop />

      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenAppointments={() => setAppointmentsOpen(true)}
        onOpenEmergency={() => setQuickServiceMode('emergency')}
        appointmentCount={appointments.length}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenBooking={() => handleOpenBooking()}
                onBookDoctor={handleBookDoctor}
                onOpenLabModal={() => setQuickServiceMode('lab')}
                onOpenEmergency={() => setQuickServiceMode('emergency')}
                onOpenPackagesModal={() => setQuickServiceMode('packages')}
              />
            }
          />
          <Route
            path="/specialties"
            element={
              <SpecialtiesPage
                onBookDepartment={(deptId, docId) =>
                  handleOpenBooking(deptId, docId)
                }
              />
            }
          />
          <Route
            path="/doctors"
            element={<DoctorsPage onBookDoctor={handleBookDoctor} />}
          />
          <Route
            path="/appointments"
            element={
              <AppointmentsPage
                appointments={appointments}
                onAppointmentCreated={handleAppointmentCreated}
                onCancelAppointment={handleCancelAppointment}
                onViewAppointments={() => setAppointmentsOpen(true)}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage onOpenBooking={() => handleOpenBooking()} />}
          />
          <Route
            path="/contact"
            element={<ContactPage onShowToast={addToast} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onSubscribe={handleNewsletterSubscribe} />

      {/* Shared Modals */}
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

      <ThemeSwitcher
        activeTheme={activeTheme}
        onSelectTheme={handleSelectTheme}
        onCopyLink={(themeName, url) =>
          addToast('Demo Link Copied', `${themeName}: ${url}`, 'info')
        }
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
