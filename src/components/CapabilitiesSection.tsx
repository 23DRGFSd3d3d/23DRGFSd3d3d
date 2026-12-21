import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { capabilities, tools } from '@/data/portfolio';
import { Reveal, capabilityIcons } from '@/components/Visuals';
import { useLanguage } from '@/i18n/LanguageContext';

const toolIcons: Record<string, string> = {
  'SAP ERP': 'SAP',
  'Microsoft Excel': 'XLS',
  'Microsoft Office': 'M365',
  'VBA Macro': 'VBA',
  'Microsoft Outlook': 'OLK',
  ChatGPT: 'AI',
  'Bolt.new': 'BLT',
  Supabase: 'SBA',
};

export function CapabilitiesSection() {
  const [open, setOpen] = useState<string | null>(capabilities[0]?.number ?? null);
  const { t } = useLanguage();

  return (
    <section id="capabilities" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t('Capabilities')}</p>
          <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t('Procurement Capabilities')}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">
            {t('Four capability areas covering the end-to-end procurement cycle. Open a card for the detailed competencies.')}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {capabilities.map((cap, i) => {
            const Icon = capabilityIcons[cap.icon];
            const isOpen = open === cap.number;
            return (
              <Reveal key={cap.number} delay={i * 80}>
                <div className={`h-full rounded-xl border bg-white p-6 transition-all duration-300 ${isOpen ? 'border-navy-300 shadow-lg' : 'border-navy-100 hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-md'}`}>
                  <button type="button" onClick={() => setOpen(isOpen ? null : cap.number)} aria-expanded={isOpen} className="flex w-full items-start justify-between gap-4 text-left">
                    <div className="flex items-start gap-4">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${isOpen ? 'bg-accent-600 text-white' : 'bg-accent-50 text-accent-600'}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest2 text-accent-600">{cap.number}</p>
                        <h3 className="mt-1 text-base font-bold leading-snug text-navy-950">{t(cap.title)}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-navy-600">{t(cap.intro)}</p>
                      </div>
                    </div>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-navy-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <ul className="mt-5 grid gap-2 border-t border-navy-100 pt-5 sm:grid-cols-2">
                      {cap.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 rounded border border-navy-100 bg-navy-50 px-3 py-2 text-xs text-navy-700">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <div className="mt-10">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{t('Tools & Systems')}</p>
            <div className="rounded-xl border border-navy-100 bg-navy-50 p-6">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {tools.map((group) => (
                  <div key={group.label}>
                    <p className="mb-3 text-xs font-bold text-navy-800">{t(group.label)}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.tools.map((tool) => (
                        <span key={tool} className="flex items-center gap-2 rounded border border-navy-200 bg-white px-2.5 py-1.5 text-xs text-navy-700 transition-colors hover:border-navy-300">
                          <span className="flex h-6 w-7 items-center justify-center rounded bg-navy-900 text-[9px] font-bold text-white">{toolIcons[tool] ?? '—'}</span>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
