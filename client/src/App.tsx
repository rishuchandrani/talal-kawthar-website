import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ContactForm } from './components/ContactForm';
import { AboutPage } from './components/AboutPage';
import { translations, type Lang } from './i18n';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [path, setPath] = useState<'/' | '/about'>(() =>
    window.location.pathname === '/about' ? '/about' : '/'
  );
  const [heroIdx, setHeroIdx] = useState(0);

  const t = translations[lang];

  const navigate = useCallback((targetPath: '/' | '/about', hash?: string) => {
    window.history.pushState({}, '', hash ? `${targetPath}${hash}` : targetPath);
    setPath(targetPath);
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo(0, 0);

    const onPop = () => {
      setPath(window.location.pathname === '/about' ? '/about' : '/');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % t.heroSlides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [t.heroSlides.length]);

  const activeSlide = t.heroSlides[heroIdx];

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-slate-900">
      <Navbar lang={lang} onChangeLang={setLang} currentPath={path} onNavigate={navigate} />

      {path === '/about' ? (
        <AboutPage lang={lang} onNavigate={navigate} />
      ) : (
        <>

      {/* Full-bleed Editorial Hero matching pcl.com/ca/en */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-slate-950 pt-24 text-white">
        {t.heroSlides.map((slide, idx) => (
          <picture key={slide.img}>
            <source media="(max-width: 767px)" srcSet={slide.mobileImg} />
            <img
              src={slide.img}
              alt={slide.tab}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`animate-kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                idx === heroIdx ? 'opacity-85' : 'opacity-0'
              }`}
            />
          </picture>
        ))}
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-slate-950/35 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-slate-950/40" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-4 pb-24 pt-24 sm:items-center sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="inline-block h-0.5 w-8 bg-orange-500" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-100">
                {activeSlide.eyebrow}
              </p>
            </div>
            <h1 className="mt-5 whitespace-pre-line text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
              {activeSlide.title}
            </h1>
            <a
              href={activeSlide.href}
              className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:text-orange-400"
            >
              <span>{activeSlide.cta}</span>
              <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
            </a>
          </div>
        </div>

        {/* Bottom-left slide tabs + bottom-right WhatsApp button */}
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap items-center gap-3.5 whitespace-nowrap sm:gap-10">
            {t.heroSlides.map((slide, idx) => (
              <button
                key={slide.tab}
                type="button"
                onClick={() => setHeroIdx(idx)}
                className={`shrink-0 border-b-2 pb-2 text-[11px] font-semibold transition sm:text-sm ${
                  idx === heroIdx
                    ? 'border-white text-white'
                    : 'border-transparent text-white/70 hover:text-white'
                }`}
              >
                {slide.tab}
              </button>
            ))}
          </div>

          <a
            href="https://wa.me/916230013209"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20bd5a]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.16.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.13.08.74-.16 1.42z" />
            </svg>
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-slate-200 bg-slate-50 py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:gap-6 sm:px-6 lg:px-8">
          {t.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-slate-200 border-t-2 border-t-orange-500 bg-white p-5 shadow-sm"
            >
              <div className="text-3xl font-extrabold text-blue-950">{s.value}</div>
              <div className="mt-1 text-sm font-bold text-slate-900">{s.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              {t.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.servicesSection.heading}
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {t.servicesSection.cards.map((s) => (
              <div
                key={s.title}
                className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-950/40 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-950" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              {t.projectsSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.projectsSection.heading}
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.projectsSection.items.map((p) => (
              <article
                key={p.title}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-950">
                    {p.client}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet & Heavy Machinery (White background) */}
      <section id="machinery" className="border-t border-slate-200 bg-white py-16 text-slate-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              {t.machinerySection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.machinerySection.heading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.machinerySection.items.map((item, idx) => (
              <a
                key={item}
                href="#contact"
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-950/40 hover:shadow-md"
              >
                <div className="overflow-hidden">
                  <img
                    src={`/images/machinery-${idx + 1}.webp`}
                    alt={item}
                    loading="lazy"
                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-orange-500">
                    {String(idx + 1).padStart(2, '0')} &bull; {t.machinerySection.categories[idx]}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-slate-900 transition group-hover:text-blue-950">
                    {item}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact (Deep Steel Navy) */}
      <section id="contact" className="bg-[#0F2A4A] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
                {t.contactSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t.contactSection.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                {t.contactSection.subtitle}
              </p>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <div className="grid gap-5 border-b border-white/10 pb-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      {t.contactSection.ceoLabel}
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {t.contactSection.ceoValue}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">Talal Kawthar Trading &amp; Business</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      {t.contactSection.phoneLabel}
                    </p>
                    <a
                      href="tel:+96895066063"
                      dir="ltr"
                      className="mt-1 inline-block text-base font-bold text-white transition hover:text-orange-400"
                    >
                      +968 9506 6063
                    </a>
                    <p className="mt-0.5 text-xs text-slate-300">Sun – Thu, 8:00 AM – 6:00 PM</p>
                  </div>
                </div>

                <div className="grid gap-5 border-b border-white/10 py-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      {t.contactSection.emailLabel}
                    </p>
                    <a
                      href="mailto:karnailsingh1083@gmail.com"
                      className="mt-1 inline-block break-all text-sm font-semibold text-white transition hover:text-orange-400"
                    >
                      karnailsingh1083@gmail.com
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      WhatsApp
                    </p>
                    <a
                      href="https://wa.me/916230013209"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="mt-1 inline-block text-sm font-semibold text-[#25D366] transition hover:underline"
                    >
                      +91 62300 13209 &rarr;
                    </a>
                  </div>
                </div>

                <div className="pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    {t.contactSection.addressLabel}
                  </p>
                  <a
                    href="https://www.google.co.in/maps/place/excellence+offices+Ghala/@23.5865309,58.3688734,17z/data=!3m1!4b1!4m6!3m5!1s0x3e91ff5c723d2a9d:0xd83cc3941a73c620!8m2!3d23.586526!4d58.3714483!16s%2Fg%2F11vhrb7mpy?entry=ttu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-start gap-2.5 text-sm text-slate-200 transition hover:text-orange-400"
                  >
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-orange-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                    <span>{t.contactSection.addressValue}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
        </>
      )}

      {/* Enhanced Footer (Deepest Steel Navy) */}
      <footer className="border-t border-white/10 bg-[#091B30] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:gap-8 sm:px-6 sm:py-14 lg:grid-cols-4 lg:gap-10 lg:px-8">
          <div className="col-span-2 lg:col-span-1">
            <img
              src="/TK_Const_light.svg"
              alt="Talal Kawthar Trading & Business"
              className="h-12 w-auto object-contain"
            />
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {t.aboutSection.lead}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-orange-400">
              {t.nav.services}
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              {t.servicesSection.cards.map((c) => (
                <li key={c.title}>
                  <a
                    href="/#services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/', '#services');
                    }}
                    className="transition hover:text-white"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-orange-400">
              {t.nav.projects}
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="transition hover:text-white"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/', '#projects')}
                  className="transition hover:text-white"
                >
                  {t.nav.projects}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/', '#machinery')}
                  className="transition hover:text-white"
                >
                  {t.nav.machinery}
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-orange-400">
              {t.nav.contact}
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="https://www.google.co.in/maps/place/excellence+offices+Ghala/@23.5865309,58.3688734,17z/data=!3m1!4b1!4m6!3m5!1s0x3e91ff5c723d2a9d:0xd83cc3941a73c620!8m2!3d23.586526!4d58.3714483!16s%2Fg%2F11vhrb7mpy?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {t.contactSection.addressValue}
                </a>
              </li>
              <li dir="ltr" className="inline-block">
                +968 9506 6063
              </li>
              <li>karnailsingh1083@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {t.footer}
        </div>
      </footer>
    </div>
  );
}
