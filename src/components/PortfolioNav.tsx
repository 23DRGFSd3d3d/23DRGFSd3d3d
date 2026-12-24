import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { LocalizedText } from '@/data/sales';

interface PortfolioNavProps {
  sectionIds?: string[];
  links?: { href: string; label: LocalizedText }[];
}

const portfolioLinks: { href: string; label: LocalizedText }[] = [
  { href: '/procurement', label: { en: 'Procurement', id: 'Procurement' } },
  { href: '/sales', label: { en: 'Sales', id: 'Sales' } },
];

const defaultLinks: { href: string; label: LocalizedText }[] = [
  { href: '#overview', label: { en: 'Overview', id: 'Ringkasan' } },
  { href: '#experience', label: { en: 'Experience', id: 'Pengalaman' } },
  { href: '#achievements', label: { en: 'Achievements', id: 'Pencapaian' } },
  { href: '#capabilities', label: { en: 'Capabilities', id: 'Kompetensi' } },
  { href: '#contact', label: { en: 'Contact', id: 'Kontak' } },
];

export function PortfolioNav({ sectionIds = [], links = defaultLinks }: PortfolioNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? 'overview');
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (sectionIds.length === 0) return;
      const offset = window.scrollY + 120;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= offset) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds]);

  const solid = scrolled || open;
  const getLabel = (label: LocalizedText) => label[language];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="/" className="shrink-0 text-sm font-bold tracking-wide text-white">
          Aldiko Banjar Nahor
          <span className="ml-2 hidden font-normal text-accent-300 sm:inline">{language === 'id' ? 'Personal Portfolio' : 'Personal Portfolio'}</span>
        </a>

        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((link) => {
            const isActive = link.href.startsWith('#') && activeSection === link.href.slice(1);
            return (
              <a key={link.href} href={link.href} className={`relative text-xs font-medium transition-colors ${isActive ? 'text-accent-300' : 'text-white/80 hover:text-accent-300'}`}>
                {getLabel(link.label)}
                {link.href.startsWith('#') && <span className={`absolute -bottom-1.5 left-0 h-0.5 rounded bg-accent-400 transition-all ${isActive ? 'w-full' : 'w-0'}`} />}
              </a>
            );
          })}
          <span className="h-4 w-px bg-white/20" />
          {portfolioLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-xs font-bold text-accent-300 transition-colors hover:text-white">{getLabel(link.label)}</a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center rounded border border-white/20 bg-white/5 p-0.5 text-[11px] font-bold tracking-wide">
            <button type="button" onClick={() => setLanguage('en')} aria-pressed={language === 'en'} className={`rounded px-2 py-1 transition-colors ${language === 'en' ? 'bg-white text-navy-950' : 'text-white/70 hover:text-white'}`}>EN</button>
            <span className="text-white/30">|</span>
            <button type="button" onClick={() => setLanguage('id')} aria-pressed={language === 'id'} className={`rounded px-2 py-1 transition-colors ${language === 'id' ? 'bg-accent-600 text-white' : 'text-white/70 hover:text-white'}`}>ID</button>
          </div>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-label={language === 'id' ? 'Buka atau tutup menu navigasi' : 'Toggle navigation menu'} className="rounded p-1.5 text-white transition-colors hover:bg-white/10 lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-950/95 px-6 pb-6 pt-2 backdrop-blur lg:hidden">
          {[...links, ...portfolioLinks].map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-2.5 text-sm font-medium text-white/85 transition-colors hover:text-accent-300">{getLabel(link.label)}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
