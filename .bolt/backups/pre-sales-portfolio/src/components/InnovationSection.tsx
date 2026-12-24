import { useState, type ReactNode } from 'react';
import { User, Building2, Sparkles } from 'lucide-react';
import { innovation } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { WorkflowDiagram } from '@/components/Shared';
import { useLanguage } from '@/i18n/LanguageContext';

const requestOptions = [
  'Request: 50A circuit breaker for panel project',
  'Request: industrial cable, 100m, fire-resistant',
];

const matches = [
  {
    request: '50A circuit breaker for panel project',
    commodity: 'Electrical — Circuit Protection',
    suppliers: [
      { name: 'PT Maju Elektrikal (fictional)', match: '95%' },
      { name: 'PT Sumber Panel (fictional)', match: '88%' },
    ],
  },
  {
    request: 'Industrial cable, 100m, fire-resistant',
    commodity: 'Electrical — Cabling',
    suppliers: [
      { name: 'PT Kabel Nusantara (fictional)', match: '92%' },
      { name: 'PT Daya Listrik (fictional)', match: '85%' },
    ],
  },
];

export function InnovationSection() {
  const [selected, setSelected] = useState(0);
  const { t } = useLanguage();
  const demo = matches[selected];

  return (
    <section id="innovation" className="bg-navy-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{t('Digital Procurement & Innovation')}</p>
          <h2 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{t(innovation.title)}</h2>
          <p className="mt-3 text-sm text-navy-200">{t(innovation.role)} <span className="mx-2 text-navy-500">|</span> {t(innovation.period)}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-navy-100">{t(innovation.description)}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest2 text-accent-300">{t('Key Contributions')}</h3>
            <ul className="space-y-3">
              {innovation.contributions.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy-100"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />{t(item)}</li>)}
            </ul>
            <h3 className="mb-4 mt-8 text-sm font-bold uppercase tracking-widest2 text-accent-300">{t('Skills')}</h3>
            <div className="flex flex-wrap gap-2">
              {innovation.skills.map((skill) => <span key={skill} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-navy-100">{t(skill)}</span>)}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-bold text-white"><Sparkles className="h-4 w-4 text-accent-300" />{t('Workflow Demonstration')}</p>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest2 text-navy-200">{t('Fictional Demo Data')}</span>
              </div>
              <div className="mb-4 flex flex-wrap gap-2">
                {requestOptions.map((request, i) => (
                  <button key={request} type="button" onClick={() => setSelected(i)} className={`rounded border px-3 py-1.5 text-left text-[11px] leading-snug transition-colors ${selected === i ? 'border-accent-400 bg-accent-600/20 text-white' : 'border-white/15 text-navy-200 hover:border-white/30'}`}>{t(request)}</button>
                ))}
              </div>
              <ol className="space-y-3">
                <Step icon={<User className="h-3.5 w-3.5" />} label={t('User Request')} value={t(demo.request)} />
                <Step icon={<Sparkles className="h-3.5 w-3.5" />} label={t('AI-Based Request Understanding')} value={t('Requirement interpreted and structured')} />
                <Step icon={<Building2 className="h-3.5 w-3.5" />} label={t('Commodity Identification')} value={t(demo.commodity)} />
                <Step icon={<Building2 className="h-3.5 w-3.5" />} label={t('Automated Supplier Matching')} value={demo.suppliers.map((supplier) => `${t(supplier.name)} (${supplier.match})`).join(' · ')} />
                <Step icon={<Building2 className="h-3.5 w-3.5" />} label={t('Structured Sourcing Process')} value={t('Structured sourcing requirements generated')} />
              </ol>
              <p className="mt-4 text-[10px] italic leading-relaxed text-navy-300">{t('This demonstration uses fictional sample requests and fictional supplier names. It illustrates the designed workflow concept and is not connected to the live Hombar platform.')}</p>
            </div>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest2 text-accent-300">{t('Workflow')}</p>
              <WorkflowDiagram steps={innovation.workflow.map((step) => t(step))} variant="dark" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Step({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <li className="rounded-lg border border-white/10 bg-navy-900/60 p-3">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest2 text-accent-300">{icon}{label}</div>
      <p className="mt-1.5 text-xs leading-relaxed text-navy-100">{value}</p>
    </li>
  );
}
