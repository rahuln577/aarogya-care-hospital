import React, { useState, useEffect } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Ambulance,
  CheckCircle2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage({ onShowToast }) {
  const { t, data } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: t.contact.topics[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((f) => ({ ...f, topic: t.contact.topics[0] }));
  }, [t]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      onShowToast(t.toasts.missingInfo, t.toasts.missingInfoMsg, 'error');
      return;
    }
    setSubmitted(true);
    onShowToast(
      t.toasts.callbackReceived,
      t.toasts.callbackReceivedMsg,
      'success'
    );
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        breadcrumb={t.nav.contact}
        title={t.contact.pageTitle}
        subtitle={t.contact.pageSubtitle}
      />

      <section className="py-12 sm:py-16 bg-porcelain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-xl bg-red-50 border border-red-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <Ambulance className="w-6 h-6 text-red-700 shrink-0 mt-1" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-red-700">
                  {t.contact.emergencyEyebrow}
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink mt-0.5 tabular-nums">
                  {t.contact.emergencyHeadline} {data.hospitalInfo.emergencyNumber}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  {t.contact.emergencySub}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  t.toasts.emergencyConnected,
                  t.toasts.emergencyDemoMsg,
                  'info'
                )
              }
              className="px-5 py-3 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold text-sm transition-colors shrink-0"
            >
              {t.contact.callNow}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-hairline p-6 sm:p-7 shadow-card space-y-5">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {t.contact.campusTitle}
                </h3>
                <div className="space-y-4 text-sm text-ink-muted">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">
                        {t.contact.addressLabel}
                      </div>
                      <div>{data.hospitalInfo.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneCall className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">
                        {t.contact.receptionLabel}
                      </div>
                      <div className="tabular-nums">
                        {data.hospitalInfo.appointmentDesk}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">
                        {t.contact.emailLabel}
                      </div>
                      <div>{data.hospitalInfo.email}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-clinical-700 shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-ink">
                        {t.contact.hoursLabel}
                      </div>
                      <div>
                        {t.contact.emergencyPrefix}{' '}
                        {data.hospitalInfo.hours.emergency}
                      </div>
                      <div>{data.hospitalInfo.hours.opd}</div>
                      <div>{data.hospitalInfo.hours.sunday}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-hairline shadow-card p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {t.contact.callbackTitle}
                </h3>
                <p className="text-sm text-ink-muted mt-1">
                  {t.contact.callbackSub}
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl bg-porcelain border border-clinical-200 p-6 space-y-3">
                    <div className="flex items-center gap-2 text-clinical-700 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{t.contact.requestLogged}</span>
                    </div>
                    <p className="text-sm text-ink-muted">
                      {t.contact.thankYou}{' '}
                      <strong className="text-ink">{form.name}</strong>.{' '}
                      {t.contact.callbackConfirm1}{' '}
                      <span className="tabular-nums font-medium text-ink">
                        {form.phone}
                      </span>{' '}
                      ({t.contact.callbackConfirm2} <strong>{form.topic}</strong>).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          topic: t.contact.topics[0],
                          message: '',
                        });
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-clinical-700 hover:bg-clinical-800 transition-colors"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder={t.contact.yourName}
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-porcelain border border-hairline text-sm text-ink focus:outline-none focus:bg-white focus:border-clinical-700"
                      />
                      <input
                        type="tel"
                        placeholder={t.contact.mobileNum}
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
                        placeholder={t.contact.emailOpt}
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
                        {t.contact.topics.map((topic) => (
                          <option key={topic}>{topic}</option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      rows={4}
                      placeholder={t.contact.helpPlaceholder}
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
                      {t.contact.submitBtn}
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
