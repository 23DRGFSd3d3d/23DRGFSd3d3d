import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export const sectionIds = [
  'overview',
  'experience',
  'projects',
  'innovation',
  'capabilities',
  'education',
  'contact',
] as const;

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#innovation', label: 'Innovation' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const offset = window.scrollY + 120;
      let current: string = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#overview" className="shrink-0 text-sm font-bold tracking-wide text-white">
          Aldiko Banjar Nahor
          <span className="ml-2 hidden font-normal text-accent-300 sm:inline">
            {t('Procurement Professional')}
          </span>
        </a>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[13px] font-medium transition-colors ${
                  isActive ? 'text-accent-300' : 'text-white/80 hover:text-accent-300'
                }`}
              >
                {t(link.label)}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded bg-accent-400 transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a href="/sales" className="hidden text-[11px] font-bold text-accent-300 transition-colors hover:text-white sm:inline">{t('Sales Portfolio')}</a>
          <div className="flex items-center rounded border border-white/20 bg-white/5 p-0.5 text-[11px] font-bold tracking-wide">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded px-2 py-1 transition-colors ${
                language === 'en' ? 'bg-white text-navy-950' : 'text-white/70 hover:text-white'
              }`}
            >
              EN
            </button>
            <span className="text-white/30">|</span>
            <button
              type="button"
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
              className={`rounded px-2 py-1 transition-colors ${
                language === 'id' ? 'bg-accent-600 text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              ID
            </button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t('Toggle navigation menu')}
            className="rounded p-1.5 text-white transition-colors hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-950/95 px-6 pb-6 pt-2 backdrop-blur xl:hidden">
          <a href="/sales" onClick={() => setOpen(false)} className="block border-b border-white/10 py-2.5 text-sm font-bold text-accent-300 transition-colors hover:text-white">{t('Sales Portfolio')}</a>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-2.5 text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-accent-300'
                  : 'text-white/85 hover:text-accent-300'
              }`}
            >
              {t(link.label)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
