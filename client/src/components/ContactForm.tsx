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
      className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300">
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
            placeholder={t.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-300">
            {t.phone}
          </label>
          <input
            id="phone"
            type="tel"
            required
            minLength={7}
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
            placeholder="+968 9506 6063"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300">
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
            placeholder={t.emailPlaceholder}
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-slate-300">
            {t.service}
          </label>
          <select
            id="service"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            {SERVICE_ENUM_VALUES.map((val, idx) => (
              <option key={val} value={val}>
                {t.serviceLabels[idx]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-300">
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
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
          placeholder={t.messagePlaceholder}
        />
      </div>

      {feedback && (
        <p
          role="status"
          className={`rounded-lg px-3 py-2 text-sm ${
            status === 'success'
              ? 'border border-emerald-800 bg-emerald-950/70 text-emerald-300'
              : 'border border-rose-800 bg-rose-950/70 text-rose-300'
          }`}
        >
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-400 disabled:opacity-50"
      >
        {status === 'submitting' ? t.submitting : t.submit}
      </button>
    </form>
  );
}
