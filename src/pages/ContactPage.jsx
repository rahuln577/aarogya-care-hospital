import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Ambulance,
  Send,
  CheckCircle2,
} from 'lucide-react';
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
      {/* Page Banner */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-tealcare-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-300">
            <PhoneCall className="w-4 h-4" />
            24/7 Patient Support
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2">
            Contact &amp; Emergency Care
          </h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Reach our Bengaluru campus, ambulance dispatch, international patient
            desk, or request a callback from a care coordinator.
          </p>
        </div>
      </div>

      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 24/7 Emergency Callout */}
          <div className="mb-10 rounded-3xl bg-gradient-to-r from-red-700 to-red-600 text-white p-6 sm:p-8 shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Ambulance className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-red-100">
                  24/7 Trauma, Stroke &amp; Cardiac Emergency
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Emergency Helpline: {HOSPITAL_INFO.emergencyNumber}
                </h2>
                <p className="text-sm text-red-100 mt-1">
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
              className="px-6 py-3.5 rounded-2xl bg-white text-red-700 hover:bg-red-50 font-extrabold text-sm shadow-sm transition-colors shrink-0"
            >
              Call 1066 Now
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                <h3 className="text-lg font-extrabold text-navy-900">
                  Bengaluru Main Campus
                </h3>
                <div className="space-y-3.5 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-tealcare-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy-900">Address</div>
                      <div>{HOSPITAL_INFO.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneCall className="w-5 h-5 text-tealcare-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy-900">
                        Appointments &amp; Reception
                      </div>
                      <div>{HOSPITAL_INFO.appointmentDesk}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-tealcare-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy-900">Email</div>
                      <div>{HOSPITAL_INFO.email}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-tealcare-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy-900">Visiting Hours</div>
                      <div>Emergency: {HOSPITAL_INFO.hours.emergency}</div>
                      <div>{HOSPITAL_INFO.hours.opd}</div>
                      <div>{HOSPITAL_INFO.hours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Callback Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-8">
                <h3 className="text-xl font-extrabold text-navy-900">
                  Send a Message or Request a Callback
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Have questions about insurance, health packages, or second
                  opinions? Our team responds within 30 minutes.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <div className="text-lg font-extrabold text-navy-900">
                      Thank You, {form.name}!
                    </div>
                    <p className="text-sm text-slate-600">
                      Your inquiry regarding <strong>{form.topic}</strong> has been
                      logged. A coordinator will call you on {form.phone}.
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
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-navy-900 hover:bg-tealcare-700 transition-colors"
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
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 focus:outline-none focus:bg-white focus:border-tealcare-600"
                      />
                      <input
                        type="tel"
                        placeholder="Mobile Number *"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 focus:outline-none focus:bg-white focus:border-tealcare-600"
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
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 focus:outline-none focus:bg-white focus:border-tealcare-600"
                      />
                      <select
                        value={form.topic}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, topic: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:bg-white focus:border-tealcare-600"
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
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 focus:outline-none focus:bg-white focus:border-tealcare-600 resize-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-navy-900 to-tealcare-700 hover:from-navy-800 hover:to-tealcare-600 shadow-sm transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Callback</span>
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
