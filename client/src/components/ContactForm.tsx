import { useState, type FormEvent } from 'react';
import { SERVICE_ENUM_VALUES, translations, type Lang } from '../i18n';

interface ContactFormProps {
  lang: Lang;
}

export function ContactForm({ lang }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState<string>(SERVICE_ENUM_VALUES[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const t = translations[lang].form;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, serviceInterest, message }),
      });
      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || t.errorFallback);
        return;
      }

      setStatus('success');
      setFeedback(lang === 'ar' ? t.successFallback : data.message || t.successFallback);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(t.networkError);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
            placeholder={t.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            {t.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
            placeholder="+968 9506 6063"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
            placeholder={t.emailPlaceholder}
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            {t.service}
          </label>
          <div className="relative mt-1.5">
            <select
              id="service"
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-3.5 pr-9 text-sm text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none rtl:pl-9 rtl:pr-3.5"
            >
              {SERVICE_ENUM_VALUES.map((val, idx) => (
                <option key={val} value={val}>
                  {t.serviceLabels[idx]}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 rtl:left-3 rtl:right-auto"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
          {t.message}
        </label>
        <textarea
          id="message"
          rows={4}
          required
          minLength={10}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
          placeholder={t.messagePlaceholder}
        />
      </div>

      {feedback && (
        <p
          role="status"
          className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
            status === 'success'
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-50"
      >
        {status === 'submitting' ? t.submitting : t.submit}
      </button>
    </form>
  );
}
