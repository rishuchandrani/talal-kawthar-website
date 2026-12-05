import { translations, type Lang } from '../i18n';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (path: '/' | '/about', hash?: string) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const t = translations[lang];

  return (
    <main className="bg-white">
      {/* Page Banner */}
      <section className="relative flex min-h-105 items-end overflow-hidden bg-slate-950 pt-28 pb-16 text-white">
        <img
          src="/images/wa-5.webp"
          alt={t.aboutSection.heading}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/50 to-slate-950/60" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-block h-0.5 w-8 bg-amber-400" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
              {t.aboutSection.eyebrow}
            </p>
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            {t.aboutSection.heading}
          </h1>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-lg font-semibold text-slate-900">{t.aboutSection.lead}</p>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.aboutSection.body}
            </p>
            <ul className="mt-8 space-y-3 text-sm font-medium text-slate-700">
              {t.aboutSection.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/', '#contact')}
                className="rounded bg-emerald-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
              >
                {t.nav.contactUs}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/', '#projects')}
                className="rounded border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-800 hover:text-emerald-800"
              >
                {t.nav.projects}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              {t.aboutSection.ceoSectionTitle}
            </p>
            <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <img
                src="/images/ceo.png"
                alt={t.aboutSection.ceoName}
                className="h-40 w-40 shrink-0 rounded-xl border border-slate-200 bg-white object-cover object-top shadow"
              />
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {t.aboutSection.ceoName}
                </h2>
                <p className="text-sm font-semibold text-emerald-800">{t.aboutSection.ceoRole}</p>
                <blockquote className="mt-4 text-sm italic leading-relaxed text-slate-600">
                  &ldquo;{t.aboutSection.ceoMessage}&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {t.stats.map((s) => (
            <div key={s.label} className="py-8 text-center">
              <div className="text-3xl font-extrabold text-emerald-800">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
