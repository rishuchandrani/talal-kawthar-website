import { useEffect, useMemo, useState } from 'react';
import { translations, type Lang } from '../i18n';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  currentPath: '/' | '/about';
  onNavigate: (path: '/' | '/about', hash?: string) => void;
}

export function Navbar({ lang, onChangeLang, currentPath, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];

  const navLinks: Array<{ label: string; path: '/' | '/about'; hash?: string }> = [
    { label: t.nav.about, path: '/about' },
    { label: t.nav.services, path: '/', hash: '#services' },
    { label: t.nav.projects, path: '/', hash: '#projects' },
    { label: t.nav.machinery, path: '/', hash: '#machinery' },
    { label: t.nav.contact, path: '/', hash: '#contact' },
  ];

  const searchItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const pool = [
      ...t.servicesSection.cards.map((c) => ({ label: c.title, href: '#services' })),
      ...t.projectsSection.items.map((p) => ({ label: `${p.title} — ${p.client}`, href: '#projects' })),
      ...t.machinerySection.items.map((m) => ({ label: m, href: '#machinery' })),
    ];
    return pool.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 6);
  }, [query, t]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setSearchOpen(false);
      setOpen(false);
      setLangOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || searchOpen
          ? 'border-b border-slate-200 bg-white/95 text-slate-900 shadow-sm backdrop-blur-md'
          : 'bg-linear-to-b from-slate-950/70 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center"
          >
            <img
              src={scrolled || searchOpen ? '/TK_Const.svg' : '/TK_Const_light.svg'}
              alt="Talal Kawthar Trading & Business"
              className="h-14 w-auto object-contain transition-all duration-300"
            />
          </a>

          <nav className="hidden gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.hash ? `/${link.hash}` : link.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path, link.hash);
                }}
                className={`relative py-1 text-[13px] font-semibold tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  link.path === '/about' && currentPath === '/about'
                    ? 'after:scale-x-100'
                    : 'after:scale-x-0'
                } ${
                  scrolled || searchOpen
                    ? 'text-slate-700 hover:text-blue-950 after:bg-blue-950'
                    : 'text-white/95 hover:text-white after:bg-orange-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((p) => !p)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className={`inline-flex h-9 min-w-28 items-center justify-between gap-2 rounded border px-3 text-[13px] font-semibold transition focus:outline-none ${
                scrolled || searchOpen
                  ? 'border-slate-300 bg-white text-slate-700 hover:border-blue-950'
                  : 'border-white/30 bg-slate-950/50 text-white hover:border-white/60'
              }`}
            >
              <span>{lang === 'en' ? 'English' : 'العربية'}</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform ${langOpen ? 'rotate-180' : ''}`}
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
            </button>
            {langOpen && (
              <div
                role="listbox"
                className={`absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded border py-1 shadow-lg rtl:left-auto rtl:right-0 ${
                  scrolled || searchOpen
                    ? 'border-slate-200 bg-white text-slate-800'
                    : 'border-white/30 bg-slate-950/65 text-white backdrop-blur-md'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('en');
                    setLangOpen(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-xs font-semibold transition rtl:text-right ${
                    lang === 'en'
                      ? scrolled || searchOpen
                        ? 'bg-blue-950 text-white'
                        : 'bg-white/20 text-white'
                      : scrolled || searchOpen
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-white/10'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('ar');
                    setLangOpen(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-xs font-semibold transition rtl:text-right ${
                    lang === 'ar'
                      ? scrolled || searchOpen
                        ? 'bg-blue-950 text-white'
                        : 'bg-white/20 text-white'
                      : scrolled || searchOpen
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-white/10'
                  }`}
                >
                  العربية
                </button>
              </div>
            )}
          </div>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', '#contact');
            }}
            className={`inline-flex h-9 min-w-28 items-center justify-center rounded px-4 text-[13px] font-semibold transition ${
              scrolled || searchOpen
                ? 'border border-blue-950 bg-blue-950 text-white hover:bg-slate-900'
                : 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
            }`}
          >
            {t.nav.contactUs}
          </a>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded transition ${
              scrolled || searchOpen
                ? 'text-slate-700 hover:bg-slate-100 hover:text-blue-950'
                : 'text-white/95 hover:bg-white/10'
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
              />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((p) => !p)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className={`inline-flex h-9 items-center gap-1.5 rounded border px-2.5 text-xs font-semibold transition focus:outline-none ${
                scrolled || searchOpen
                  ? 'border-slate-300 bg-white text-slate-700'
                  : 'border-white/30 bg-slate-950/50 text-white'
              }`}
            >
              <span>{lang === 'en' ? 'English' : 'العربية'}</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform ${langOpen ? 'rotate-180' : ''}`}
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
            </button>
            {langOpen && (
              <div
                role="listbox"
                className={`absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded border py-1 shadow-lg rtl:left-auto rtl:right-0 ${
                  scrolled || searchOpen
                    ? 'border-slate-200 bg-white text-slate-800'
                    : 'border-white/30 bg-slate-950/65 text-white backdrop-blur-md'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('en');
                    setLangOpen(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-xs font-semibold transition rtl:text-right ${
                    lang === 'en'
                      ? scrolled || searchOpen
                        ? 'bg-blue-950 text-white'
                        : 'bg-white/20 text-white'
                      : scrolled || searchOpen
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-white/10'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('ar');
                    setLangOpen(false);
                  }}
                  className={`block w-full px-3 py-2 text-left text-xs font-semibold transition rtl:text-right ${
                    lang === 'ar'
                      ? scrolled || searchOpen
                        ? 'bg-blue-950 text-white'
                        : 'bg-white/20 text-white'
                      : scrolled || searchOpen
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-white/10'
                  }`}
                >
                  العربية
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setOpen(false);
            }}
            aria-label="Toggle search"
            className={`rounded border p-2 ${
              scrolled || searchOpen ? 'border-slate-300 text-slate-700' : 'border-white/30 text-white'
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            className={`rounded border p-2 ${
              scrolled || searchOpen ? 'border-slate-300 text-slate-700' : 'border-white/30 text-white'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-5 bg-current" />
            <span className="mt-1.5 block h-0.5 w-5 bg-current" />
            <span className="mt-1.5 block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 text-slate-900 shadow-lg sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              className="w-full rounded border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-950 focus:outline-none"
            />
            {query.trim() && (
              <div className="mt-2 divide-y divide-slate-100 rounded border border-slate-200 bg-slate-50">
                {searchItems.length > 0 ? (
                  searchItems.map((item) => (
                    <a
                      key={item.label}
                      href={`/${item.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setSearchOpen(false);
                        setQuery('');
                        onNavigate('/', item.href);
                      }}
                      className="block px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:text-blue-950"
                    >
                      {item.label}
                    </a>
                  ))
                ) : (
                  <p className="px-4 py-2.5 text-sm text-slate-500">{t.nav.noResults}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-4 text-slate-900 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.hash ? `/${link.hash}` : link.path}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  onNavigate(link.path, link.hash);
                }}
                className="rounded px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => {
                  onChangeLang('en');
                  setOpen(false);
                }}
                className={`flex-1 rounded px-3 py-2 text-xs font-bold ${
                  lang === 'en' ? 'bg-blue-950 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('ar');
                  setOpen(false);
                }}
                className={`flex-1 rounded px-3 py-2 text-xs font-bold ${
                  lang === 'ar' ? 'bg-blue-950 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
