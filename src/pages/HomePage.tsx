import { ArrowRight, BriefcaseBusiness, Target } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { PortfolioNav } from '@/components/PortfolioNav';
import { Reveal } from '@/components/Reveal';
import type { LocalizedText } from '@/data/sales';

const homeCopy: Record<string, LocalizedText> = {
  label: { en: 'Personal Portfolio Gateway', id: 'Gateway Portfolio Personal' },
  headline: { en: 'Professional Experience Across Procurement & Business Development', id: 'Pengalaman Profesional di Procurement & Business Development' },
  subheadline: { en: 'Explore my professional experience, achievements, projects, and capabilities across two complementary business functions.', id: 'Jelajahi pengalaman profesional, pencapaian, proyek, dan kompetensi saya di dua fungsi bisnis yang saling melengkapi.' },
  explore: { en: 'Explore a portfolio', id: 'Jelajahi portfolio' },
  procurementTitle: { en: 'Procurement & Strategic Sourcing', id: 'Procurement & Strategic Sourcing' },
  procurementDescription: { en: 'Supplier management, strategic sourcing, procurement operations, commercial negotiation, and cost optimization.', id: 'Manajemen supplier, strategic sourcing, operasional procurement, negosiasi komersial, dan optimasi biaya.' },
  salesTitle: { en: 'Sales & Business Development', id: 'Sales & Business Development' },
  salesDescription: { en: 'Sales performance, B2B customer engagement, business development, prospecting, commercial strategy, and market growth.', id: 'Performa sales, customer engagement B2B, business development, prospecting, strategi komersial, dan pertumbuhan pasar.' },
  shared: { en: 'One personal identity. Two focused professional directions.', id: 'Satu identitas personal. Dua arah profesional yang terfokus.' },
  footer: { en: 'Professional portfolio of Aldiko Banjar Nahor.', id: 'Portfolio profesional Aldiko Banjar Nahor.' },
};

export function HomePage() {
  const { language } = useLanguage();
  const t = (value: LocalizedText) => value[language];

  return (
    <div className="min-h-screen bg-navy-950 font-sans text-white antialiased">
      <PortfolioNav sectionIds={[]} links={[]} />
      <main>
        <section className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-48">
          <div className="absolute -right-24 top-24 h-72 w-72 rounded-full border border-accent-500/20 sm:h-96 sm:w-96" />
          <div className="absolute right-10 top-44 h-48 w-48 rounded-full border border-white/10 sm:right-32 sm:h-64 sm:w-64" />
          <div className="relative mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{t(homeCopy.label)}</p>
              <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{t(homeCopy.headline)}</h1>
              <div className="mt-7 h-1 w-16 bg-accent-500" />
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">{t(homeCopy.subheadline)}</p>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-12 text-sm font-medium text-navy-300">{t(homeCopy.shared)}</p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <PortfolioChoice icon={BriefcaseBusiness} title={homeCopy.procurementTitle} description={homeCopy.procurementDescription} href="/procurement" language={language} />
                <PortfolioChoice icon={Target} title={homeCopy.salesTitle} description={homeCopy.salesDescription} href="/sales" language={language} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 py-8">
        <p className="text-center text-xs text-navy-300">{t(homeCopy.footer)} · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

interface PortfolioChoiceProps {
  icon: typeof BriefcaseBusiness;
  title: LocalizedText;
  description: LocalizedText;
  href: string;
  language: 'en' | 'id';
}

function PortfolioChoice({ icon: Icon, title, description, href, language }: PortfolioChoiceProps) {
  return (
    <a href={href} className="group rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/70 hover:bg-white/[0.1] hover:shadow-2xl hover:shadow-navy-950/40 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-500/15 text-accent-300"><Icon className="h-5 w-5" /></span>
        <ArrowRight className="h-5 w-5 text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-300" />
      </div>
      <h2 className="mt-7 text-xl font-bold text-white">{title[language]}</h2>
      <p className="mt-3 text-sm leading-relaxed text-navy-200">{description[language]}</p>
      <p className="mt-6 text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{language === 'id' ? 'Buka portfolio' : 'Open portfolio'}</p>
    </a>
  );
}
