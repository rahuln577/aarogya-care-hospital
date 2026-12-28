import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Ambulance,
  CheckCircle2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function ContactPage({ onShowToast }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      onShowToast(
        'Missing Information',
        'Please fill in your name, phone number, and message.',
        'error'
      );
      return;
    }
    setSubmitted(true);
    onShowToast(
      'Callback Request Received',
      'Our patient care coordinator will reach out within 30 minutes.',
      'success'
    );
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb="Contact"
        title="Contact & 24/7 Emergency"
        subtitle="Reach our Bengaluru campus, emergency ambulance dispatch, insurance desk, or request a callback from a patient coordinator."
      />

      <section className="py-12 sm:py-16 bg-porcelain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Restrained Emergency Strip */}
          <div className="mb-8 rounded-xl bg-red-50 border border-red-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <Ambulance className="w-6 h-6 text-red-700 shrink-0 mt-1" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-red-700">
                  24/7 Trauma, Stroke &amp; Cardiac Emergency
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink mt-0.5 tabular-nums">
                  Emergency Helpline: {HOSPITAL_INFO.emergencyNumber}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  GPS-tracked ACLS ambulances stationed across Bellandur, HSR Layout,
                  Whitefield, and Koramangala.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Emergency Desk Connected',
                  `Demo: Dialing 24/7 Emergency Helpline ${HOSPITAL_INFO.emergencyNumber}.`,
                  'info'
                )
              }
              className="px-5 py-3 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold text-sm transition-colors shrink-0"
            >
              Call 1066 Now
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Campus Details */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-hairline p-6 sm:p-7 shadow-card space-y-5">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  Bengaluru Main Campus
                </h3>
                <div className="space-y-4 text-sm text-ink-muted">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">Address</div>
                      <div>{HOSPITAL_INFO.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneCall className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">
                        Appointments &amp; Reception
                      </div>
                      <div className="tabular-nums">
                        {HOSPITAL_INFO.appointmentDesk}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">Email</div>
                      <div>{HOSPITAL_INFO.email}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">Visiting Hours</div>
                      <div>Emergency: {HOSPITAL_INFO.hours.emergency}</div>
                      <div>{HOSPITAL_INFO.hours.opd}</div>
                      <div>{HOSPITAL_INFO.hours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Callback Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-hairline shadow-card p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Request a Callback
                </h3>
                <p className="text-sm text-ink-muted mt-1">
                  Questions about insurance, health packages, or second opinions?
                  Our team responds within 30 minutes.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl bg-porcelain border border-clinical-200 p-6 space-y-3">
                    <div className="flex items-center gap-2 text-clinical-700 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Request Logged</span>
                    </div>
                    <p className="text-sm text-ink-muted">
                      Thank you, <strong className="text-ink">{form.name}</strong>.
                      A coordinator will call you at{' '}
                      <span className="tabular-nums font-medium text-ink">
                        {form.phone}
                      </span>{' '}
                      regarding <strong>{form.topic}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          topic: 'General Inquiry',
                          message: '',
                        });
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Full Name *"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
                      />
                      <input
                        type="tel"
                        placeholder="Mobile Number *"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink focus:outline-none focus:bg-white focus:border-clinical-700 tabular-nums"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        placeholder="Email Address (optional)"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
                      />
                      <select
                        value={form.topic}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, topic: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm font-medium text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
                      >
                        <option>General Inquiry</option>
                        <option>Insurance &amp; Cashless TPA</option>
                        <option>Health Checkup Packages</option>
                        <option>International Patient Care</option>
                        <option>Feedback &amp; Support</option>
                      </select>
                    </div>
                    <textarea
                      rows={4}
                      placeholder="How can we help you today? *"
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink focus:outline-none focus:bg-white focus:border-clinical-700 resize-none"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      Request Callback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
